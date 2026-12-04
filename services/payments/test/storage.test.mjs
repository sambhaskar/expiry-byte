import test from 'node:test'
import assert from 'node:assert/strict'
import { randomBytes, randomUUID } from 'node:crypto'
import { createCashfree } from '../src/cashfree.mjs'
import { createPayments } from '../src/payments.mjs'
import { createStorage, presignUrl } from '../src/storage.mjs'

const r2 = { R2_ACCOUNT_ID: 'acct123', R2_BUCKET: 'private-bucket', R2_ACCESS_KEY_ID: 'AKIDEXAMPLE', R2_SECRET_ACCESS_KEY: 'mock-secret-value-never-real' }
const live = { CASHFREE_ENV: 'production', CASHFREE_CLIENT_ID: 'example-live-client-id', CASHFREE_CLIENT_SECRET: 'cfsk_ma_prod_example_only', FRONTEND_URL: 'https://experibyte.com', PUBLIC_BACKEND_URL: 'https://experibyte-payments.onrender.com', CHECKOUT_ENABLED: 'true', PRODUCTION_LAUNCH_APPROVED: 'true', ...r2 }
const buyer = { name: 'Test buyer', email: 'example@example.com', phone: '9999999999', productIds: ['sample'] }
const product = { id: 'sample', name: 'Sample', version: '1.0.0', priceInr: 2499, readyForSale: true }

test('SigV4 signer matches the official AWS presigned-URL example', () => {
  const url = presignUrl({ host: 'examplebucket.s3.amazonaws.com', path: '/test.txt', region: 'us-east-1', accessKeyId: 'AKIAIOSFODNN7EXAMPLE', secretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY', expires: 86400, now: new Date('2013-05-24T00:00:00Z') })
  assert.match(url, /X-Amz-Signature=aeeed9bbccd4d02ee5c0109b86d86835f995330da4c265957d157751f604d404$/)
})

test('storage only signs safe zip names and never leaks the secret', () => {
  const storage = createStorage(r2)
  const url = storage.downloadUrl('sample-1.0.0.zip')
  assert(url.startsWith('https://acct123.r2.cloudflarestorage.com/private-bucket/sample-1.0.0.zip?'))
  assert(!url.includes(r2.R2_SECRET_ACCESS_KEY))
  assert.match(url, /X-Amz-Expires=300/)
  for (const bad of ['../secret.zip', 'a/b.zip', 'x.txt', '', 'UPPER.zip']) assert.throws(() => storage.downloadUrl(bad))
  assert.equal(createStorage({}).configured, false)
})

test('storage.exists checks the private bucket with a signed HEAD request', async () => {
  const seen = []
  const ok = createStorage(r2, async (url, options) => { seen.push({ url, method: options.method }); return new Response(null, { status: 200, headers: { 'content-length': '1024' } }) })
  assert.equal(await ok.exists('sample-1.0.0.zip'), true)
  assert.equal(seen[0].method, 'HEAD'); assert.match(seen[0].url, /X-Amz-Signature=/)
  assert.equal(await createStorage(r2, async () => new Response(null, { status: 404 })).exists('sample-1.0.0.zip'), false)
  assert.equal(await createStorage(r2, async () => { throw new Error('network') }).exists('sample-1.0.0.zip'), false)
})

function fixture(fetchImpl) {
  const records = new Map()
  const store = {
    async ensureOrder(order) { const old = [...records.values()].find(row => row.requestKey === order.requestKey); if (old) return old; const row = { ...order, status: 'pending' }; records.set(row.id, row); return row },
    async withPaymentSession(id, create) { const row = records.get(id); if (!row.paymentSessionId) row.paymentSessionId = (await create(row)).payment_session_id; return row },
    async getOrder(id) { return records.get(id) },
    async markPaid(id) { const row = records.get(id); row.status = 'paid'; return row },
    async recordWebhook() {},
  }
  let paid = true
  const cashfree = { async createOrder() { return { payment_session_id: 'mock-session' } }, async getOrder(id) { return { order_id: id, order_status: paid ? 'PAID' : 'ACTIVE', order_currency: 'INR', order_amount: 2499 } } }
  const storage = createStorage(r2, fetchImpl)
  return { service: createPayments({ store, cashfree, catalog: [product], settings: live, storage }), records, key: randomUUID(), token: randomBytes(32).toString('base64url'), setPaid: value => { paid = value } }
}
const present = async () => new Response(null, { status: 200, headers: { 'content-length': '2048' } })

test('download link is refused until payment is verified, then issued as an expiring R2 URL', async () => {
  const f = fixture(present)
  f.setPaid(false)
  const order = await f.service.checkout(buyer, f.key, f.token)
  await assert.rejects(f.service.downloadLink(order.orderId, 'sample', f.token), { status: 403 })
  f.setPaid(true)
  await f.service.status(order.orderId, f.token)
  await assert.rejects(f.service.downloadLink(order.orderId, 'sample', randomBytes(32).toString('base64url')), { status: 404 })
  await assert.rejects(f.service.downloadLink(order.orderId, 'sample', undefined), { status: 401 })
  await assert.rejects(f.service.downloadLink(order.orderId, 'other-product', f.token), { status: 404 })
  const link = await f.service.downloadLink(order.orderId, 'sample', f.token)
  assert.equal(link.expiresIn, 300); assert.equal(link.name, 'sample-1.0.0.zip')
  assert(link.url.startsWith('https://acct123.r2.cloudflarestorage.com/private-bucket/sample-1.0.0.zip?'))
  assert(!link.url.includes(r2.R2_SECRET_ACCESS_KEY))
})

test('a paid order gets a clear temporary error if the file is missing from R2', async () => {
  const f = fixture(async () => new Response(null, { status: 404 }))
  await assert.rejects(f.service.checkout(buyer, f.key, f.token), { status: 503 })
})
