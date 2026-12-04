export function adminStore(pool) {
  const limit = 25
  const paged = async (sql, countSql, values, page) => {
    const [rows, count] = await Promise.all([pool.query(sql + ` LIMIT $${values.length + 1} OFFSET $${values.length + 2}`, [...values, limit, (page - 1) * limit]), pool.query(countSql, values)])
    return { rows: rows.rows, total: Number(count.rows[0].total), page, pageSize: limit }
  }
  return {
    async createAdminSession(hash, expires) {
      await pool.query('DELETE FROM admin_sessions WHERE expires_at < NOW()')
      await pool.query('INSERT INTO admin_sessions(token_hash,expires_at) VALUES($1,$2)', [hash, expires])
    },
    async adminSession(hash) { return (await pool.query('SELECT expires_at FROM admin_sessions WHERE token_hash=$1 AND expires_at>NOW()', [hash])).rows[0] },
    async deleteAdminSession(hash) { await pool.query('DELETE FROM admin_sessions WHERE token_hash=$1', [hash]) },
    async saveSubmission(kind, requestId, data) {
      await pool.query('INSERT INTO site_submissions(kind,request_id,name,email,details) VALUES($1,$2,$3,$4,$5) ON CONFLICT(request_id) DO NOTHING', [kind, requestId, data.name, data.email, JSON.stringify(data)])
    },
    async updateSubmission(id, status) { return (await pool.query('UPDATE site_submissions SET status=$2,updated_at=NOW() WHERE id=$1 RETURNING id', [id, status])).rows[0] },
    async adminData(resource, { page, search, status, catalog, environment = 'all', defaultMode = 'sandbox' }) {
      const scoped = async result => ({ ...(await result), environment })
      if (resource === 'overview') {
        const [orders, submissions, recent, modes] = await Promise.all([
          pool.query("SELECT COUNT(*)::int AS orders, COUNT(*) FILTER(WHERE status='paid')::int AS paid, COALESCE(SUM(amount_paise) FILTER(WHERE status='paid'),0)::bigint AS revenue, COUNT(DISTINCT LOWER(customer->>'email'))::int AS customers FROM payment_orders WHERE ($1='all' OR mode=$1)", [environment]),
          pool.query("SELECT kind, COUNT(*)::int AS total, COUNT(*) FILTER(WHERE status='new')::int AS unread FROM site_submissions GROUP BY kind"),
          pool.query("SELECT id,customer->>'name' AS name,amount_paise,status,mode,created_at FROM payment_orders WHERE ($1='all' OR mode=$1) ORDER BY created_at DESC LIMIT 6", [environment]),
          pool.query("SELECT mode, COUNT(*)::int AS orders, COUNT(*) FILTER(WHERE status='paid')::int AS paid, COALESCE(SUM(amount_paise) FILTER(WHERE status='paid'),0)::bigint AS revenue FROM payment_orders GROUP BY mode"),
        ])
        return { ...orders.rows[0], revenue: Number(orders.rows[0].revenue), inbox: submissions.rows, recent: recent.rows, templateCount: catalog.length, environment, defaultMode, byMode: Object.fromEntries(['sandbox', 'production'].map(mode => { const row = modes.rows.find(value => value.mode === mode); return [mode, { orders: row?.orders || 0, paid: row?.paid || 0, revenue: Number(row?.revenue || 0) }] })) }
      }
      if (resource === 'orders') {
        const condition = " WHERE ($1='' OR id ILIKE $2 OR customer->>'email' ILIKE $2 OR customer->>'name' ILIKE $2 OR customer->>'phone' ILIKE $2) AND ($3='' OR status=$3) AND ($4='all' OR mode=$4)"
        return scoped(paged('SELECT id,amount_paise,currency,status,mode,items,customer,created_at,paid_at FROM payment_orders' + condition + ' ORDER BY created_at DESC,id', 'SELECT COUNT(*) AS total FROM payment_orders' + condition, [search, '%' + search + '%', status, environment], page))
      }
      if (resource === 'customers') {
        const base = " FROM payment_orders WHERE ($1='' OR customer->>'email' ILIKE $2 OR customer->>'name' ILIKE $2 OR customer->>'phone' ILIKE $2) AND ($3='all' OR mode=$3)"
        const select = "SELECT LOWER(customer->>'email') AS email,(ARRAY_AGG(customer->>'name' ORDER BY created_at DESC))[1] AS name,(ARRAY_AGG(customer->>'phone' ORDER BY created_at DESC))[1] AS phone,COUNT(*)::int AS orders,COUNT(*) FILTER(WHERE status='paid')::int AS paid,COALESCE(SUM(amount_paise) FILTER(WHERE status='paid'),0)::bigint AS amount_paise,MAX(created_at) AS last_order"
        return scoped(paged(select + base + " GROUP BY LOWER(customer->>'email') ORDER BY MAX(created_at) DESC", "SELECT COUNT(DISTINCT LOWER(customer->>'email')) AS total" + base, [search, '%' + search + '%', environment], page))
      }
      if (resource === 'templates') {
        const sales = (await pool.query("SELECT item->>'id' AS id,COUNT(*)::int AS orders,COUNT(*) FILTER(WHERE status='paid')::int AS paid,COALESCE(SUM((item->>'pricePaise')::bigint) FILTER(WHERE status='paid'),0)::bigint AS revenue FROM payment_orders CROSS JOIN LATERAL jsonb_array_elements(items) item WHERE ($1='all' OR mode=$1) GROUP BY item->>'id'", [environment])).rows
        const rows = catalog.filter(item => !search || (item.name + item.category + item.id).toLowerCase().includes(search.toLowerCase())).map(item => ({ ...item, ...(sales.find(row => row.id === item.id) || { orders: 0, paid: 0, revenue: 0 }) }))
        return { rows: rows.slice((page-1)*limit,page*limit), total: rows.length, page, pageSize: limit, environment }
      }
      const condition = " WHERE kind=$1 AND ($2='' OR name ILIKE $3 OR email ILIKE $3 OR details::text ILIKE $3) AND ($4='' OR status=$4)"
      return paged('SELECT id,kind,name,email,details,status,created_at,updated_at FROM site_submissions' + condition + ' ORDER BY created_at DESC,id', 'SELECT COUNT(*) AS total FROM site_submissions' + condition, [resource, search, '%' + search + '%', status], page)
    },
  }
}
