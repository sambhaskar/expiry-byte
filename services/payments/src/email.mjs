// Transactional email through Brevo's HTTP API (free tier: 300 emails/day). No SDK, no secrets in messages.
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
const rupees = paise => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(paise / 100)

export function createEmail(settings, fetchImpl = fetch) {
  const enabled = Boolean(settings.BREVO_API_KEY && settings.EMAIL_FROM)
  return {
    enabled,
    async send({ to, subject, html, text }) {
      if (!enabled) throw new Error('Email is not configured.')
      const response = await fetchImpl('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: { 'api-key': settings.BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({ sender: { name: settings.EMAIL_FROM_NAME || 'Experibyte', email: settings.EMAIL_FROM }, replyTo: { email: settings.EMAIL_REPLY_TO || settings.EMAIL_FROM }, to: [{ email: to }], subject, htmlContent: html, textContent: text }),
        signal: AbortSignal.timeout(10000),
      })
      if (!response.ok) throw new Error(`Email provider rejected the message (${response.status}).`)
    },
  }
}

function layout(title, body) {
  return `<!doctype html><html><body style="margin:0;background:#f4f5fb;font-family:Arial,Helvetica,sans-serif;color:#10131f"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px"><table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:12px;padding:32px"><tr><td><p style="margin:0 0 20px;font-size:20px;font-weight:700">experibyte</p><h1 style="margin:0 0 16px;font-size:22px;line-height:1.3">${escapeHtml(title)}</h1>${body}<p style="margin:28px 0 0;font-size:12px;color:#5b6078">Questions? Just reply to this email.</p></td></tr></table></td></tr></table></body></html>`
}
const button = (url, label) => `<p style="margin:20px 0"><a href="${escapeHtml(url)}" style="display:inline-block;background:#2f4bff;color:#ffffff;text-decoration:none;font-weight:700;padding:13px 22px;border-radius:8px">${escapeHtml(label)}</a></p>`

// orders: [{ id, amountPaise, items: [{ name, version }], url }]
export function downloadsEmail({ name, orders, confirmation }) {
  const title = confirmation ? 'Thank you — your templates are ready' : 'Your template downloads'
  const body = orders.map(order => `<div style="border:1px solid #e3e6f2;border-radius:10px;padding:16px;margin:0 0 14px"><p style="margin:0 0 6px;font-size:12px;color:#5b6078">Order ${escapeHtml(order.id)} · ${escapeHtml(rupees(order.amountPaise))}</p><ul style="margin:0;padding-left:18px;font-size:14px;line-height:1.7">${order.items.map(item => `<li>${escapeHtml(item.name)} (v${escapeHtml(item.version)})</li>`).join('')}</ul>${button(order.url, 'Download your files')}</div>`).join('')
  const html = layout(title, `<p style="margin:0 0 16px;font-size:14px;line-height:1.7">Hi ${escapeHtml(name || 'there')},</p><p style="margin:0 0 16px;font-size:14px;line-height:1.7">${confirmation ? 'Your payment was verified.' : 'Here are the download links you asked for.'} Extract each ZIP, then run <code>npm install</code> and <code>npm run dev</code>.</p>${body}<p style="margin:0;font-size:12px;line-height:1.7;color:#5b6078">These links are private to you and stay valid for 30 days. Each one opens a page where you can download again at any time. Please don't share them.</p>`)
  const text = [`Hi ${name || 'there'},`, '', confirmation ? 'Your payment was verified.' : 'Here are the download links you asked for.', 'Extract each ZIP, then run: npm install && npm run dev', '', ...orders.flatMap(order => [`Order ${order.id} (${rupees(order.amountPaise)})`, ...order.items.map(item => ` - ${item.name} (v${item.version})`), `Download: ${order.url}`, '']), 'These links are private to you and valid for 30 days. Please do not share them.'].join('\n')
  return { subject: confirmation ? 'Your Experibyte templates are ready' : 'Your Experibyte template downloads', html, text }
}
