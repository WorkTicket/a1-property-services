const encoder = new TextEncoder()
const ID_PATTERN = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i

export function validAttemptId(value) {
  return typeof value === 'string' && ID_PATTERN.test(value)
}

async function fingerprint(secret, data) {
  const normalized = JSON.stringify([data.name,data.phone,data.city,data.service,data.email,data.details])
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), {name:'HMAC',hash:'SHA-256'}, false, ['sign'])
  const bytes = await crypto.subtle.sign('HMAC', key, encoder.encode(normalized))
  return [...new Uint8Array(bytes)].map(x=>x.toString(16).padStart(2,'0')).join('')
}

/** Reserve the request before provider side effects. Same ID + changed
 * payload is a conflict. Ambiguous delivery fails closed, never silently
 * retries. Legacy native forms without request ID keep their existing contract. */
export async function reserveContact(env,id,data) {
  if (!validAttemptId(id)) return {kind:'invalid'}
  if (!env.CONTACT_ATTEMPT_DB || typeof env.CONTACT_ATTEMPT_SECRET!=='string' || env.CONTACT_ATTEMPT_SECRET.length<32) return {kind:'unavailable'}
  const hash = await fingerprint(env.CONTACT_ATTEMPT_SECRET,data)
  const db=env.CONTACT_ATTEMPT_DB
  const inserted = await db.prepare('INSERT INTO contact_attempts(id,fingerprint,state,updated_at) VALUES(?, ?, ?, ?) ON CONFLICT(id) DO NOTHING').bind(id,hash,'pending',Date.now()).run()
  if (inserted.meta.changes===1) return {kind:'owner',hash}
  const row = await db.prepare('SELECT fingerprint,state FROM contact_attempts WHERE id=?').bind(id).first()
  if (!row) return {kind:'unavailable'}
  if (row.fingerprint!==hash) return {kind:'conflict'}
  if (row.state==='accepted') return {kind:'replay'}
  return {kind:'uncertain'}
}

export async function finishContact(env,id,hash,state) {
  if (state!=='accepted' && state!=='unknown') throw new Error('invalid ledger state')
  const result=await env.CONTACT_ATTEMPT_DB.prepare("UPDATE contact_attempts SET state=?,updated_at=? WHERE id=? AND fingerprint=? AND state='pending'").bind(state,Date.now(),id,hash).run()
  if (result.meta.changes!==1) throw new Error('ledger transition failed')
}
