import test from 'node:test'
import assert from 'node:assert/strict'
import { createHmac, randomBytes, randomUUID } from 'node:crypto'
import { mkdtemp, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { createPayments } from '../src/payments.mjs'
import { createCashfree } from '../src/cashfree.mjs'
import { createPaymentServer } from '../src/server.mjs'

const catalog = [{ id: 'sample', name: 'Sample Template', version: '1.0.0', priceInr: 2499 }]
const settings = { CASHFREE_ENV: 'sandbox', CHECKOUT_ENABLED: 'true', CASHFREE_CLIENT_SECRET: 'test-webhook-secret', FRONTEND_URL: 'http://localhost:5174' }
const buyer = { name: 'Sandbox Buyer', email: 'test@example.com', phone: '9999999999', productIds: ['sample'] }
function setup(overrides = {}) {
  const records = new Map(), events = new Set()
  let creates = 0, providerStatus = 'ACTIVE', providerAmount = 2499
  const store = {
    async ensureOrder(order) { let record = [...records.values()].find(value => value.requestKey === order.requestKey); if (!record) { record = { ...order, status: 'pending' }; records.set(record.id, record) } return record },
    async withPaymentSession(id, create) { const order = records.get(id); if (!order.paymentSessionId) order.paymentSessionId = (await create(order)).payment_session_id; return order },
    async getOrder(id) { return records.get(id) },
    async markPaid(id) { const order = records.get(id); order.status = 'paid'; return order },
    async recordWebhook(key) { events.add(key) },
  }
  const cashfree = { async createOrder(order) { creates++; return { order_id: order.id, order_amount: providerAmount, order_currency: 'INR', payment_session_id: 'session_test' } }, async getOrder(id) { return { order_id: id, order_amount: providerAmount, order_currency: 'INR', order_status: providerStatus } } }
  const service = createPayments({ store, cashfree, catalog, settings: { ...settings, ...overrides } })
  return { service, records, events, token: randomBytes(32).toString('base64url'), key: randomUUID(), get creates() { return creates }, paid() { providerStatus = 'PAID' }, wrongAmount() { providerAmount = 1 } }
}
const signed = (orderId, secret = settings.CASHFREE_CLIENT_SECRET) => {
  const raw = Buffer.from(JSON.stringify({ type: 'PAYMENT_SUCCESS_WEBHOOK', data: { order: { order_id: orderId }, payment: { payment_status: 'SUCCESS', cf_payment_id: '123456789' } } }))
  const timestamp = String(Date.now())
  return [raw, timestamp, createHmac('sha256', secret).update(timestamp).update(raw).digest('base64')]
}

test('checkout uses server prices and safely reuses the same request', async () => {
  const f = setup(); const a = await f.service.checkout({ ...buyer, amount: 1, priceInr: 1 }, f.key, f.token)
  const b = await f.service.checkout(buyer, f.key, f.token)
  assert.equal(a.amountPaise, 249900); assert.equal(a.orderId, b.orderId); assert.equal(f.creates, 1)
  await assert.rejects(f.service.checkout({ ...buyer, name: 'Another buyer' }, f.key, f.token), { status: 409 })
})
test('temporary test price applies only to the named test email', async () => {
  const f = setup({ LIVE_TEST_EMAIL: 'Owner@Example.com', LIVE_TEST_PRICE_INR: '1' })
  const own = await f.service.checkout({ ...buyer, email: 'owner@example.com' }, f.key, f.token)
  assert.equal(own.amountPaise, 100)
  const other = setup({ LIVE_TEST_EMAIL: 'owner@example.com', LIVE_TEST_PRICE_INR: '1' })
  assert.equal((await other.service.checkout(buyer, other.key, other.token)).amountPaise, 249900)
  const bad = setup({ LIVE_TEST_EMAIL: 'owner@example.com', LIVE_TEST_PRICE_INR: '0.5' })
  assert.equal((await bad.service.checkout({ ...buyer, email: 'owner@example.com' }, bad.key, bad.token)).amountPaise, 249900)
  const unset = setup({ LIVE_TEST_PRICE_INR: '1' })
  assert.equal((await unset.service.checkout(buyer, unset.key, unset.token)).amountPaise, 249900)
})
test('a catalogue entry can reuse an existing ZIP through a safe explicit file name', async () => {
  const original = [...catalog]
  catalog.push({ id: 'one-rupee', name: 'Test', version: '1.0.0', priceInr: 1, file: 'sample-1.0.0.zip' }, { id: 'bad-file', name: 'Bad', version: '1.0.0', priceInr: 1, file: '../secret.zip' })
  try {
    const f = setup(); const ok = await f.service.checkout({ ...buyer, productIds: ['one-rupee'] }, f.key, f.token)
    assert.equal(ok.amountPaise, 100)
    assert.equal(f.records.get(ok.orderId).items[0].file, 'sample-1.0.0.zip')
    const g = setup(); const bad = await g.service.checkout({ ...buyer, productIds: ['bad-file'] }, g.key, g.token)
    assert.equal(g.records.get(bad.orderId).items[0].file, 'bad-file-1.0.0.zip')
  } finally { catalog.length = 0; catalog.push(...original) }
})
test('unapproved production and disabled checkout cannot create an order', async () => {
  for (const options of [{ CASHFREE_ENV: 'production' }, { CHECKOUT_ENABLED: 'false' }]) {
    const f = setup(options); await assert.rejects(f.service.checkout(buyer, f.key, f.token), { status: 503 }); assert.equal(f.creates, 0)
  }
  assert.throws(() => createCashfree({ CASHFREE_ENV: 'production' }), { status: 503 })
})
test('unknown templates, duplicate items and invalid buyers are rejected', async () => {
  for (const body of [{ ...buyer, productIds: ['unknown'] }, { ...buyer, productIds: ['sample', 'sample'] }, { ...buyer, phone: '123' }]) {
    const f = setup(); await assert.rejects(f.service.checkout(body, f.key, f.token), { status: 400 }); assert.equal(f.creates, 0)
  }
})
test('order and download access require the correct private token', async () => {
  const f = setup(); const order = await f.service.checkout(buyer, f.key, f.token)
  await assert.rejects(f.service.status(order.orderId, randomBytes(32).toString('base64url')), { status: 404 })
  await assert.rejects(f.service.download(order.orderId, 'sample', f.token), { status: 403 })
})
test('forged or edited webhook cannot mark an order paid', async () => {
  const f = setup(); const order = await f.service.checkout(buyer, f.key, f.token); f.paid()
  await assert.rejects(f.service.webhook(...signed(order.orderId, 'wrong-secret')), { status: 401 })
  const [raw, timestamp, signature] = signed(order.orderId)
  await assert.rejects(f.service.webhook(Buffer.concat([raw, Buffer.from(' ')]), timestamp, signature), { status: 401 })
  assert.equal(f.records.get(order.orderId).status, 'pending')
})
test('signed webhook still requires Cashfree PAID status and matching amount', async () => {
  const f = setup(); const order = await f.service.checkout(buyer, f.key, f.token)
  await f.service.webhook(...signed(order.orderId)); assert.equal(f.records.get(order.orderId).status, 'pending')
  f.paid(); f.wrongAmount(); await assert.rejects(f.service.webhook(...signed(order.orderId)), { status: 409 })
  assert.equal(f.records.get(order.orderId).status, 'pending')
})
test('duplicate success events remain idempotent; status refresh can verify payment', async () => {
  const f = setup(); const order = await f.service.checkout(buyer, f.key, f.token); f.paid()
  const event = signed(order.orderId); await f.service.webhook(...event); await f.service.webhook(...event)
  assert.equal(f.events.size, 1); assert.equal((await f.service.status(order.orderId, f.token)).status, 'paid')
  const other = setup(); const pending = await other.service.checkout(buyer, other.key, other.token); other.paid()
  assert.equal((await other.service.status(pending.orderId, other.token)).status, 'paid')
})
test('only a paid order can download a purchased private file', async () => {
  const folder = await mkdtemp(path.join(tmpdir(), 'experibyte-payment-'))
  try {
    await writeFile(path.join(folder, 'sample-1.0.0.zip'), 'private test artifact')
    const f = setup({ DOWNLOADS_DIR: folder }); const order = await f.service.checkout(buyer, f.key, f.token); f.paid(); await f.service.status(order.orderId, f.token)
    assert.equal((await f.service.download(order.orderId, 'sample', f.token)).name, 'sample-1.0.0.zip')
    await assert.rejects(f.service.download(order.orderId, 'other', f.token), { status: 404 })
  } finally { await rm(folder, { recursive: true }) }
})
test('HTTP API permits the configured frontend and rejects another origin', async () => {
  const f = setup(); const server = createPaymentServer({ payments: f.service, settings })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  try {
    const root = `http://127.0.0.1:${server.address().port}`
    assert.equal((await fetch(root + '/health')).status, 200)
    assert.equal((await fetch(root + '/api/store/checkout', { method: 'OPTIONS', headers: { Origin: 'https://untrusted.example' } })).status, 403)
    const response = await fetch(root + '/api/store/checkout', { method: 'POST', headers: { Origin: settings.FRONTEND_URL, 'Content-Type': 'application/json', 'Idempotency-Key': f.key, Authorization: `Bearer ${f.token}` }, body: JSON.stringify(buyer) })
    assert.equal(response.status, 200); assert.equal(response.headers.get('access-control-allow-origin'), settings.FRONTEND_URL)
  } finally { server.closeAllConnections(); await new Promise(resolve => server.close(resolve)) }
})
