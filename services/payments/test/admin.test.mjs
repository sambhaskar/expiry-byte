import test from 'node:test'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { hashPassword, createAdmin, saveSubmission } from '../src/admin.mjs'
import { createPaymentServer } from '../src/server.mjs'
const email = 'owner@example.com'
async function setup() {
  const sessions = new Map(), submissions = new Map()
  const settings = { FRONTEND_URL: 'http://localhost:5174', ADMIN_EMAIL: email, ADMIN_PASSWORD_HASH: await hashPassword('a-long-private-test-password') }
  const store = {
    async createAdminSession(hash, expiry) { sessions.set(hash, { expires_at: expiry }) },
    async adminSession(hash) { return sessions.get(hash) },
    async deleteAdminSession(hash) { sessions.delete(hash) },
    async saveSubmission(kind, id, data) { if (!submissions.has(id)) submissions.set(id, { kind, data }) },
    async adminData(resource) { return { resource, rows: [] } },
    async updateSubmission(id, status) { return id === '1' ? { id, status } : null },
  }
  return { admin: createAdmin({ store, settings, catalog: [] }), store, settings, sessions, submissions }
}
test('admin passwords are salted hashes; sessions are hashed, authenticated and revoked', async () => {
  const { admin, sessions } = await setup()
  await assert.rejects(admin.login({ email, password: 'incorrect' }), { status: 401 })
  await assert.rejects(admin.login({ email: 'wrong@example.com', password: 'a-long-private-test-password' }), { status: 401 })
  const result = await admin.login({ email, password: 'a-long-private-test-password' })
  assert.equal(result.token.length, 43)
  assert.equal(sessions.has(result.token), false)
  await admin.authenticate(result.token)
  await admin.logout(result.token)
  await assert.rejects(admin.authenticate(result.token), { status: 401 })
})
test('forms validate required fields, discard unapproved fields and retry idempotently', async () => {
  const { store, submissions } = await setup()
  const id = randomUUID()
  await assert.rejects(saveSubmission(store, 'contact', { name: 'A', email: 'bad', message: 'Hello' }, id), { status: 400 })
  await assert.rejects(saveSubmission(store, 'contact', { name: 'A', email, message: 'Hello' }, id), { status: 400 })
  const payload = { name: 'Client', email, message: '<script>alert(1)</script>', privacyConsent: 'accepted', role: 'admin' }
  await saveSubmission(store, 'contact', payload, id)
  await saveSubmission(store, 'contact', payload, id)
  assert.equal(submissions.size, 1)
  assert.equal(submissions.get(id).data.role, undefined)
  assert.equal(submissions.get(id).data.message, payload.message)
  await assert.rejects(saveSubmission(store, 'feedback', { name: 'A', email, what_you_like: 'Motion', collection_rating: '9 - invalid' }, randomUUID()), { status: 400 })
  await saveSubmission(store, 'feedback', { name: 'A', email, what_you_like: 'Motion', collection_rating: '5 - Love it' }, randomUUID())
  assert.equal(submissions.size, 2)
})
test('all admin data is private and CORS, updates, expiry and sign-in limits are enforced', async t => {
  const context = await setup()
  const server = createPaymentServer(context)
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  t.after(() => new Promise(resolve => server.close(resolve)))
  const base = 'http://127.0.0.1:' + server.address().port
  for (const resource of ['overview','orders','customers','templates','feedback','contact']) assert.equal((await fetch(base + '/api/admin/' + resource)).status, 401)
  const headers = { Origin: context.settings.FRONTEND_URL, 'Content-Type': 'application/json' }
  assert.equal((await fetch(base + '/api/admin/login', { method:'POST', headers: { ...headers, Origin: 'https://wrong.example' }, body: JSON.stringify({ email, password:'a-long-private-test-password' }) })).status, 403)
  const response = await fetch(base + '/api/admin/login', { method: 'POST', headers, body: JSON.stringify({ email, password:'a-long-private-test-password' }) })
  assert.equal(response.status,200)
  const { token } = await response.json()
  const auth = { ...headers, Authorization: 'Bearer ' + token }
  assert.equal((await fetch(base + '/api/admin/orders', { headers: auth })).status,200)
  assert.equal((await fetch(base + '/api/admin/submissions/1', { method:'POST',headers:auth,body:JSON.stringify({status:'paid'}) })).status,400)
  assert.equal((await fetch(base + '/api/admin/submissions/1', { method:'POST',headers:auth,body:JSON.stringify({status:'read'}) })).status,200)
  await fetch(base + '/api/admin/logout', {method:'POST',headers:auth})
  assert.equal((await fetch(base + '/api/admin/orders', {headers:auth})).status,401)
  for (let i=0;i<10;i++) await fetch(base + '/api/admin/login', {method:'POST',headers,body:JSON.stringify({email,password:'wrong'})})
  assert.equal((await fetch(base + '/api/admin/login', {method:'POST',headers,body:JSON.stringify({email,password:'wrong'})})).status,429)
})

test('admin reporting separates sandbox and production, defaulting to the server mode', async () => {
  const { admin, store, settings } = await setup()
  const seen = []
  store.adminData = async (resource, options) => { seen.push(options); return { resource, rows: [] } }
  await admin.data('orders', new URLSearchParams())
  assert.equal(seen.at(-1).environment, 'sandbox')
  settings.CASHFREE_ENV = 'production'
  await admin.data('overview', new URLSearchParams())
  assert.equal(seen.at(-1).environment, 'production'); assert.equal(seen.at(-1).defaultMode, 'production')
  for (const environment of ['sandbox', 'all', 'production']) { await admin.data('customers', new URLSearchParams({ environment })); assert.equal(seen.at(-1).environment, environment) }
  await assert.rejects(admin.data('orders', new URLSearchParams({ environment: "production' OR 1=1" })), { status: 400 })
  await assert.rejects(admin.data('orders', new URLSearchParams({ environment: 'live' })), { status: 400 })
})
