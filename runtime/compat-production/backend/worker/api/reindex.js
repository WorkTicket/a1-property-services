import {
  checkRateLimit,
  clientIp,
  corsHeadersFor,
  timingSafeEqualString,
} from './security.js'

const ALLOWED_HOSTS = new Set(['a1pslandscape.com', 'www.a1pslandscape.com'])

async function getSitemapUrls(env) {
  const res = await env.ASSETS.fetch(new Request('https://a1pslandscape.com/sitemap.xml'))
  if (!res.ok) {
    throw new Error(`Failed to read sitemap.xml from assets: HTTP ${res.status}`)
  }
  const xml = await res.text()
  const urls = []
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    urls.push(m[1])
  }
  if (urls.length === 0) {
    throw new Error('sitemap.xml contained no <loc> URLs')
  }
  return urls
}

function filterAllowedUrls(urls) {
  const out = []
  for (const raw of urls) {
    if (typeof raw !== 'string') continue
    try {
      const u = new URL(raw)
      if (u.protocol !== 'https:') continue
      if (!ALLOWED_HOSTS.has(u.hostname)) continue
      out.push(u.toString())
    } catch {
      /* skip invalid */
    }
  }
  return out
}

async function submitToIndexNow(host, key, urlList) {
  // One request. Splitting into batches multiplies 429s on shared Worker IPs.
  const keyLocation = `https://${host}/${key}.txt`
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation, urlList }),
  })
  const text = await res.text()
  return {
    ok: res.ok || res.status === 202,
    status: res.status,
    rateLimited: res.status === 429,
    results: [{ status: res.status, ok: res.ok, count: urlList.length, message: text }],
    batchCount: 1,
  }
}

export async function handleReindex(request, env) {
  const cors = corsHeadersFor(request, 'POST, OPTIONS')

  if (request.method === 'OPTIONS') {
    return new Response(null, { headers: cors })
  }

  if (request.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405, headers: cors })
  }

  const secret = env.REINDEX_WEBHOOK_SECRET
  if (!secret) {
    return Response.json({ error: 'Reindex webhook is not configured' }, { status: 503, headers: cors })
  }

  const auth = request.headers.get('authorization') || ''
  const expected = `Bearer ${secret}`
  if (!timingSafeEqualString(auth, expected)) {
    return Response.json({ error: 'Unauthorized' }, { status: 401, headers: cors })
  }

  const rate = checkRateLimit(`reindex:${clientIp(request)}`, {
    limit: 6,
    windowMs: 60 * 60 * 1000,
  })
  if (!rate.ok) {
    return Response.json(
      { error: 'Too many requests' },
      { status: 429, headers: { ...cors, 'Retry-After': String(rate.retryAfterSec) } },
    )
  }

  const key = env.INDEXNOW_KEY
  if (!key) {
    return Response.json({ error: 'INDEXNOW_KEY is not configured' }, { status: 503, headers: cors })
  }

  let urls
  try {
    const body = await request.json().catch(() => null)
    if (body?.urls && Array.isArray(body.urls)) {
      urls = filterAllowedUrls(body.urls)
      if (urls.length === 0) {
        return Response.json(
          { error: 'No valid https://a1pslandscape.com URLs provided' },
          { status: 400, headers: cors },
        )
      }
    }
  } catch {
    /* fall through to sitemap */
  }

  const host = 'a1pslandscape.com'
  const urlList = urls ?? (await getSitemapUrls(env))

  const submission = await submitToIndexNow(host, key, urlList)
  const lastResult = submission.results?.at(-1)

  return Response.json(
    {
      ok: submission.ok,
      status: submission.status,
      engine: 'indexnow',
      urlCount: urlList.length,
      batchCount: submission.batchCount ?? submission.results?.length ?? 1,
      rateLimited: submission.rateLimited ?? false,
      message: lastResult?.message || (submission.ok ? 'URLs submitted to IndexNow' : 'IndexNow rejected the request'),
    },
    { status: submission.ok ? 200 : 502, headers: cors },
  )
}
