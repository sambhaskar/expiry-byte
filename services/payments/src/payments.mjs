import { createHash, randomBytes, randomUUID, timingSafeEqual } from 'node:crypto'
import { realpath, stat } from 'node:fs/promises'
import path from 'node:path'
import { PaymentError, verifyWebhook, paymentMode } from './cashfree.mjs'
import { createStorage } from './storage.mjs'
import { createEmail, downloadsEmail } from './email.mjs'

const hash = value => createHash('sha256').update(value).digest('hex')
const sameHash = (a, b) => typeof a === 'string' && typeof b === 'string' && a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b))
const tokenValid = token => typeof token === 'string' && /^[A-Za-z0-9_-]{43,128}$/.test(token)

export function createPayments({ store, cashfree, catalog, settings, storage = createStorage(settings), email = createEmail(settings) }) {
  const mode = paymentMode(settings)
  // A catalogue entry may reuse an existing ZIP through an explicit "file" name (only plain .zip names are accepted).
  const productFile = product => (typeof product.file === 'string' && /^[A-Za-z0-9._-]+\.zip$/.test(product.file) ? product.file : `${product.id}-${product.version}.zip`)
  const products = new Map(catalog.filter(product => !product.hidden).map(product => [product.id, product]))
  function enabled() {
    if (settings.CHECKOUT_ENABLED !== 'true') throw new PaymentError(503, 'Checkout is not enabled.')
    if (mode === 'production') {
      if (settings.PRODUCTION_LAUNCH_APPROVED !== 'true') throw new PaymentError(503, 'Production launch is not enabled.')
      try {
        if (new URL(settings.FRONTEND_URL).protocol !== 'https:' || new URL(settings.PUBLIC_BACKEND_URL).protocol !== 'https:') throw new Error('HTTPS required')
      } catch { throw new PaymentError(503, 'Production checkout URLs are not configured.') }
    }
  }
  async function downloadFile(item) {
    if (storage.configured) {
      if (!(await storage.exists(item.file))) throw new PaymentError(503, 'This download is temporarily unavailable.')
      return { remote: true, name: item.file }
    }
    if (!settings.DOWNLOADS_DIR) throw new PaymentError(503, 'Download storage is not configured yet.')
    let file
    try {
      const root = await realpath(settings.DOWNLOADS_DIR)
      file = await realpath(path.join(root, item.file))
      const relative = path.relative(root, file)
      if (relative.startsWith('..') || path.isAbsolute(relative) || !(await stat(file)).isFile()) throw new Error('Invalid file')
    } catch { throw new PaymentError(503, 'This download is temporarily unavailable.') }
    return { file, name: item.file }
  }
  const pending = new Set()
  const recoverLimits = new Map()
  const ACCESS_DAYS = 30
  const emailsAllowed = () => email.enabled && (mode === 'production' || settings.EMAIL_IN_SANDBOX === 'true')
  async function accessLink(order) {
    const token = randomBytes(32).toString('base64url')
    await store.addAccessToken(order.id, hash(token), new Date(Date.now() + ACCESS_DAYS * 86400000).toISOString())
    return `${new URL(settings.FRONTEND_URL).origin}/orders#order=${order.id}&token=${token}`
  }
  // Sends the confirmation exactly once per paid order; a failed send is released so a later status check retries it.
  async function confirm(order) {
    if (order.status !== 'paid' || !emailsAllowed() || !(await store.claimConfirmation(order.id))) return
    try {
      const url = await accessLink(order)
      await email.send({ to: order.customer.email, ...downloadsEmail({ name: order.customer.name, confirmation: true, orders: [{ id: order.id, amountPaise: order.amountPaise, items: order.items, url }] }) })
    } catch { await store.releaseConfirmation(order.id).catch(() => {}); console.error('Confirmation email could not be sent.') }
  }
  const track = promise => { const done = promise.catch(() => {}); pending.add(done); void done.finally(() => pending.delete(done)) }
  async function authorised(id, token) {
    if (!tokenValid(token)) throw new PaymentError(401, 'The order access token is missing or invalid.')
    const order = await store.getOrder(id)
    if (!order || (order.mode || 'sandbox') !== mode || !(sameHash(order.tokenHash, hash(token)) || await store.hasAccessToken?.(id, hash(token)))) throw new PaymentError(404, 'Order not found.')
    return order
  }
  function publicOrder(order) {
    return { orderId: order.id, status: order.status, amountPaise: order.amountPaise, currency: order.currency, mode, items: order.items.map(({ id, name, version, pricePaise }) => ({ id, name, version, pricePaise })), paymentSessionId: order.status === 'paid' ? undefined : order.paymentSessionId }
  }
  async function verifyPaid(order, provider, paymentId) {
    if (provider.order_id !== order.id || provider.order_currency !== 'INR' || !Number.isFinite(Number(provider.order_amount)) || Math.round(Number(provider.order_amount) * 100) !== order.amountPaise) throw new PaymentError(409, 'The payment details do not match this order.')
    if (provider.order_status !== 'PAID') return order
    const paid = await store.markPaid(order.id, paymentId)
    track(confirm(paid))
    return paid
  }
  return {
    async configuration() {
      try {
        enabled()
        if (mode === 'production') {
          const offered = [...products.values()].filter(product => product.readyForSale === true)
          if (!offered.length) return { mode, enabled: false, emails: emailsAllowed() }
          await Promise.all(offered.map(product => downloadFile({ file: productFile(product) })))
        }
        return { mode, enabled: true, emails: emailsAllowed() }
      } catch { return { mode, enabled: false, emails: emailsAllowed() } }
    },
    async checkout(payload, requestKey, token) {
      enabled()
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(requestKey || '') || !tokenValid(token)) throw new PaymentError(400, 'A valid checkout request and access token are required.')
      if (!Array.isArray(payload.productIds) || payload.productIds.length < 1 || payload.productIds.length > 10 || payload.productIds.some(id => typeof id !== 'string') || new Set(payload.productIds).size !== payload.productIds.length) throw new PaymentError(400, 'Choose between one and ten different templates.')
      const customer = { name: String(payload.name || '').trim(), email: String(payload.email || '').trim().toLowerCase(), phone: String(payload.phone || '').replace(/[\s()-]/g, '').replace(/^\+91/, '') }
      if (!customer.name || customer.name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email) || customer.email.length > 254 || !/^[6-9]\d{9}$/.test(customer.phone)) throw new PaymentError(400, 'Enter a name, valid email and 10-digit Indian mobile number.')
      // Temporary live-test price: only for the one buyer email named in LIVE_TEST_EMAIL. Remove both settings after testing.
      const testEmail = String(settings.LIVE_TEST_EMAIL || '').trim().toLowerCase()
      const testPriceInr = testEmail && /^\d{1,3}$/.test(String(settings.LIVE_TEST_PRICE_INR || '')) ? Number(settings.LIVE_TEST_PRICE_INR) : 0
      const items = [...payload.productIds].sort().map(id => {
        const product = products.get(id)
        if (!product || (mode === 'production' && product.readyForSale !== true) || !Number.isSafeInteger(product.priceInr) || product.priceInr < 1) throw new PaymentError(400, 'One of the selected templates is unavailable.')
        return { id: product.id, name: product.name, version: product.version, pricePaise: (testPriceInr && customer.email === testEmail ? testPriceInr : product.priceInr) * 100, file: productFile(product) }
      })
      if (mode === 'production') for (const item of items) await downloadFile(item)
      const amountPaise = items.reduce((total, item) => total + item.pricePaise, 0)
      const fingerprint = hash(JSON.stringify({ items, customer }))
      const order = await store.ensureOrder({ id: `eb_${randomUUID().replaceAll('-', '')}`, requestKey, tokenHash: hash(token), fingerprint, amountPaise, currency: 'INR', mode, items, customer })
      if ((order.mode || 'sandbox') !== mode || !sameHash(order.tokenHash, hash(token)) || order.fingerprint !== fingerprint) throw new PaymentError(409, 'This checkout request belongs to a different selection. Start a new checkout.')
      if (order.status === 'paid') return publicOrder(order)
      const withSession = await store.withPaymentSession(order.id, record => cashfree.createOrder(record))
      return publicOrder(withSession)
    },
    async status(id, token) {
      let order = await authorised(id, token)
      if (order.status !== 'paid' && order.paymentSessionId) order = await verifyPaid(order, await cashfree.getOrder(order.id))
      else if (order.status === 'paid') track(confirm(order))
      return publicOrder(order)
    },
    async webhook(raw, timestamp, signature) {
      if (!verifyWebhook(raw, timestamp, signature, settings.CASHFREE_CLIENT_SECRET)) throw new PaymentError(401, 'Invalid webhook signature.')
      let event
      try { event = JSON.parse(raw.toString('utf8')) } catch { throw new PaymentError(400, 'Invalid webhook payload.') }
      const id = event.data?.order?.order_id
      const payment = event.data?.payment
      if (event.type !== 'PAYMENT_SUCCESS_WEBHOOK' || payment?.payment_status !== 'SUCCESS' || typeof id !== 'string') return { received: true }
      const order = await store.getOrder(id)
      if (!order || (order.mode || 'sandbox') !== mode) return { received: true }
      if (!/^[A-Za-z0-9_-]{1,100}$/.test(String(payment.cf_payment_id || ''))) throw new PaymentError(400, 'Invalid payment identifier.')
      await verifyPaid(order, await cashfree.getOrder(id), String(payment.cf_payment_id))
      await store.recordWebhook(hash(raw), id)
      return { received: true }
    },
    // Resend download links to the email used at checkout. Always answers the same way, so it cannot be used to discover customers.
    async recover(address) {
      const to = String(address || '').trim().toLowerCase()
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to) || to.length > 254) throw new PaymentError(400, 'Enter a valid email address.')
      if (!emailsAllowed()) throw new PaymentError(503, 'Emailing downloads is not available right now. Please contact us.')
      const now = Date.now()
      for (const [key, value] of recoverLimits) if (value.until <= now) recoverLimits.delete(key)
      const entry = recoverLimits.get(to) || { count: 0, until: now + 3600000 }
      if (++entry.count > 3) throw new PaymentError(429, 'Too many requests for this address. Please try again in an hour.')
      recoverLimits.set(to, entry)
      const orders = await store.paidOrdersByEmail(to, mode)
      if (orders.length) {
        try {
          const withLinks = await Promise.all(orders.map(async order => ({ id: order.id, amountPaise: order.amountPaise, items: order.items, url: await accessLink(order) })))
          await email.send({ to, ...downloadsEmail({ name: orders[0].customer.name, orders: withLinks }) })
        } catch { console.error('Download email could not be sent.') }
      }
      return { ok: true, message: 'If we found paid orders for that email address, we have sent your download links. Check your inbox and spam folder.' }
    },
    idle: () => Promise.all([...pending]),
    async download(id, productId, token) {
      const order = await authorised(id, token)
      if (order.status !== 'paid') throw new PaymentError(403, 'Payment must be verified before downloading.')
      const item = order.items.find(product => product.id === productId)
      if (!item) throw new PaymentError(404, 'This template is not part of your order.')
      return downloadFile(item)
    },
    // Expiring private link: only issued for a verified-paid order the caller holds the token for.
    async downloadLink(id, productId, token) {
      const order = await authorised(id, token)
      if (order.status !== 'paid') throw new PaymentError(403, 'Payment must be verified before downloading.')
      const item = order.items.find(product => product.id === productId)
      if (!item) throw new PaymentError(404, 'This template is not part of your order.')
      if (!storage.configured) throw new PaymentError(503, 'Download storage is not configured yet.')
      const file = await downloadFile(item)
      const expiresIn = 300
      return { url: storage.downloadUrl(file.name, { expires: expiresIn }), expiresIn, name: file.name }
    },
  }
}
