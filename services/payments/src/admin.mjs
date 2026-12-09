import { createHash, randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'
import { PaymentError } from './cashfree.mjs'
const scrypt = promisify(scryptCallback)
const digest = value => createHash('sha256').update(value).digest('hex')
export async function hashPassword(password) {
  const salt = randomBytes(16).toString('hex')
  return `scrypt:${salt}:${(await scrypt(password, salt, 64)).toString('hex')}`
}
export function createAdmin({ store, settings, catalog }) {
  async function authenticate(token) {
    if (!/^[A-Za-z0-9_-]{43}$/.test(token || '')) throw new PaymentError(401, 'Please sign in to the admin panel.')
    const session = await store.adminSession(digest(token))
    if (!session) throw new PaymentError(401, 'Your session has expired. Please sign in again.')
    return session
  }
  return {
    authenticate,
    async login(body) {
      const hash = settings.ADMIN_PASSWORD_HASH || ''
      const [, salt, expected] = /^scrypt:([a-f0-9]{32}):([a-f0-9]{128})$/.exec(hash) || []
      if (!salt || !settings.ADMIN_EMAIL) throw new PaymentError(503, 'Admin sign-in has not been configured.')
      if (typeof body.password !== 'string' || body.password.length > 256 || typeof body.email !== 'string') throw new PaymentError(401, 'Email or password is incorrect.')
      const actual = await scrypt(body.password, salt, 64)
      if (!timingSafeEqual(actual, Buffer.from(expected, 'hex')) || body.email.trim().toLowerCase() !== settings.ADMIN_EMAIL.trim().toLowerCase()) throw new PaymentError(401, 'Email or password is incorrect.')
      const token = randomBytes(32).toString('base64url')
      const expiresAt = new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString()
      await store.createAdminSession(digest(token), expiresAt)
      return { token, expiresAt, email: settings.ADMIN_EMAIL }
    },
    async logout(token) { await store.deleteAdminSession(digest(token)); return { ok: true } },
    async data(resource, query) {
      if (!['overview', 'orders', 'customers', 'templates', 'feedback', 'contact'].includes(resource)) throw new PaymentError(404, 'Admin page not found.')
      const page = Math.max(1, Math.min(100000, Number.parseInt(query.get('page') || '1', 10) || 1))
      const search = (query.get('search') || '').trim().slice(0, 120)
      const status = query.get('status') || ''
      const defaultMode = ['sandbox', 'production'].includes(settings.CASHFREE_ENV) ? settings.CASHFREE_ENV : 'sandbox'
      const requested = query.get('environment') || defaultMode
      if (!['sandbox', 'production', 'all'].includes(requested)) throw new PaymentError(400, 'Choose sandbox, production or all.')
      return store.adminData(resource, { page, search, status, catalog, environment: requested, defaultMode })
    },
    async update(id, body) {
      if (!['new', 'read', 'replied', 'archived'].includes(body.status)) throw new PaymentError(400, 'Choose a valid message status.')
      const updated = await store.updateSubmission(id, body.status)
      if (!updated) throw new PaymentError(404, 'Message not found.')
      return { ok: true }
    },
  }
}
const fields = {
  feedback: ['name','email','phone','business','favourite_template','collection_rating','what_you_like','suggestions','website_type','preferred_framework','requested_features','project_budget','launch_timeline','website_requirements','follow_up_permission'],
  contact: ['name','email','phone','business','service','budget','timeline','message','privacyConsent'],
}
export async function saveSubmission(store, kind, body, requestId) {
  if (!fields[kind]) throw new PaymentError(404, 'Form not found.')
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(requestId || '')) throw new PaymentError(400, 'Invalid form request. Refresh the page and try again.')
  if (body._honey) return { success: true }
  const data = {}
  for (const key of fields[kind]) {
    if (body[key] !== undefined && typeof body[key] !== 'string') throw new PaymentError(400, 'Please check the form fields.')
    data[key] = (body[key] || '').trim()
    const max = ['message','what_you_like','suggestions','website_requirements'].includes(key) ? 5000 : key === 'requested_features' ? 1000 : 254
    if (data[key].length > max) throw new PaymentError(400, 'One of your answers is too long.')
  }
  if (!data.name || data.name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) throw new PaymentError(400, 'Enter your name and a valid email address.')
  if (kind === 'contact' && (!data.message || data.privacyConsent !== 'accepted')) throw new PaymentError(400, 'Add your project description and accept the privacy policy.')
  if (kind === 'feedback' && (!data.what_you_like || !/^[1-5] - /.test(data.collection_rating))) throw new PaymentError(400, 'Add your feedback and choose a collection rating.')
  data.email = data.email.toLowerCase()
  await store.saveSubmission(kind, requestId, data)
  return { success: true }
}
