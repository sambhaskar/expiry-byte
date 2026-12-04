import test from 'node:test'
import assert from 'node:assert/strict'
import { randomBytes, randomUUID, createHash } from 'node:crypto'
import { createPayments } from '../src/payments.mjs'
import { createEmail, downloadsEmail } from '../src/email.mjs'
import { createStorage } from '../src/storage.mjs'

const hash = value => createHash('sha256').update(value).digest('hex')
const base = { CASHFREE_ENV: 'production', CASHFREE_CLIENT_ID: 'example-live-client-id', CASHFREE_CLIENT_SECRET: 'cfsk_ma_prod_example_only', FRONTEND_URL: 'https://experibyte.com', PUBLIC_BACKEND_URL: 'https://experibyte-payments.onrender.com', CHECKOUT_ENABLED: 'true', PRODUCTION_LAUNCH_APPROVED: 'true', R2_ACCOUNT_ID: 'acct', R2_BUCKET: 'bucket', R2_ACCESS_KEY_ID: 'AKID', R2_SECRET_ACCESS_KEY: 'mock-secret', BREVO_API_KEY: 'xkeysib-mock-key-not-real', EMAIL_FROM: 'hello@example.com' }
const buyer = { name: 'Asha <b>Rao</b>', email: 'Asha@Example.com', phone: '9999999999', productIds: ['sample'] }
const product = { id: 'sample', name: 'Sample & Co', version: '1.0.0', priceInr: 2499, readyForSale: true }

function fixture(overrides = {}, { failSend = 0 } = {}) {
  const orders = new Map(), access = new Map(), sent = []
  let failures = failSend
  const store = {
    async ensureOrder(order) { const old = [...orders.values()].find(row => row.requestKey === order.requestKey); if (old) return old; const row = { ...order, status: 'pending' }; orders.set(row.id, row); return row },
    async withPaymentSession(id, create) { const row = orders.get(id); if (!row.paymentSessionId) row.paymentSessionId = (await create(row)).payment_session_id; return row },
    async getOrder(id) { return orders.get(id) },
    async markPaid(id) { const row = orders.get(id); row.status = 'paid'; row.paid_at = Date.now(); return row },
    async recordWebhook() {},
    async claimConfirmation(id) { const row = orders.get(id); if (row.status !== 'paid' || row.confirmed) return false; row.confirmed = true; return true },
    async releaseConfirmation(id) { orders.get(id).confirmed = false },
    async addAccessToken(orderId, tokenHash, expiresAt) { access.set(tokenHash, { orderId, expiresAt }) },
    async hasAccessToken(orderId, tokenHash) { const row = access.get(tokenHash); return Boolean(row && row.orderId === orderId && Date.parse(row.expiresAt) > Date.now()) },
    async paidOrdersByEmail(address, mode) { return [...orders.values()].filter(row => row.status === 'paid' && row.mode === mode && row.customer.email === address) },
  }
  const cashfree = { async createOrder() { return { payment_session_id: 'mock-session' } }, async getOrder(id) { return { order_id: id, order_status: 'PAID', order_currency: 'INR', order_amount: 2499 } } }
  const settings = { ...base, ...overrides }
  const email = createEmail(settings, async (url, options) => { if (failures-- > 0) return new Response('{}', { status: 500 }); sent.push({ url, headers: options.headers, body: JSON.parse(options.body) }); return new Response('{}', { status: 201 }) })
  const storage = createStorage(settings, async () => new Response(null, { status: 200, headers: { 'content-length': '10' } }))
  return { service: createPayments({ store, cashfree, catalog: [product], settings, storage, email }), orders, sent, key: randomUUID(), token: randomBytes(32).toString('base64url') }
}
const linkOf = message => /#order=(eb_[a-f0-9]{32})&token=([A-Za-z0-9_-]{43})/.exec(message.body.textContent)

test('Brevo client sends a correct request and never puts the API key in the message', async () => {
  const f = fixture()
  const order = await f.service.checkout(buyer, f.key, f.token)
  await f.service.status(order.orderId, f.token); await f.service.idle()
  assert.equal(f.sent.length, 1)
  const [message] = f.sent
  assert.equal(message.url, 'https://api.brevo.com/v3/smtp/email'); assert.equal(message.headers['api-key'], base.BREVO_API_KEY)
  assert.deepEqual(message.body.to, [{ email: 'asha@example.com' }]); assert.equal(message.body.sender.email, 'hello@example.com')
  assert(!JSON.stringify(message.body).includes(base.BREVO_API_KEY))
  assert(message.body.htmlContent.includes('Sample &amp; Co')); assert(message.body.htmlContent.includes('Asha &lt;b&gt;Rao&lt;/b&gt;')); assert(!message.body.htmlContent.includes('<b>Rao'))
  assert.equal(createEmail({}).enabled, false)
})

test('confirmation is sent once per paid order, and its link re-opens the order without the original token', async () => {
  const f = fixture()
  const order = await f.service.checkout(buyer, f.key, f.token)
  await f.service.status(order.orderId, f.token); await f.service.status(order.orderId, f.token); await f.service.idle()
  assert.equal(f.sent.length, 1)
  const [, id, token] = linkOf(f.sent[0]); assert.equal(id, order.orderId)
  assert.equal((await f.service.status(id, token)).status, 'paid')
  assert.equal((await f.service.downloadLink(id, 'sample', token)).name, 'sample-1.0.0.zip')
  await assert.rejects(f.service.status(id, randomBytes(32).toString('base64url')), { status: 404 })
})

test('a failed confirmation email is retried on the next check, not lost or duplicated', async () => {
  const f = fixture({}, { failSend: 1 })
  const order = await f.service.checkout(buyer, f.key, f.token)
  await f.service.status(order.orderId, f.token); await f.service.idle()
  assert.equal(f.sent.length, 0)
  await f.service.status(order.orderId, f.token); await f.service.idle()
  assert.equal(f.sent.length, 1)
  await f.service.status(order.orderId, f.token); await f.service.idle()
  assert.equal(f.sent.length, 1)
})

test('sandbox orders are not emailed unless explicitly enabled', async () => {
  const sandbox = { CASHFREE_ENV: 'sandbox', CASHFREE_CLIENT_ID: 'TEST-example', CASHFREE_CLIENT_SECRET: 'cfsk_ma_test_example', FRONTEND_URL: 'http://localhost:5174', PUBLIC_BACKEND_URL: 'http://localhost:10000' }
  const off = fixture(sandbox); const a = await off.service.checkout(buyer, off.key, off.token); await off.service.status(a.orderId, off.token); await off.service.idle()
  assert.equal(off.sent.length, 0)
  const on = fixture({ ...sandbox, EMAIL_IN_SANDBOX: 'true' }); const b = await on.service.checkout(buyer, on.key, on.token); await on.service.status(b.orderId, on.token); await on.service.idle()
  assert.equal(on.sent.length, 1)
})

test('recovery answers identically for known and unknown emails, and only emails real buyers', async () => {
  const f = fixture()
  const order = await f.service.checkout(buyer, f.key, f.token); await f.service.status(order.orderId, f.token); await f.service.idle()
  f.sent.length = 0
  const unknown = await f.service.recover('nobody@example.com'); assert.equal(f.sent.length, 0)
  const known = await f.service.recover('ASHA@example.com'); assert.deepEqual(known, unknown); assert.equal(f.sent.length, 1)
  assert.equal(f.sent[0].body.subject, 'Your Experibyte template downloads')
  const [, id, token] = linkOf(f.sent[0]); assert.equal((await f.service.status(id, token)).status, 'paid')
  await assert.rejects(f.service.recover('not-an-email'), { status: 400 })
  await assert.rejects(f.service.recover(undefined), { status: 400 })
})

test('recovery is rate limited per address and unavailable when email is not configured', async () => {
  const f = fixture()
  for (let i = 0; i < 3; i++) await f.service.recover('someone@example.com')
  await assert.rejects(f.service.recover('someone@example.com'), { status: 429 })
  await f.service.recover('other@example.com')
  const off = fixture({ BREVO_API_KEY: '' })
  await assert.rejects(off.service.recover('someone@example.com'), { status: 503 })
})

test('email templates escape every customer-controlled value', () => {
  const { html, text } = downloadsEmail({ name: '<script>x</script>', orders: [{ id: 'eb_1', amountPaise: 100, items: [{ name: '"><img src=x onerror=1>', version: '<1>' }], url: 'https://experibyte.com/orders#order=eb_1&token=abc' }] })
  assert(!html.includes('<script>') && !html.includes('<img')); assert(text.includes('Download: https://experibyte.com/orders#order=eb_1'))
})
