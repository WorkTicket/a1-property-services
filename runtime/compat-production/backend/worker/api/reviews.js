import { corsHeadersFor } from './security.js'

function redactOwnerName(text) {
  return String(text || '')
    .replace(/\bMac and his team\b/gi, 'The crew')
    .replace(/\bMac\b/g, 'the crew')
    .replace(/^the crew/i, 'The crew')
}

const staticFallback = {
  rating: 5.0,
  totalCount: 5,
  source: 'config',
  reviews: [
    { author: 'Ashley K.', rating: 5, text: 'We got multiple estimates from different companies and settled on A1, and we could not have been happier with our decision!', relativeTime: '3 weeks ago' },
    { author: 'Peggy G.', rating: 5, text: 'A valuable resource over the years. Everything from demolition of a basement, planting trees, roofing and lawn care.', relativeTime: '2 years ago' },
    { author: 'John D.', rating: 5, text: 'The crew did an outstanding job on my retaining wall. I was very pleased with the fast and reliable services.', relativeTime: '3 years ago' },
  ],
}

export async function handleReviews(request, env) {
  const cors = corsHeadersFor(request, 'GET, OPTIONS')

  if (request.method === 'OPTIONS') {
    return new Response(null, { headers: cors })
  }

  if (request.method !== 'GET') {
    return Response.json({ error: 'Method not allowed' }, { status: 405, headers: cors })
  }

  const apiKey = env.GOOGLE_PLACES_API_KEY

  if (!apiKey) {
    return Response.json(staticFallback, { headers: cors })
  }

  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/ChIJx1yIuk9V5YcRMqQd-z4_YIE?fields=rating,userRatingCount,reviews`,
      {
        headers: {
          'X-Goog-Api-Key': apiKey,
          'Content-Type': 'application/json',
        },
      },
    )

    if (!res.ok) throw new Error(`Google Places API returned ${res.status}`)

    const data = await res.json()
    const reviews = (data.reviews ?? []).map((r) => ({
      author: r.authorAttribution?.displayName ?? 'Google User',
      rating: r.rating ?? 5,
      text: redactOwnerName(r.text?.text ?? ''),
      relativeTime: r.relativePublishTimeDescription ?? '',
    }))

    return Response.json(
      { rating: data.rating ?? staticFallback.rating, totalCount: data.userRatingCount ?? staticFallback.totalCount, reviews, source: 'google-places' },
      { headers: { ...cors, 'Cache-Control': 'public, max-age=3600, s-maxage=3600' } },
    )
  } catch {
    return Response.json(staticFallback, { headers: cors })
  }
}
