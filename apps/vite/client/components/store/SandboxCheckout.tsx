import { useEffect, useRef, useState, type FormEvent } from "react"
import { ArrowUpRight, Check, Download, ShieldCheck } from "lucide-react"
import { inr } from "../../lib/template-store"

type Order = { orderId: string; status: "pending" | "paid"; mode: "sandbox"; amountPaise: number; paymentSessionId?: string; items: { id: string; name: string; version: string; pricePaise: number }[] }
type CheckoutContext = { key: string; token: string; fingerprint: string; orderId?: string }
type CashfreeInstance = { checkout: (options: { paymentSessionId: string; redirectTarget: "_modal" }) => Promise<{ error?: unknown }> }
declare global { interface Window { Cashfree?: (options: { mode: "sandbox" }) => CashfreeInstance } }
const api = "http://localhost:10000"
const storageKey = "experibyte-sandbox-checkout-v1"
let sdkPromise: Promise<void> | undefined

function loadSdk() {
  if (window.Cashfree) return Promise.resolve()
  if (!sdkPromise) sdkPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script")
    script.src = "https://sdk.cashfree.com/js/v3/cashfree.js"
    script.async = true
    const timeout = window.setTimeout(() => { script.remove(); reject(new Error("Cashfree took too long to load. Please try again.")) }, 20000)
    script.onload = () => { window.clearTimeout(timeout); if (window.Cashfree) resolve(); else reject(new Error("Cashfree could not be loaded.")) }
    script.onerror = () => { window.clearTimeout(timeout); script.remove(); reject(new Error("Cashfree could not load. Check your connection and try again.")) }
    document.head.appendChild(script)
  }).catch(error => { sdkPromise = undefined; throw error })
  return sdkPromise
}

export function SandboxCheckout({ productIds, onComplete }: { productIds: string[]; onComplete: (ids: string[]) => void }) {
  const context = useRef<CheckoutContext | null>(null)
  const busy = useRef(false)
  const active = useRef(true)
  const downloaded = useRef(new Set<string>())
  const [savedOrder, setSavedOrder] = useState<CheckoutContext | null>(null)
  const [sending, setSending] = useState(false)
  const [order, setOrder] = useState<Order | null>(null)
  const [message, setMessage] = useState("")
  const [downloadingId, setDownloadingId] = useState<string | null>(null)

  function save(value: CheckoutContext) {
    context.current = value
    try { sessionStorage.setItem(storageKey, JSON.stringify(value)) } catch { /* Keep private order access in memory when storage is unavailable. */ }
  }
  async function refresh(value = context.current) {
    if (!value?.orderId) return null
    const response = await fetch(`${api}/api/store/orders/${value.orderId}`, { headers: { Authorization: `Bearer ${value.token}` }, signal: AbortSignal.timeout(20000) })
    const result = await response.json()
    if (!response.ok) throw new Error(result.error || "The order status could not be checked.")
    if (result.mode !== "sandbox") throw new Error("Unexpected checkout environment.")
    if (!active.current || context.current?.orderId !== value.orderId) return null
    if (!Array.isArray(result.items) || JSON.stringify(result.items.map((item: Order["items"][number]) => item.id).sort()) !== JSON.stringify([...productIds].sort())) throw new Error("This order belongs to a different cart. Restore its original selection to reopen it.")
    setOrder(result)
    setMessage(result.status === "paid" ? "" : "This test order is awaiting payment. You can reopen checkout or check its status.")
    return result as Order
  }
  useEffect(() => {
    active.current = true
    try {
      const saved: unknown = JSON.parse(sessionStorage.getItem(storageKey) || "null")
      if (saved && typeof saved === "object" && "token" in saved && "key" in saved && "fingerprint" in saved && typeof saved.token === "string" && typeof saved.key === "string" && typeof saved.fingerprint === "string") {
        const value = saved as CheckoutContext
        if (value.orderId) setSavedOrder(value)
      }
    } catch { /* No earlier sandbox session. */ }
    return () => { active.current = false }
  }, [])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy.current || !event.currentTarget.reportValidity()) return
    busy.current = true; setSending(true); setMessage("Creating your sandbox order…")
    const data = new FormData(event.currentTarget)
    const body = { productIds: [...productIds].sort(), name: String(data.get("name")).trim(), email: String(data.get("email")).trim().toLowerCase(), phone: String(data.get("phone")).trim() }
    try {
      const fingerprint = JSON.stringify(body)
      let value = context.current
      if (!value || value.fingerprint !== fingerprint) {
        const bytes = crypto.getRandomValues(new Uint8Array(32))
        const token = btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "")
        value = { key: crypto.randomUUID(), token, fingerprint }
        save(value)
      }
      await loadSdk()
      const response = await fetch(`${api}/api/store/checkout`, { method: "POST", headers: { "Content-Type": "application/json", "Idempotency-Key": value.key, Authorization: `Bearer ${value.token}` }, body: JSON.stringify(body), signal: AbortSignal.timeout(25000) })
      const result: Order & { error?: string } = await response.json()
      if (!response.ok) throw new Error(result.error || "The test order could not be created.")
      if (result.mode !== "sandbox") throw new Error("Unexpected checkout environment.")
      save({ ...value, orderId: result.orderId })
      setOrder(result)
      if (result.status !== "paid") {
        if (!result.paymentSessionId || !window.Cashfree) throw new Error("The sandbox checkout session is unavailable.")
        setMessage("Complete the test payment in the Cashfree window. No real money is charged.")
        await window.Cashfree({ mode: "sandbox" }).checkout({ paymentSessionId: result.paymentSessionId, redirectTarget: "_modal" })
      }
      await refresh()
    } catch (error) { setMessage(error instanceof Error ? error.message : "The sandbox checkout could not be opened. Please try again.") }
    finally { busy.current = false; setSending(false) }
  }

  async function download(item: Order["items"][number]) {
    const value = context.current
    if (!value?.orderId || busy.current) return
    busy.current = true; setSending(true); setDownloadingId(item.id); setMessage("Preparing your test download…")
    try {
      const response = await fetch(`${api}/api/store/orders/${value.orderId}/downloads/${item.id}`, { headers: { Authorization: `Bearer ${value.token}` }, signal: AbortSignal.timeout(30000) })
      if (!response.ok) { const error = await response.json(); throw new Error(error.error || "This download is unavailable.") }
      const objectUrl = URL.createObjectURL(await response.blob())
      const link = document.createElement("a")
      link.href = objectUrl; link.download = `${item.id}-${item.version}.zip`; document.body.appendChild(link); link.click(); link.remove()
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 60000)
      downloaded.current.add(item.id)
      setMessage("The download has started.")
      if (order && order.items.every(entry => downloaded.current.has(entry.id))) onComplete(order.items.map(entry => entry.id))
    } catch (error) { setMessage(error instanceof Error ? error.message : "The download could not be prepared.") }
    finally { busy.current = false; setSending(false); setDownloadingId(null) }
  }

  return <section className="sandbox-checkout" aria-label="Local sandbox checkout">
    <p className="sandbox-badge"><ShieldCheck size={16} aria-hidden="true" /> Sandbox test · Localhost only</p>
    {order?.status === "paid" ? <div className="sandbox-success" aria-labelledby="payment-success-heading">
      <div className="sandbox-success-header" role="status" aria-live="polite">
        <span className="sandbox-success-icon"><Check size={20} strokeWidth={3} aria-hidden="true" /></span>
        <div><p>Payment verified</p><h3 id="payment-success-heading">Your files are ready.</h3></div>
      </div>
      <p className="sandbox-success-intro">Download your purchased templates below. Each ZIP includes the source files and setup guide.</p>
      <div className="sandbox-success-total"><span>Sandbox payment total</span><strong>{inr(order.amountPaise / 100)}</strong></div>
      <ul className="sandbox-download-list" aria-label="Your template downloads">
        {order.items.map(item => <li key={item.id}>
          <div><strong>{item.name}</strong><span>Source files · ZIP · Version {item.version}</span></div>
          <button type="button" disabled={sending} aria-label={`Download ${item.name} ZIP`} aria-busy={downloadingId === item.id} onClick={() => { void download(item) }}><Download size={17} aria-hidden="true" />{downloadingId === item.id ? "Preparing ZIP…" : "Download ZIP"}</button>
        </li>)}
      </ul>
      <button type="button" className="sandbox-finish" disabled={sending} onClick={() => onComplete(order.items.map(item => item.id))}>Done — return to templates</button>
      <p className="sandbox-download-help">After downloading, extract the ZIP and open the README to get started.</p>
      <p className="sandbox-status" role="status" aria-live="polite">{message}</p>
    </div> : <>
      <p className="sandbox-explainer">Test the checkout with Cashfree sandbox payment details. No real money is charged.</p>
      {savedOrder && <button type="button" disabled={sending} onClick={() => { context.current = savedOrder; setSending(true); void refresh(savedOrder).catch(error => setMessage(error instanceof Error ? error.message : "Could not reopen saved order.")).finally(() => setSending(false)) }}>Reopen saved test order</button>}
      <form onSubmit={submit}>
        <fieldset disabled={sending}>
          <legend className="sr-only">Sandbox customer details</legend>
          <label htmlFor="sandbox-name">Test customer name<input id="sandbox-name" name="name" required maxLength={100} autoComplete="name" /></label>
          <label htmlFor="sandbox-email">Test email address<input id="sandbox-email" name="email" type="email" required maxLength={254} autoComplete="email" /></label>
          <label htmlFor="sandbox-phone">Test mobile number<input id="sandbox-phone" name="phone" type="tel" inputMode="numeric" required pattern="[6-9][0-9]{9}" maxLength={10} title="Use a 10-digit Indian mobile number" autoComplete="tel" /></label>
          <button type="submit">{sending ? "Please wait…" : "Test Cashfree checkout"}<ArrowUpRight size={16} aria-hidden="true" /></button>
        </fieldset>
      </form>
      {order && <div className="sandbox-order"><p>Test total: <strong>{inr(order.amountPaise / 100)}</strong></p><p>Status: <strong>Awaiting payment</strong></p><button type="button" disabled={sending} onClick={() => { setSending(true); void refresh().catch(error => setMessage(error instanceof Error ? error.message : "Please try again.")).finally(() => setSending(false)) }}>Check payment status</button></div>}
      <p className="sandbox-status" role="status" aria-live="polite">{message}</p>
    </>}
  </section>
}
