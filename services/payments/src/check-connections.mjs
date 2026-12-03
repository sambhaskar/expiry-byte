import pg from 'pg'
import { randomUUID } from 'node:crypto'
import { readSettings } from './config.mjs'

const settings = readSettings()
let failed = false
if (!settings.DATABASE_URL) {
  console.log('Neon database: DATABASE_URL is missing.')
  failed = true
} else {
  let pool
  try {
    const url = new URL(settings.DATABASE_URL)
    if (!['postgres:', 'postgresql:'].includes(url.protocol)) throw new Error('INVALID_DATABASE_URL')
    url.searchParams.delete('sslmode')
    url.searchParams.delete('channel_binding')
    pool = new pg.Pool({ connectionString: url.href, ssl: { rejectUnauthorized: true }, enableChannelBinding: true, max: 1, connectionTimeoutMillis: 15000, query_timeout: 10000 })
    const result = await pool.query('SELECT 1 AS connection_check')
    if (result.rows[0]?.connection_check !== 1) throw new Error('CHECK_FAILED')
    console.log('Neon database: connected successfully using verified TLS. Read-only check passed.')
  } catch (error) {
    const safeCode = /^[A-Z0-9_]{1,40}$/.test(error.code || '') ? error.code : 'CONNECTION_FAILED'
    console.log(`Neon database: connection failed (${safeCode}). No credentials printed.`)
    failed = true
  } finally { if (pool) await pool.end() }
}

if (settings.CASHFREE_ENV !== 'sandbox') {
  console.log('Cashfree: skipped because sandbox mode is not selected.')
  failed = true
} else if (!settings.CASHFREE_CLIENT_ID || !settings.CASHFREE_CLIENT_SECRET) {
  console.log('Cashfree sandbox: credentials are missing.')
  failed = true
} else {
  try {
    const orderId = `eb_connection_${randomUUID().replaceAll('-', '').slice(0, 20)}`
    const response = await fetch(`https://sandbox.cashfree.com/pg/orders/${orderId}`, { headers: { 'x-api-version': '2025-01-01', 'x-client-id': settings.CASHFREE_CLIENT_ID, 'x-client-secret': settings.CASHFREE_CLIENT_SECRET, Accept: 'application/json' }, signal: AbortSignal.timeout(20000) })
    const body = await response.json().catch(() => ({}))
    if (response.status === 404 && /order|not.?found/i.test(`${body.code || ''} ${body.message || ''}`)) {
      console.log('Cashfree sandbox: authentication accepted; expected missing-order response received. No order or payment created.')
    } else {
      const safeCode = /^[a-zA-Z0-9_]{1,70}$/.test(body.code || '') ? body.code : 'UNEXPECTED_RESPONSE'
      console.log(`Cashfree sandbox: check returned HTTP ${response.status} (${safeCode}). No credentials printed.`)
      failed = true
    }
  } catch { console.log('Cashfree sandbox: network check failed. No credentials printed.'); failed = true }
}
process.exitCode = failed ? 1 : 0
