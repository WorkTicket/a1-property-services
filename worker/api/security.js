/**
 * Shared Worker API security helpers (Phase 8).
 * Keep CORS and auth checks consistent across /api/* handlers.
 */

const ALLOWED_ORIGINS = new Set([
  'https://a1pslandscape.com',
  'https://www.a1pslandscape.com',
  // Local static preview (serve / wrangler dev)
  'http://127.0.0.1:3000',
  'http://localhost:3000',
  'http://127.0.0.1:4177',
  'http://localhost:4177',
  'http://127.0.0.1:8787',
  'http://localhost:8787',
])

/** @param {Request} request */
export function corsHeadersFor(request, allowMethods = 'GET, POST, OPTIONS') {
  const origin = request.headers.get('Origin')
  const headers = {
    'Access-Control-Allow-Methods': allowMethods,
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    Vary: 'Origin',
  }
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    headers['Access-Control-Allow-Origin'] = origin
  }
  return headers
}

/**
 * Constant-time string compare for bearer secrets.
 * @param {string} a
 * @param {string} b
 */
export function timingSafeEqualString(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false
  const encoder = new TextEncoder()
  const left = encoder.encode(a)
  const right = encoder.encode(b)
  const len = Math.max(left.length, right.length)
  let mismatch = left.length === right.length ? 0 : 1
  for (let i = 0; i < len; i++) {
    mismatch |= (left[i] ?? 0) ^ (right[i] ?? 0)
  }
  return mismatch === 0
}

/** Best-effort per-isolate rate limit (Workers have many isolates). */
const rateBuckets = new Map()

/**
 * @param {string} key
 * @param {{ limit: number, windowMs: number }} opts
 * @returns {{ ok: true } | { ok: false, retryAfterSec: number }}
 */
export function checkRateLimit(key, { limit, windowMs }) {
  const now = Date.now()
  let bucket = rateBuckets.get(key)
  if (!bucket || now >= bucket.resetAt) {
    bucket = { count: 0, resetAt: now + windowMs }
    rateBuckets.set(key, bucket)
  }
  bucket.count += 1
  if (bucket.count > limit) {
    return { ok: false, retryAfterSec: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)) }
  }
  // Bound map growth in long-lived isolates
  if (rateBuckets.size > 5000) {
    for (const [k, v] of rateBuckets) {
      if (now >= v.resetAt) rateBuckets.delete(k)
    }
  }
  return { ok: true }
}

/** @param {Request} request */
export function clientIp(request) {
  return (
    request.headers.get('cf-connecting-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown'
  )
}

/**
 * Reject request bodies larger than maxBytes (by Content-Length when present).
 * @param {Request} request
 * @param {number} maxBytes
 */
export function assertContentLengthWithin(request, maxBytes) {
  const raw = request.headers.get('content-length')
  if (!raw) return { ok: true }
  const n = Number(raw)
  if (!Number.isFinite(n) || n < 0) return { ok: false, message: 'Invalid Content-Length.' }
  if (n > maxBytes) return { ok: false, message: 'Request body too large.' }
  return { ok: true }
}
