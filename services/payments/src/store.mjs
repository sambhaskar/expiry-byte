import pg from 'pg'
import { adminStore } from './admin-store.mjs'
import { readFile } from 'node:fs/promises'

const mapOrder = row => row && ({ id: row.id, mode: row.mode, requestKey: row.request_key, tokenHash: row.token_hash, fingerprint: row.fingerprint, amountPaise: row.amount_paise, currency: row.currency, status: row.status, items: row.items, customer: row.customer, paymentSessionId: row.payment_session_id, paidAt: row.paid_at })

export function createStore(connectionString) {
  const url = new URL(connectionString)
  if (!['postgres:', 'postgresql:'].includes(url.protocol)) throw new Error('Invalid database configuration.')
  url.searchParams.delete('sslmode')
  url.searchParams.delete('channel_binding')
  const pool = new pg.Pool({ connectionString: url.href, ssl: { rejectUnauthorized: true }, enableChannelBinding: true, max: 5, connectionTimeoutMillis: 10000, query_timeout: 25000 })
  // Handle idle connection failures without logging connection strings or crashing the process.
  pool.on('error', () => console.error('Database connection interrupted. A new connection will be attempted.'))
  return {
    ...adminStore(pool),
    async migrate() { await pool.query(await readFile(new URL('./schema.sql', import.meta.url), 'utf8')); await pool.query(await readFile(new URL('./admin-schema.sql', import.meta.url), 'utf8')) },
    async health() { await pool.query('SELECT 1') },
    async ensureOrder(order) {
      await pool.query(`INSERT INTO payment_orders(id, request_key, token_hash, fingerprint, amount_paise, currency, items, customer, mode) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9) ON CONFLICT(request_key) DO NOTHING`, [order.id, order.requestKey, order.tokenHash, order.fingerprint, order.amountPaise, order.currency, JSON.stringify(order.items), JSON.stringify(order.customer), order.mode])
      return mapOrder((await pool.query('SELECT * FROM payment_orders WHERE request_key=$1', [order.requestKey])).rows[0])
    },
    async withPaymentSession(id, createSession) {
      const client = await pool.connect()
      try {
        await client.query('BEGIN')
        const order = mapOrder((await client.query('SELECT * FROM payment_orders WHERE id=$1 FOR UPDATE', [id])).rows[0])
        if (!order.paymentSessionId) {
          const provider = await createSession(order)
          if (provider.order_id !== order.id || provider.order_currency !== 'INR' || Math.round(Number(provider.order_amount) * 100) !== order.amountPaise || typeof provider.payment_session_id !== 'string' || !provider.payment_session_id) throw new Error('Invalid provider order response.')
          await client.query('UPDATE payment_orders SET payment_session_id=$2 WHERE id=$1', [id, provider.payment_session_id])
          order.paymentSessionId = provider.payment_session_id
        }
        await client.query('COMMIT')
        return order
      } catch (error) { await client.query('ROLLBACK').catch(() => {}); throw error }
      finally { client.release() }
    },
    async getOrder(id) { return mapOrder((await pool.query('SELECT * FROM payment_orders WHERE id=$1', [id])).rows[0]) },
    async markPaid(id, paymentId = null) {
      const client = await pool.connect()
      try {
        await client.query('BEGIN')
        const locked = (await client.query('SELECT id,mode FROM payment_orders WHERE id=$1 FOR UPDATE', [id])).rows[0]
        if (!locked) throw new Error('Order not found.')
        if (paymentId) paymentId = locked.mode + ':' + paymentId
        if (paymentId) {
          await client.query('INSERT INTO payment_receipts(payment_id, order_id) VALUES($1,$2) ON CONFLICT(payment_id) DO NOTHING', [paymentId, id])
          const receipt = (await client.query('SELECT order_id FROM payment_receipts WHERE payment_id=$1', [paymentId])).rows[0]
          if (receipt.order_id !== id) throw new Error('Payment does not match the order.')
        }
        await client.query("UPDATE payment_orders SET status='paid', paid_at=COALESCE(paid_at,NOW()) WHERE id=$1", [id])
        await client.query('COMMIT')
      } catch (error) { await client.query('ROLLBACK').catch(() => {}); throw error }
      finally { client.release() }
      return this.getOrder(id)
    },
    // Download-access emails.
    async claimConfirmation(id) { return (await pool.query("UPDATE payment_orders SET confirmation_sent_at=NOW() WHERE id=$1 AND status='paid' AND confirmation_sent_at IS NULL RETURNING id", [id])).rowCount === 1 },
    async releaseConfirmation(id) { await pool.query('UPDATE payment_orders SET confirmation_sent_at=NULL WHERE id=$1', [id]) },
    async addAccessToken(orderId, tokenHash, expiresAt) { await pool.query('DELETE FROM order_access_tokens WHERE expires_at < NOW()'); await pool.query('INSERT INTO order_access_tokens(token_hash,order_id,expires_at) VALUES($1,$2,$3) ON CONFLICT(token_hash) DO NOTHING', [tokenHash, orderId, expiresAt]) },
    async hasAccessToken(orderId, tokenHash) { return (await pool.query('SELECT 1 FROM order_access_tokens WHERE token_hash=$1 AND order_id=$2 AND expires_at>NOW()', [tokenHash, orderId])).rowCount === 1 },
    async paidOrdersByEmail(email, mode, limit = 5) { return (await pool.query("SELECT * FROM payment_orders WHERE status='paid' AND mode=$2 AND LOWER(customer->>'email')=$1 ORDER BY paid_at DESC NULLS LAST LIMIT $3", [email, mode, limit])).rows.map(mapOrder) },
    async recordWebhook(key, orderId) { await pool.query('INSERT INTO payment_webhook_events(event_key, order_id) VALUES($1,$2) ON CONFLICT(event_key) DO NOTHING', [key, orderId]) },
    close() { return pool.end() },
  }
}
