import { reserveContact, finishContact } from './contact-attempts.js'
import {
  assertContentLengthWithin,
  checkRateLimit,
  clientIp,
  corsHeadersFor,
} from './security.js'

const SERVICE_LABELS = {
  'retaining-walls': 'Retaining Walls',
  'paver-patio': 'Paver Patios',
  'paver-patios': 'Paver Patios',
  'paver-driveway': 'Paver Driveways',
  'landscape-installation': 'Landscape Installation',
  'lawn-care': 'Lawn Care & Mowing',
  'tree-service': 'Tree Service',
  'ponds-water-features': 'Water Features & Ponds',
  'water-features': 'Water Features & Ponds',
  hydroseeding: 'Hydroseeding',
  'snow-removal': 'Snow Removal',
  'landscape-maintenance': 'Landscape Maintenance',
  'preservation-restoration': 'Landscape Preservation & Restoration',
  'outdoor-living': 'Outdoor Living Spaces',
  drainage: 'Drainage Solutions',
  excavation: 'Excavation',
  'rock-landscaping': 'Rock Landscaping',
  mulching: 'Mulching',
  'landscape-design': 'Landscape Design',
  'residential-landscaping': 'Residential Landscaping',
  'commercial-landscaping': 'Commercial Landscaping',
  'shrub-installation': 'Shrub Installation',
  'sod-installation': 'Sod Installation',
  'tree-planting': 'Tree Planting',
  grading: 'Grading & Leveling',
  'grading-leveling': 'Grading & Leveling',
  other: 'Other',
}

const DEFAULT_TO_EMAIL = 'a1propertyservices0219@gmail.com'
const DEFAULT_FROM_EMAIL = 'quotes@a1pslandscape.com'

/** Hard caps to keep email payloads bounded (DoS / spam). */
const MAX_BODY_BYTES = 8 * 1024
const MAX_NAME = 120
const MAX_PHONE = 40
const MAX_CITY = 80
const MAX_EMAIL = 254
const MAX_DETAILS = 4000

const SITE_ORIGINS = new Set(['https://a1pslandscape.com', 'https://www.a1pslandscape.com'])
const FORM_TYPES = ['application/x-www-form-urlencoded', 'multipart/form-data']

function mediaType(request) {
  return (request.headers.get('content-type') || '').split(';', 1)[0].trim().toLowerCase()
}

/**
 * Cross-origin form submissions are not supported. A forged Referer alone
 * is not evidence of browser navigation. Keep native HTML form fallback
 * available for privacy browsers and declarative/browser-based agents.
 * Origin and Fetch Metadata are abuse signals, not authentication.
 */
export function contactRequestProvenance(request) {
  const origin = request.headers.get('Origin')
  const site = request.headers.get('Sec-Fetch-Site')
  const referer = request.headers.get('Referer')
  const wantsHtml = (request.headers.get('Accept') || '').includes('text/html')
  const nativeHtml = wantsHtml && FORM_TYPES.includes(mediaType(request))

  if (site === 'cross-site') return { ok: false, reason: 'cross-site' }
  if (origin && origin !== 'null' && !SITE_ORIGINS.has(origin)) {
    return { ok: false, reason: 'foreign-origin' }
  }
  if (SITE_ORIGINS.has(origin) || site === 'same-origin') {
    return { ok: true, signal: 'browser' }
  }

  // No-JS privacy clients may omit Fetch Metadata and Origin. Native form
  // navigation still works; only explicitly foreign referrals are rejected.
  if (nativeHtml) {
    if (referer) {
      try {
        if (!SITE_ORIGINS.has(new URL(referer).origin)) {
          return { ok: false, reason: 'foreign-referrer' }
        }
      } catch {
        return { ok: false, reason: 'invalid-referrer' }
      }
    }
    return { ok: true, signal: 'native-html' }
  }
  // A privacy-configured browser may strip both signals, but a same-origin
  // JSON fetch with a first-party referrer is not the observed form-encoded
  // abuse shape. Keep it usable without treating Referer as authentication.
  if (mediaType(request) === 'application/json' &&
      (request.headers.get('Accept') || '').includes('application/json') &&
      referer && (!origin || origin === 'null')) {
    try {
      if (SITE_ORIGINS.has(new URL(referer).origin)) {
        return { ok: true, signal: 'privacy-json' }
      }
    } catch { /* fall through */ }
  }
  return { ok: false, reason: 'no-browser-origin' }
}

/** Distinguish obvious unrelated advertising from genuine financing questions
 * and ordinary photo/material links. No geo, email provider or VPN blocks. */
export function isUnsolicitedPromotion(details) {
  const value = typeof details === 'string' ? details.toLowerCase() : ''
  const bbcodeLink = /\[url(?:=|\])/i.test(value)
  const loansPitch = /short[-\s]+term\s+loans?\s+bad\s+credit|payday\s+loans?\b|online\s+lending\s+saves\s+you/.test(value)
  return bbcodeLink && loansPitch
}

async function readBoundedPayload(request, maxBytes) {
  const reader = request.body?.getReader()
  if (!reader) throw new Error('invalid-body')
  const chunks = []
  let count = 0
  try {
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      count += value.byteLength
      if (count > maxBytes) {
        await reader.cancel().catch(() => {})
        throw new Error('body-too-large')
      }
      chunks.push(value)
    }
  } finally {
    reader.releaseLock()
  }
  const result = new Uint8Array(count)
  let offset = 0
  for (const chunk of chunks) {
    result.set(chunk, offset)
    offset += chunk.byteLength
  }
  const replay = new Response(result, { headers: { 'Content-Type': request.headers.get('Content-Type') || '' } })
  const type = mediaType(request)
  if (type === 'application/json') return replay.json()
  if (FORM_TYPES.includes(type)) return Object.fromEntries((await replay.formData()).entries())
  throw new Error('unsupported-content-type')
}


function getRecipientEmails(env) {
  const raw = env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL
  return raw
    .split(',')
    .map((email) => email.trim())
    .filter(Boolean)
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function normalizePhone(phone) {
  return phone.replace(/\D/g, '')
}

function validatePayload(body) {
  if (!body || typeof body !== 'object') {
    return { ok: false, message: 'Invalid request body.' }
  }

  if (typeof body._honey === 'string' && body._honey.trim()) {
    return { ok: true, honeypot: true }
  }

  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const phone = typeof body.phone === 'string' ? body.phone.trim() : ''
  const city = typeof body.city === 'string' ? body.city.trim() : ''
  const service = typeof body.service === 'string' ? body.service.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const details = typeof body.details === 'string' ? body.details.trim() : ''

  if (name.length < 2 || name.length > MAX_NAME) {
    return { ok: false, message: 'Please enter your full name.' }
  }

  if (normalizePhone(phone).length < 10 || phone.length > MAX_PHONE) {
    return { ok: false, message: 'Please enter a valid phone number.' }
  }

  if (city.length < 2 || city.length > MAX_CITY) {
    return { ok: false, message: 'Please enter your city.' }
  }

  if (!Object.hasOwn(SERVICE_LABELS, service)) {
    return { ok: false, message: 'Please select a service.' }
  }

  if (email.length > MAX_EMAIL || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
    return { ok: false, message: 'Please enter a valid email address.' }
  }

  if (details.length > MAX_DETAILS) {
    return { ok: false, message: 'Project details are too long.' }
  }

  return {
    ok: true,
    data: { name, phone, city, service, email, details },
  }
}

function buildEmailHtml(data) {
  const serviceLabel = SERVICE_LABELS[data.service] ?? data.service
  const rows = [
    ['Name', data.name],
    ['Phone', data.phone],
    ['City', data.city],
    ['Service', serviceLabel],
    ['Email', data.email || 'Not provided'],
    ['Project Details', data.details || 'Not provided'],
  ]

  const tableRows = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;border:1px solid #e5e7eb;font-weight:600;background:#f9fafb;">${escapeHtml(label)}</td><td style="padding:8px 12px;border:1px solid #e5e7eb;">${escapeHtml(value)}</td></tr>`,
    )
    .join('')

  return `
    <div style="font-family:Arial,sans-serif;color:#111827;line-height:1.5;">
      <h2 style="margin:0 0 16px;">New Quote Request</h2>
      <p style="margin:0 0 16px;">A visitor submitted the contact form on a1pslandscape.com.</p>
      <table style="border-collapse:collapse;width:100%;max-width:640px;">${tableRows}</table>
    </div>
  `.trim()
}

function buildEmailText(data) {
  const serviceLabel = SERVICE_LABELS[data.service] ?? data.service

  return [
    'New Quote Request',
    '',
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `City: ${data.city}`,
    `Service: ${serviceLabel}`,
    `Email: ${data.email || 'Not provided'}`,
    `Project Details: ${data.details || 'Not provided'}`,
  ].join('\n')
}

async function sendViaCloudflareEmail(env, data) {
  if (!env.EMAIL) {
    return { ok: false, status: 503, message: 'Contact form is not configured yet. Please call us directly.' }
  }

  const toEmails = getRecipientEmails(env)
  const fromEmail = env.CONTACT_FROM_EMAIL || DEFAULT_FROM_EMAIL
  const serviceLabel = SERVICE_LABELS[data.service] ?? data.service

  const message = {
    to: toEmails.length === 1 ? toEmails[0] : toEmails,
    from: { email: fromEmail, name: 'A1 Property Services' },
    subject: `New Quote Request - ${data.name} (${serviceLabel})`,
    html: buildEmailHtml(data),
    text: buildEmailText(data),
  }

  if (data.email) {
    message.replyTo = data.email
  }

  try {
    await env.EMAIL.send(message)
    return { ok: true }
  } catch (error) {
    console.warn(JSON.stringify({ event: 'contact_provider_failure', reason: 'send-failed' }))
    return { ok: false, status: 502, message: 'Unable to send your request right now. Please try again or call (319) 464-1889.' }
  }
}

function nativeFailure(message, status, cors) {
  return new Response('<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width,initial-scale=1"><title>Quote request not sent</title></head><body><main><h1>Quote request not sent</h1><p>' + escapeHtml(message) + '</p><p><a href="https://a1pslandscape.com/contact">Return to the secure quote form</a> or <a href="tel:+13194641889">call A1 Property Services</a>.</p></main></body></html>', { status, headers: { ...cors, 'Content-Type': 'text/html; charset=utf-8' } })
}
function formRedirect(location, cors) {
  return new Response(null, { status: 303, headers: { ...cors, Location: location } })
}

export async function handleContact(request, env) {
  const cors = { ...corsHeadersFor(request, 'POST, OPTIONS'), 'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-A1-Request-Id', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' }

  if (request.method === 'OPTIONS') {
    return new Response(null, { headers: cors })
  }

  if (request.method !== 'POST') {
    return Response.json(
      { success: false, message: 'Method not allowed.' },
      { status: 405, headers: cors },
    )
  }

  const wantsHtml = (request.headers.get('accept') || '').includes('text/html')
  const provenance = contactRequestProvenance(request)
  if (!provenance.ok) {
    // Log only reason codes, never lead body, IP, or submitted contact info.
    console.info(JSON.stringify({ event: 'contact_abuse_rejected', reason: provenance.reason }))
    const message = 'Please submit your request using the quote form on a1pslandscape.com or call (319) 464-1889.'
    if (wantsHtml) {
      return nativeFailure(message, 403, cors)
    }
    return Response.json({ success: false, message }, { status: 403, headers: cors })
  }

  const sizeCheck = assertContentLengthWithin(request, MAX_BODY_BYTES)
  if (!sizeCheck.ok) {
    return Response.json(
      { success: false, message: sizeCheck.message },
      { status: 413, headers: cors },
    )
  }

  const ip = clientIp(request)
  const rate = checkRateLimit(`contact:${ip}`, { limit: 8, windowMs: 60 * 60 * 1000 })
  if (!rate.ok) {
    return Response.json(
      { success: false, message: 'Too many requests. Please try again later or call us.' },
      {
        status: 429,
        headers: { ...cors, 'Retry-After': String(rate.retryAfterSec) },
      },
    )
  }

  let body
  try {
    body = await readBoundedPayload(request, MAX_BODY_BYTES)
  } catch (error) {
    const tooLarge = error?.message === 'body-too-large'
    if (wantsHtml && !tooLarge) {
      return formRedirect('https://a1pslandscape.com/contact', cors)
    }
    return Response.json(
      { success: false, message: tooLarge ? 'Request body too large.' : 'Invalid request body.' },
      { status: tooLarge ? 413 : 400, headers: cors },
    )
  }

  const validation = validatePayload(body)
  if (!validation.ok) {
    if (wantsHtml) {
      return formRedirect('https://a1pslandscape.com/contact', cors)
    }
    return Response.json(
      { success: false, message: validation.message },
      { status: 400, headers: cors },
    )
  }

  if (validation.honeypot) {
    if (wantsHtml) {
      return formRedirect('https://a1pslandscape.com/thank-you', cors)
    }
    return Response.json({ success: true, accepted: false }, { headers: cors })
  }

  if (isUnsolicitedPromotion(validation.data.details)) {
    console.info(JSON.stringify({ event: 'contact_abuse_rejected', reason: 'unrelated-promotion' }))
    const message = 'This form is for landscaping quote requests. Please call us if you need assistance.'
    if (wantsHtml) return nativeFailure(message, 422, cors)
    return Response.json({ success: false, message }, { status: 422, headers: cors })
  }

  const id = request.headers.get('X-A1-Request-Id')
  let reservation
  if (id !== null) {
    try { reservation = await reserveContact(env, id, validation.data) }
    catch { reservation = { kind: 'unavailable' } }
    if (reservation.kind === 'replay') return Response.json({success:true,accepted:true,replay:true}, {headers:cors})
    if (reservation.kind !== 'owner') {
      const status = reservation.kind === 'invalid' ? 400 : reservation.kind === 'conflict' ? 409 : 503
      const message = reservation.kind === 'conflict' ? 'This request reference is for different details. Please call us before retrying.' : reservation.kind === 'invalid' ? 'Invalid request reference. Please reopen the quote form.' : 'We cannot confirm your request status. Please call (319) 464-1889 before submitting again.'
      return Response.json({success:false,accepted:false,uncertain:reservation.kind==='uncertain'||reservation.kind==='unavailable',message},{status,headers:cors})
    }
  }
  const delivery = await sendViaCloudflareEmail(env, validation.data)
  if (reservation?.kind === 'owner') {
    try { await finishContact(env,id,reservation.hash,delivery.ok?'accepted':'unknown') }
    catch {
      console.warn(JSON.stringify({event:'contact_provider_failure',reason:'attempt-ledger-transition'}))
      return Response.json({success:false,accepted:false,uncertain:true,message:'We cannot confirm your request status. Please call (319) 464-1889 before submitting again.'},{status:503,headers:cors})
    }
  }
  if (!delivery.ok) {
    if (wantsHtml) {
      return formRedirect('https://a1pslandscape.com/contact', cors)
    }
    return Response.json(
      { success: false, accepted: false, uncertain: Boolean(reservation), message: delivery.message },
      { status: delivery.status ?? 502, headers: cors },
    )
  }

  if (wantsHtml) {
    return formRedirect('https://a1pslandscape.com/thank-you', cors)
  }

  return Response.json({ success: true, accepted: true, replay: false }, { headers: cors })
}
