import { createServer } from 'node:http'
import { pathToFileURL } from 'node:url'
import { readFileSync, createReadStream } from 'node:fs'
import { pipeline } from 'node:stream/promises'
import { readSettings } from './config.mjs'
import { createStore } from './store.mjs'
import { createCashfree, PaymentError, paymentMode } from './cashfree.mjs'
import { createPayments } from './payments.mjs'
import { createAdmin } from './admin.mjs'
import { createAdminRouter } from './admin-router.mjs'

async function readBody(request, limit = 65536) {
  const chunks = []
  let size = 0
  for await (const chunk of request) {
    size += chunk.length
    if (size > limit) throw new PaymentError(413, 'The request is too large.')
    chunks.push(chunk)
  }
  return Buffer.concat(chunks)
}

export function createPaymentServer({ payments, admin, store, settings = {} } = {}) {
  const allowedOrigin = new URL(settings.FRONTEND_URL || 'https://experibyte.com').origin
  const adminRouter = createAdminRouter({ admin, store, allowedOrigin, readBody })
  const requests = new Map()
  const recoveries = new Map()
  const json = (response, status, body) => { response.writeHead(status); response.end(JSON.stringify(body)) }
  const token = request => /^Bearer ([A-Za-z0-9_-]{43,128})$/.exec(request.headers.authorization || '')?.[1]
  return createServer(async (request, response) => {
    response.setHeader('Content-Type', 'application/json; charset=utf-8')
    response.setHeader('Cache-Control', 'no-store')
    response.setHeader('X-Content-Type-Options', 'nosniff')
    const origin = request.headers.origin
    if (origin === allowedOrigin) {
      response.setHeader('Access-Control-Allow-Origin', origin)
      response.setHeader('Vary', 'Origin')
      response.setHeader('Access-Control-Expose-Headers', 'Content-Disposition')
    }
    try {
      const url = new URL(request.url || '/', 'http://localhost')
      if (['/', '/health', '/api/health'].includes(url.pathname) && ['GET', 'HEAD'].includes(request.method)) {
        response.writeHead(200)
        response.end(request.method === 'HEAD' ? undefined : JSON.stringify({ ok: true, service: 'experibyte-payments' }))
        return
      }
      if (request.method === 'OPTIONS') {
        if (origin !== allowedOrigin) throw new PaymentError(403, 'This website is not allowed.')
        response.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        response.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, Idempotency-Key')
        response.writeHead(204); response.end(); return
      }
      if (await adminRouter(request, response, url, json)) return
      if (!url.pathname.startsWith('/api/store/')) throw new PaymentError(404, 'Endpoint not found.')
      if (!payments) throw new PaymentError(503, 'Payments are not configured yet.')
      if (url.pathname === '/api/store/webhooks/cashfree' && request.method === 'POST') {
        json(response, 200, await payments.webhook(await readBody(request), request.headers['x-webhook-timestamp'], request.headers['x-webhook-signature']))
        return
      }
      if (origin && origin !== allowedOrigin) throw new PaymentError(403, 'This website is not allowed.')
      if (url.pathname === '/api/store/config' && request.method === 'GET') {
        json(response, 200, await payments.configuration())
        return
      }
      if (url.pathname === '/api/store/checkout' && request.method === 'POST') {
        if (origin !== allowedOrigin) throw new PaymentError(403, 'Start checkout from the website.')
        if (!(request.headers['content-type'] || '').startsWith('application/json')) throw new PaymentError(415, 'Send a JSON checkout request.')
        const key = request.socket.remoteAddress || 'unknown'
        const now = Date.now()
        for (const [ip, value] of requests) if (value.until <= now) requests.delete(ip)
        const count = requests.get(key) || { count: 0, until: now + 60000 }
        if (++count.count > 20) throw new PaymentError(429, 'Please wait a minute before starting another checkout.')
        requests.set(key, count)
        let body
        try { body = JSON.parse((await readBody(request)).toString('utf8')) } catch (error) { if (error instanceof PaymentError) throw error; throw new PaymentError(400, 'The checkout request is invalid.') }
        if (!body || typeof body !== 'object' || Array.isArray(body)) throw new PaymentError(400, 'The checkout request is invalid.')
        json(response, 200, await payments.checkout(body, request.headers['idempotency-key'], token(request)))
        return
      }
      const status = /^\/api\/store\/orders\/(eb_[a-f0-9]{32})$/.exec(url.pathname)
      if (status && request.method === 'GET') { json(response, 200, await payments.status(status[1], token(request))); return }
      if (url.pathname === '/api/store/recover' && request.method === 'POST') {
        if (origin !== allowedOrigin) throw new PaymentError(403, 'Use this form on the website.')
        if (!(request.headers['content-type'] || '').startsWith('application/json')) throw new PaymentError(415, 'Send a JSON request.')
        const key = request.socket.remoteAddress || 'unknown'
        const now = Date.now()
        for (const [ip, value] of recoveries) if (value.until <= now) recoveries.delete(ip)
        const count = recoveries.get(key) || { count: 0, until: now + 600000 }
        if (++count.count > 5) throw new PaymentError(429, 'Please wait a few minutes before trying again.')
        recoveries.set(key, count)
        let body
        try { body = JSON.parse((await readBody(request)).toString('utf8')) } catch (error) { if (error instanceof PaymentError) throw error; throw new PaymentError(400, 'The request is invalid.') }
        json(response, 200, await payments.recover(body?.email))
        return
      }
      const link = /^\/api\/store\/orders\/(eb_[a-f0-9]{32})\/downloads\/([a-z0-9-]+)\/link$/.exec(url.pathname)
      if (link && request.method === 'GET') {
        response.setHeader('Cache-Control', 'no-store')
        json(response, 200, await payments.downloadLink(link[1], link[2], token(request)))
        return
      }
      const download = /^\/api\/store\/orders\/(eb_[a-f0-9]{32})\/downloads\/([a-z0-9-]+)$/.exec(url.pathname)
      if (download && request.method === 'GET') {
        const file = await payments.download(download[1], download[2], token(request))
        if (file.remote) throw new PaymentError(400, 'Use the download link endpoint.')
        response.setHeader('Content-Type', 'application/zip')
        response.setHeader('Content-Disposition', `attachment; filename="${file.name}"`)
        await pipeline(createReadStream(file.file), response)
        return
      }
      throw new PaymentError(404, 'Endpoint not found.')
    } catch (error) {
      if (response.headersSent || response.destroyed) { response.destroy(); return }
      json(response, error instanceof PaymentError ? error.status : 503, { error: error instanceof PaymentError ? error.message : 'The payment service is temporarily unavailable. Please try again.' })
    }
  })
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const settings = readSettings()
    const mode = paymentMode(settings)
    const store = createStore(settings.DATABASE_URL)
    await store.migrate()
    const catalog = JSON.parse(readFileSync(new URL('../catalog.json', import.meta.url), 'utf8'))
    const payments = createPayments({ store, cashfree: createCashfree(settings), catalog, settings })
    const port = Number(settings.PORT || 10000)
    if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid PORT.')
    const admin = createAdmin({ store, settings, catalog })
    const server = createPaymentServer({ payments, admin, store, settings })
    server.requestTimeout = 30000
    server.headersTimeout = 10000
    server.listen(port, '0.0.0.0', () => console.log(`Experibyte ${mode} backend listening on port ${port}`))
    const shutdown = () => {
      server.close(async () => { await store.close(); process.exit(0) })
      setTimeout(() => process.exit(1), 10000).unref()
    }
    process.on('SIGTERM', shutdown)
    process.on('SIGINT', shutdown)
  } catch { console.error('Backend startup failed. Check private configuration and database connectivity.'); process.exit(1) }
}
