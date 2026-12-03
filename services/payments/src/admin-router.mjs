import { PaymentError } from './cashfree.mjs'
import { saveSubmission } from './admin.mjs'
export function createAdminRouter({ admin, store, allowedOrigin, readBody }) {
  const attempts = new Map()
  const limit = (request, bucket, maximum, period) => {
    const now = Date.now()
    for (const [key, value] of attempts) if (value.until <= now) attempts.delete(key)
    const key = bucket + ':' + request.socket.remoteAddress
    const current = attempts.get(key) || { count: 0, until: now + period }
    attempts.set(key, current)
    if (++current.count > maximum) throw new PaymentError(429, 'Too many attempts. Please wait before trying again.')
  }
  const body = async request => {
    if (!(request.headers['content-type'] || '').startsWith('application/json')) throw new PaymentError(415, 'Send a JSON request.')
    let value
    try { value = JSON.parse((await readBody(request)).toString('utf8')) } catch (error) { if (error instanceof PaymentError) throw error; throw new PaymentError(400, 'Invalid request.') }
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new PaymentError(400, 'Invalid request.')
    return value
  }
  return async (request, response, url, json) => {
    if (!url.pathname.startsWith('/api/admin/') && !url.pathname.startsWith('/api/forms/')) return false
    if (request.headers.origin && request.headers.origin !== allowedOrigin) throw new PaymentError(403, 'This website is not allowed.')
    if (!admin || !store) throw new PaymentError(503, 'The admin service is not configured.')
    if (url.pathname.startsWith('/api/forms/') && request.method === 'POST') {
      if (request.headers.origin !== allowedOrigin) throw new PaymentError(403, 'Submit this form from the website.')
      limit(request, 'forms', 15, 60000)
      const kind = url.pathname.slice('/api/forms/'.length)
      json(response, 200, await saveSubmission(store, kind, await body(request), request.headers['idempotency-key']))
      return true
    }
    if (url.pathname === '/api/admin/login' && request.method === 'POST') {
      if (request.headers.origin !== allowedOrigin) throw new PaymentError(403, 'Sign in from the admin page.')
      limit(request, 'login', 10, 15 * 60000)
      json(response, 200, await admin.login(await body(request)))
      return true
    }
    const token = /^Bearer ([A-Za-z0-9_-]{43})$/.exec(request.headers.authorization || '')?.[1]
    await admin.authenticate(token)
    if (url.pathname === '/api/admin/logout' && request.method === 'POST') {
      json(response, 200, await admin.logout(token)); return true
    }
    const update = /^\/api\/admin\/submissions\/([0-9]{1,18})$/.exec(url.pathname)
    if (update && request.method === 'POST') { json(response, 200, await admin.update(update[1], await body(request))); return true }
    const resource = /^\/api\/admin\/(overview|orders|customers|templates|feedback|contact)$/.exec(url.pathname)
    if (resource && request.method === 'GET') { json(response, 200, await admin.data(resource[1], url.searchParams)); return true }
    throw new PaymentError(404, 'Admin endpoint not found.')
  }
}
