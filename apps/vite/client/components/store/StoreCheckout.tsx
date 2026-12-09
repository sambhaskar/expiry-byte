import { useCallback, useEffect, useRef, useState, type FormEvent } from "react"
import { Link } from "react-router-dom"
import { ArrowUpRight, Check, Download, Loader2, LockKeyhole, ShieldCheck } from "lucide-react"
import { inr } from "../../lib/template-store"
import { backendUrl } from "../../lib/backend"
import { startDownload } from "../../lib/orderDownload"

type Mode = "sandbox" | "production"
type Item = { id: string; name: string; version: string; pricePaise: number }
type Order = { orderId: string; status: "pending" | "paid"; mode: Mode; amountPaise: number; paymentSessionId?: string; items: Item[] }
type Saved = { key: string; token: string; fingerprint: string; orderId?: string }
type Phase = "loading" | "unreachable" | "closed" | "ready"
type CashfreeResult = { error?: { message?: string }; paymentDetails?: unknown }
type Cashfree = { checkout: (options: { paymentSessionId: string; redirectTarget: "_modal" }) => Promise<CashfreeResult | undefined> }
declare global { interface Window { Cashfree?: (options: { mode: Mode }) => Cashfree } }

const wait = (ms: number) => new Promise(resolve => window.setTimeout(resolve, ms))
let sdkPromise: Promise<void> | undefined
function loadSdk() {
  if (window.Cashfree) return Promise.resolve()
  if (!sdkPromise) sdkPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script")
    script.src = "https://sdk.cashfree.com/js/v3/cashfree.js"
    script.async = true
    const timeout = window.setTimeout(() => { script.remove(); reject(new Error("The payment window took too long to load. Please try again.")) }, 20000)
    script.onload = () => { window.clearTimeout(timeout); if (window.Cashfree) resolve(); else reject(new Error("The payment window could not be loaded.")) }
    script.onerror = () => { window.clearTimeout(timeout); script.remove(); reject(new Error("The payment window could not load. Check your connection and try again.")) }
    document.head.appendChild(script)
  }).catch(error => { sdkPromise = undefined; throw error })
  return sdkPromise
}
async function readJson(response: Response) { try { return await response.json() } catch { return {} } }

export function StoreCheckout({ productIds, onComplete }: { productIds: string[]; onComplete: (ids: string[]) => void }) {
  const context = useRef<Saved | null>(null)
  const busy = useRef(false)
  const active = useRef(true)
  const downloaded = useRef(new Set<string>())
  const [phase, setPhase] = useState<Phase>("loading")
  const [mode, setMode] = useState<Mode>("sandbox")
  const [emails, setEmails] = useState(false)
  const [sending, setSending] = useState(false)
  const [order, setOrder] = useState<Order | null>(null)
  const [message, setMessage] = useState("")
  const [failure, setFailure] = useState("")
  const [downloadingId, setDownloadingId] = useState<string | null>(null)
  const storageKey = `experibyte-checkout-${mode}-v1`
  const headers = (value: Saved) => ({ Authorization: `Bearer ${value.token}` })

  function save(value: Saved) {
    context.current = value
    try { localStorage.setItem(storageKey, JSON.stringify(value)) } catch { /* Order access stays in memory if storage is blocked. */ }
  }

  const refresh = useCallback(async (value: Saved | null = context.current, expected: Mode = mode) => {
    if (!value?.orderId) return null
    const response = await fetch(`${backendUrl}/api/store/orders/${value.orderId}`, { headers: { Authorization: `Bearer ${value.token}` }, signal: AbortSignal.timeout(20000) })
    const result = await readJson(response)
    if (!response.ok) throw Object.assign(new Error(result.error || "The order status could not be checked."), { status: response.status })
    if (result.mode !== expected) throw new Error("This order belongs to a different checkout environment.")
    if (!Array.isArray(result.items) || JSON.stringify(result.items.map((item: Item) => item.id).sort()) !== JSON.stringify([...productIds].sort())) throw new Error("This order belongs to a different cart. Restore its original selection to reopen it.")
    if (!active.current) return null
    setOrder(result)
    return result as Order
  }, [mode, productIds])

  // 1. Ask the backend whether checkout is open, and in which mode. The server decides; the page never assumes.
  const loadConfig = useCallback(async () => {
    setPhase("loading")
    try {
      const response = await fetch(`${backendUrl}/api/store/config`, { signal: AbortSignal.timeout(12000) })
      const config = await readJson(response)
      if (!response.ok || (config.mode !== "sandbox" && config.mode !== "production")) throw new Error("Unavailable")
      if (!active.current) return
      setMode(config.mode); setEmails(config.emails === true)
      if (!config.enabled) { setPhase("closed"); return }
      // 2. Restore an earlier order for this same cart (a customer who paid and closed the tab can still download).
      try {
        const saved: unknown = JSON.parse(localStorage.getItem(`experibyte-checkout-${config.mode}-v1`) || "null")
        if (saved && typeof saved === "object" && "token" in saved && "key" in saved && "fingerprint" in saved && "orderId" in saved && typeof saved.orderId === "string") {
          const value = saved as Saved
          context.current = value
          await refresh(value, config.mode).catch(() => { context.current = null })
        }
      } catch { /* No earlier order. */ }
      if (active.current) setPhase("ready")
    } catch { if (active.current) setPhase("unreachable") }
  }, [refresh])
  useEffect(() => { active.current = true; void loadConfig(); return () => { active.current = false } }, [loadConfig])

  // After the payment window closes the bank may need a moment to confirm, so check a few times.
  async function confirmPayment() {
    for (let attempt = 0; attempt < 10 && active.current; attempt++) {
      setMessage("Confirming your payment with Cashfree…")
      try { const result = await refresh(); if (result?.status === "paid") { setMessage(""); setFailure(""); return true } } catch { /* Keep trying; the network may be slow. */ }
      await wait(4000)
    }
    return false
  }

  async function openPayment(value: Order) {
    if (!value.paymentSessionId) throw new Error("The payment session is unavailable. Please start again.")
    await loadSdk()
    if (!window.Cashfree) throw new Error("The payment window could not be loaded.")
    setFailure(""); setMessage(mode === "sandbox" ? "Complete the test payment in the window. No real money is charged." : "Complete your payment in the secure Cashfree window.")
    const result = await window.Cashfree({ mode }).checkout({ paymentSessionId: value.paymentSessionId, redirectTarget: "_modal" })
    const paid = await confirmPayment()
    if (paid) return
    setMessage("")
    setFailure(result?.error?.message ? `The payment did not complete: ${result.error.message}` : "We have not received your payment yet. If you were charged, it will appear here within a few minutes; you can check again below.")
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy.current || !event.currentTarget.reportValidity()) return
    busy.current = true; setSending(true); setFailure(""); setMessage("Creating your order…")
    const data = new FormData(event.currentTarget)
    const body = { productIds: [...productIds].sort(), name: String(data.get("name")).trim(), email: String(data.get("email")).trim().toLowerCase(), phone: String(data.get("phone")).trim() }
    try {
      const fingerprint = JSON.stringify(body)
      let value = context.current
      if (!value || value.fingerprint !== fingerprint) {
        const bytes = crypto.getRandomValues(new Uint8Array(32))
        value = { key: crypto.randomUUID(), token: btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", ""), fingerprint }
        save(value)
      }
      const response = await fetch(`${backendUrl}/api/store/checkout`, { method: "POST", headers: { "Content-Type": "application/json", "Idempotency-Key": value.key, ...headers(value) }, body: JSON.stringify(body), signal: AbortSignal.timeout(25000) })
      const result: Order & { error?: string } = await readJson(response)
      if (!response.ok) throw new Error(result.error || "Your order could not be created. Please try again.")
      if (result.mode !== mode) throw new Error("Unexpected checkout environment.")
      save({ ...value, orderId: result.orderId })
      setOrder(result)
      if (result.status !== "paid") await openPayment(result)
    } catch (error) { setMessage(""); setFailure(error instanceof Error ? error.message : "Checkout could not be opened. Please try again.") }
    finally { busy.current = false; setSending(false) }
  }

  async function checkAgain() {
    if (busy.current) return
    busy.current = true; setSending(true); setFailure(""); setMessage("Checking your payment…")
    try {
      const result = await refresh()
      if (result?.status !== "paid") { setMessage(""); setFailure("Still waiting for payment confirmation. If you completed payment, please wait a minute and check again.") } else setMessage("")
    } catch (error) { setMessage(""); setFailure(error instanceof Error ? error.message : "The order status could not be checked.") }
    finally { busy.current = false; setSending(false) }
  }

  async function retryPayment() {
    if (busy.current || !order) return
    busy.current = true; setSending(true)
    try { await openPayment(order) } catch (error) { setMessage(""); setFailure(error instanceof Error ? error.message : "The payment window could not be opened.") }
    finally { busy.current = false; setSending(false) }
  }

  async function download(item: Item) {
    const value = context.current
    if (!value?.orderId || busy.current) return
    busy.current = true; setSending(true); setDownloadingId(item.id); setFailure(""); setMessage("Preparing your secure download…")
    try {
      await startDownload(value.orderId, value.token, item)
      downloaded.current.add(item.id)
      setMessage("Your download has started. If it does not, press the button again for a fresh link.")
    } catch (error) { setMessage(""); setFailure(error instanceof Error ? error.message : "The download could not be prepared. Please try again.") }
    finally { busy.current = false; setSending(false); setDownloadingId(null) }
  }

  const sandbox = mode === "sandbox"
  if (phase === "loading") return <section className="sandbox-checkout" aria-label="Checkout"><p className="sandbox-status" role="status"><Loader2 size={14} className="animate-spin inline" aria-hidden="true" /> Checking checkout availability…</p></section>
  if (phase === "unreachable") return <section className="sandbox-checkout" aria-label="Checkout"><p className="checkout-alert" role="alert">Checkout is temporarily unavailable. Your cart is saved.</p><div className="sandbox-order"><button type="button" onClick={() => { void loadConfig() }}>Try again</button></div></section>
  if (phase === "closed") return <section className="sandbox-checkout" aria-label="Checkout"><button type="button" disabled>Checkout opens soon</button><p className="sandbox-explainer">You can preview templates and save your selection now. Purchases and paid downloads will open when checkout is available.</p></section>

  return <section className="sandbox-checkout" aria-label="Checkout">
    <p className="sandbox-badge">{sandbox ? <ShieldCheck size={16} aria-hidden="true" /> : <LockKeyhole size={16} aria-hidden="true" />}{sandbox ? "Sandbox test · no real money" : "Secure payment · Cashfree"}</p>
    {order?.status === "paid" ? <div className="sandbox-success" aria-labelledby="payment-success-heading">
      <div className="sandbox-success-header" role="status" aria-live="polite">
        <span className="sandbox-success-icon"><Check size={20} strokeWidth={3} aria-hidden="true" /></span>
        <div><p>Payment verified</p><h3 id="payment-success-heading">Your files are ready.</h3></div>
      </div>
      <p className="sandbox-success-intro">Download your templates below. Extract each ZIP, then run <code>npm install</code> and <code>npm run dev</code>. Each link is private and expires in a few minutes, so you can press the button again at any time.</p>
      <div className="sandbox-success-total"><span>{sandbox ? "Sandbox payment total" : "Amount paid"}</span><strong>{inr(order.amountPaise / 100)}</strong></div>
      <ul className="sandbox-download-list" aria-label="Your template downloads">
        {order.items.map(item => <li key={item.id}>
          <div><strong>{item.name}</strong><span>Source files · ZIP · Version {item.version}</span></div>
          <button type="button" disabled={sending} aria-label={`Download ${item.name} ZIP`} aria-busy={downloadingId === item.id} onClick={() => { void download(item) }}><Download size={17} aria-hidden="true" />{downloadingId === item.id ? "Preparing ZIP…" : "Download ZIP"}</button>
        </li>)}
      </ul>
      <p className="sandbox-download-help">Your order is saved in this browser. {emails ? "We have also emailed you a private link to this page. " : ""}Lost it? <Link to="/orders">Get your downloads again</Link>, or <Link to="/contact">contact us</Link>.</p>
      <button type="button" className="sandbox-finish" disabled={sending} onClick={() => onComplete(order.items.map(item => item.id))}>Done — clear cart and return to templates</button>
      <p className="sandbox-status" role="status" aria-live="polite">{message}</p>
      {failure && <p className="checkout-alert" role="alert">{failure}</p>}
    </div> : <>
      <p className="sandbox-explainer">{sandbox ? "Test the checkout with Cashfree sandbox payment details. No real money is charged." : "Pay securely with UPI, cards or net banking. Your download unlocks as soon as the payment is verified."}</p>
      <form onSubmit={submit}>
        <fieldset disabled={sending}>
          <legend className="sr-only">Customer details</legend>
          <label htmlFor="checkout-name">Full name<input id="checkout-name" name="name" required maxLength={100} autoComplete="name" /></label>
          <label htmlFor="checkout-email">Email address<input id="checkout-email" name="email" type="email" required maxLength={254} autoComplete="email" /></label>
          <label htmlFor="checkout-phone">Mobile number<input id="checkout-phone" name="phone" type="tel" inputMode="numeric" required pattern="[6-9][0-9]{9}" maxLength={10} title="Use a 10-digit Indian mobile number" autoComplete="tel" /></label>
          {!sandbox && <label className="checkout-consent" htmlFor="checkout-terms"><input id="checkout-terms" name="terms" type="checkbox" required />I agree to the <Link to="/terms">Terms</Link> and <Link to="/privacy-policy">Privacy Policy</Link>, and understand that templates are digital downloads.</label>}
          <button type="submit">{sending ? <><Loader2 size={16} className="animate-spin" aria-hidden="true" />Please wait…</> : <>{order ? "Continue to payment" : sandbox ? "Test Cashfree checkout" : "Pay securely"}<ArrowUpRight size={16} aria-hidden="true" /></>}</button>
        </fieldset>
      </form>
      {order && !sending && <div className="sandbox-order"><p>Order total: <strong>{inr(order.amountPaise / 100)}</strong></p><p>Status: <strong>Awaiting payment</strong></p><button type="button" onClick={() => { void retryPayment() }}>Reopen payment window</button><button type="button" onClick={() => { void checkAgain() }}>I have paid — check status</button></div>}
      <p className="sandbox-status" role="status" aria-live="polite">{message}</p>
      {failure && <p className="checkout-alert" role="alert">{failure}</p>}
    </>}
  </section>
}
