import { createHmac, timingSafeEqual } from 'node:crypto'

export class PaymentError extends Error {
  constructor(status, message) { super(message); this.status = status }
}

export function verifyWebhook(raw, timestamp, signature, secret) {
  if (!secret || !/^\d{10,16}$/.test(timestamp || '') || !/^[A-Za-z0-9+/]{43}=$/.test(signature || '')) return false
  const actual = Buffer.from(signature, 'base64')
  const expected = createHmac('sha256', secret).update(timestamp).update(raw).digest()
  return actual.length === expected.length && timingSafeEqual(actual, expected)
}

export function paymentMode(settings) {
  if (!['sandbox', 'production'].includes(settings.CASHFREE_ENV)) throw new PaymentError(503, 'Choose a valid Cashfree environment.')
  return settings.CASHFREE_ENV
}
export function createCashfree(settings, fetcher = fetch) {
  const mode = paymentMode(settings)
  const valid = mode === 'sandbox'
    ? settings.CASHFREE_CLIENT_ID?.startsWith('TEST') && settings.CASHFREE_CLIENT_SECRET?.startsWith('cfsk_ma_test_')
    : typeof settings.CASHFREE_CLIENT_ID === 'string' && settings.CASHFREE_CLIENT_ID.length >= 10 && !settings.CASHFREE_CLIENT_ID.startsWith('TEST') && settings.CASHFREE_CLIENT_SECRET?.startsWith('cfsk_ma_prod_')
  if (!valid) throw new PaymentError(503, 'Cashfree credentials do not match the selected environment.')
  const base = mode === 'production' ? 'https://api.cashfree.com/pg' : 'https://sandbox.cashfree.com/pg'
  async function api(path, options = {}) {
    let response
    try {
      response = await fetcher(`${base}${path}`, {
        ...options,
        headers: { 'x-api-version': '2025-01-01', 'x-client-id': settings.CASHFREE_CLIENT_ID, 'x-client-secret': settings.CASHFREE_CLIENT_SECRET, Accept: 'application/json', 'Content-Type': 'application/json', ...options.headers },
        signal: AbortSignal.timeout(15000),
      })
    } catch { throw new PaymentError(502, 'Cashfree could not be reached. Please try again.') }
    const body = await response.json().catch(() => ({}))
    if (!response.ok) throw new PaymentError(502, 'Cashfree could not process this request. Please try again.')
    return body
  }
  return {
    async createOrder(order) {
      const frontend = new URL(settings.FRONTEND_URL)
      if (!['https:', 'http:'].includes(frontend.protocol)) throw new PaymentError(503, 'The return URL is not configured.')
      const returnUrl = new URL('/templates/cart', frontend)
      returnUrl.searchParams.set('payment_order', order.id)
      const meta = { return_url: returnUrl.href }
      if (settings.PUBLIC_BACKEND_URL) {
        const backend = new URL(settings.PUBLIC_BACKEND_URL)
        if (backend.protocol === 'https:') meta.notify_url = new URL('/api/store/webhooks/cashfree', backend).href
      }
      return api('/orders', {
        method: 'POST', headers: { 'x-idempotency-key': order.requestKey },
        body: JSON.stringify({ order_id: order.id, order_amount: order.amountPaise / 100, order_currency: 'INR', customer_details: { customer_id: order.id, customer_name: order.customer.name, customer_email: order.customer.email, customer_phone: order.customer.phone }, order_meta: meta, order_note: mode === 'sandbox' ? 'Experibyte template order — SANDBOX TEST' : 'Experibyte template purchase' }),
      })
    },
    getOrder(id) { return api(`/orders/${encodeURIComponent(id)}`) },
  }
}
