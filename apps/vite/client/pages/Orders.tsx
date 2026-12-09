import { useCallback, useEffect, useRef, useState, type FormEvent } from "react"
import { Link } from "react-router-dom"
import { ArrowLeft, Check, Download, Loader2, Mail } from "lucide-react"
import { inr } from "../lib/template-store"
import { usePageMeta } from "../lib/meta"
import { backendUrl } from "../lib/backend"
import { startDownload } from "../lib/orderDownload"
import "../components/store/store.css"

type Item = { id: string; name: string; version: string; pricePaise: number }
type Access = { orderId: string; token: string }
type PaidOrder = Access & { amountPaise: number; items: Item[] }
const savedKey = "experibyte-saved-orders-v1"

function readSaved(): Access[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(savedKey) || "[]")
    if (!Array.isArray(data)) return []
    return data.filter((entry): entry is Access => !!entry && typeof entry.orderId === "string" && typeof entry.token === "string" && /^eb_[a-f0-9]{32}$/.test(entry.orderId) && /^[A-Za-z0-9_-]{43,128}$/.test(entry.token)).slice(0, 20)
  } catch { return [] }
}
function writeSaved(list: Access[]) { try { localStorage.setItem(savedKey, JSON.stringify(list.slice(0, 20))) } catch { /* Access then lasts for this visit only. */ } }

export default function Orders() {
  usePageMeta("Your downloads | Experibyte", "Open your purchased website templates, or have your download links emailed to you again.")
  const [orders, setOrders] = useState<PaidOrder[]>([])
  const [loading, setLoading] = useState(true)
  const [notice, setNotice] = useState("")
  const [error, setError] = useState("")
  const [working, setWorking] = useState<string | null>(null)
  const [sending, setSending] = useState(false)
  const [emailNotice, setEmailNotice] = useState("")
  const [emailError, setEmailError] = useState("")
  const busy = useRef(false)

  useEffect(() => {
    const meta = document.createElement("meta"); meta.name = "robots"; meta.content = "noindex, nofollow"; document.head.append(meta)
    return () => meta.remove()
  }, [])

  const load = useCallback(async () => {
    setLoading(true); setError("")
    const candidates = readSaved()
    // An emailed link carries the order and its private token after the "#", so neither reaches server logs. Save it, then clear the address bar.
    const params = new URLSearchParams(window.location.hash.replace(/^#/, ""))
    const orderId = params.get("order") || "", token = params.get("token") || ""
    if (/^eb_[a-f0-9]{32}$/.test(orderId) && /^[A-Za-z0-9_-]{43,128}$/.test(token)) {
      if (!candidates.some(entry => entry.orderId === orderId)) candidates.unshift({ orderId, token })
      else candidates.splice(0, candidates.length, { orderId, token }, ...candidates.filter(entry => entry.orderId !== orderId))
      window.history.replaceState(null, "", window.location.pathname)
    }
    const found: PaidOrder[] = []
    const keep: Access[] = []
    let unreachable = false
    await Promise.all(candidates.map(async (entry, index) => {
      try {
        const response = await fetch(`${backendUrl}/api/store/orders/${entry.orderId}`, { headers: { Authorization: `Bearer ${entry.token}` }, signal: AbortSignal.timeout(20000) })
        if (response.status === 404 || response.status === 401) return // Expired or invalid: drop it.
        if (!response.ok) { keep[index] = entry; unreachable = true; return }
        const result = await response.json()
        keep[index] = entry
        if (result.status === "paid" && Array.isArray(result.items)) found[index] = { ...entry, amountPaise: result.amountPaise, items: result.items }
      } catch { keep[index] = entry; unreachable = true }
    }))
    writeSaved(keep.filter(Boolean))
    setOrders(found.filter(Boolean))
    if (unreachable) setError("We could not reach the store just now. Please try again in a moment.")
    setLoading(false)
  }, [])
  useEffect(() => { void load() }, [load])

  async function download(order: PaidOrder, item: Item) {
    if (busy.current) return
    busy.current = true; setWorking(order.orderId + item.id); setError(""); setNotice("Preparing your secure download…")
    try { await startDownload(order.orderId, order.token, item); setNotice("Your download has started. If it does not, press the button again for a fresh link.") }
    catch (caught) { setNotice(""); setError(caught instanceof Error ? caught.message : "The download could not be prepared. Please try again.") }
    finally { busy.current = false; setWorking(null) }
  }

  async function sendLinks(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending || !event.currentTarget.reportValidity()) return
    const email = String(new FormData(event.currentTarget).get("email")).trim()
    setSending(true); setEmailNotice(""); setEmailError("")
    try {
      const response = await fetch(`${backendUrl}/api/store/recover`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }), signal: AbortSignal.timeout(20000) })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(result.error || "We could not send the email. Please try again.")
      setEmailNotice(result.message || "If we found paid orders for that email address, we have sent your download links.")
    } catch (caught) { setEmailError(caught instanceof Error ? caught.message : "We could not send the email. Please try again.") }
    finally { setSending(false) }
  }

  return <main className="template-store store-container store-cart-page">
    <Link to="/templates" className="store-back"><ArrowLeft size={18} /> Back to templates</Link>
    <h1>Your downloads<span>.</span></h1>
    <p className="cart-intro">Open the link from your confirmation email on this page to download your templates again. Lost it? Enter the email you used at checkout and we will send fresh links.</p>
    <div className="store-cart-grid">
      <section aria-label="Purchased templates">
        {loading && <p className="sandbox-status" role="status"><Loader2 size={14} className="animate-spin inline" aria-hidden="true" /> Looking for your orders…</p>}
        {!loading && !orders.length && <div className="store-empty"><h2>No orders saved in this browser.</h2><p>Use the email form to get your download links, or open the link from your confirmation email.</p></div>}
        {orders.map(order => <div className="sandbox-success" key={order.orderId} aria-label={`Order ${order.orderId}`}>
          <div className="sandbox-success-header"><span className="sandbox-success-icon"><Check size={20} strokeWidth={3} aria-hidden="true" /></span><div><p>Payment verified · {order.orderId}</p><h3>Your files are ready.</h3></div></div>
          <div className="sandbox-success-total"><span>Amount paid</span><strong>{inr(order.amountPaise / 100)}</strong></div>
          <ul className="sandbox-download-list" aria-label="Your template downloads">
            {order.items.map(item => <li key={item.id}>
              <div><strong>{item.name}</strong><span>Source files · ZIP · Version {item.version}</span></div>
              <button type="button" disabled={working !== null} aria-label={`Download ${item.name} ZIP`} aria-busy={working === order.orderId + item.id} onClick={() => { void download(order, item) }}><Download size={17} aria-hidden="true" />{working === order.orderId + item.id ? "Preparing ZIP…" : "Download ZIP"}</button>
            </li>)}
          </ul>
          <p className="sandbox-download-help">Extract the ZIP, then run <code>npm install</code> and <code>npm run dev</code>.</p>
        </div>)}
        {notice && <p className="sandbox-status" role="status" aria-live="polite">{notice}</p>}
        {error && <p className="checkout-alert" role="alert">{error}</p>}
      </section>
      <aside className="cart-summary">
        <h2>Email me my links</h2>
        <section className="sandbox-checkout" aria-label="Resend download links">
          <p className="sandbox-badge"><Mail size={16} aria-hidden="true" /> Sent to the email used at checkout</p>
          <form onSubmit={sendLinks}>
            <fieldset disabled={sending}>
              <legend className="sr-only">Email address</legend>
              <label htmlFor="recover-email">Email address<input id="recover-email" name="email" type="email" required maxLength={254} autoComplete="email" /></label>
              <button type="submit">{sending ? <><Loader2 size={16} className="animate-spin" aria-hidden="true" />Sending…</> : "Email my download links"}</button>
            </fieldset>
          </form>
          {emailNotice && <p className="sandbox-status" role="status" aria-live="polite">{emailNotice}</p>}
          {emailError && <p className="checkout-alert" role="alert">{emailError}</p>}
        </section>
        <Link to="/contact">Need help? Contact us</Link>
      </aside>
    </div>
  </main>
}
