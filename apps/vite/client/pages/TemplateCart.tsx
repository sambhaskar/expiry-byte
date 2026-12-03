import { Link, useNavigate } from "react-router-dom"
import { ArrowLeft, ArrowUpRight, ShoppingBag, Trash2 } from "lucide-react"
import { inr, useTemplateCart } from "../lib/template-store"
import { usePageMeta } from "../lib/meta"
import { SandboxCheckout } from "../components/store/SandboxCheckout"
import "../components/store/store.css"
export default function TemplateCart() {
  usePageMeta("Your Template Cart | Experibyte", "Review your selected website templates. All template prices and payments are in Indian rupees.")
  const navigate = useNavigate()
  const cart = useTemplateCart(), priced = cart.items.every(t => t.priceInr !== null)
  const localSandbox = import.meta.env.DEV && typeof window !== "undefined" && window.location.hostname === "localhost"
  const total = cart.items.reduce((sum, t) => sum + (t.priceInr ?? 0), 0)
  return <main className="template-store store-container store-cart-page">
    <Link to="/templates" className="store-back"><ArrowLeft size={18} /> Keep exploring</Link><h1>Your template cart<span>.</span></h1><p className="cart-intro">Choose as many different templates as you need. Each template is included once per order.</p>
    {cart.items.length === 0 ? <section className="store-empty"><ShoppingBag size={36} /><h2>A good project starts with a choice.</h2><p>Your cart is empty. Preview the collection and add your favourites.</p><Link to="/templates">Explore templates <ArrowUpRight size={18} /></Link></section> : <div className="store-cart-grid">
      <section aria-label="Selected templates"><div className="cart-list-top"><p>{cart.items.length} {cart.items.length === 1 ? "template" : "templates"}</p><button type="button" onClick={cart.clear}>Clear cart</button></div>{cart.items.map(t => <article className="cart-item" key={t.id}><img src={t.poster} alt="" width="200" height="125" /><div><p>{t.framework} · {t.category}</p><h2>{t.name}</h2><span>Source-code ZIP · v{t.version}</span><button type="button" aria-label={`Remove ${t.name} from cart`} onClick={() => cart.remove(t.id)}><Trash2 size={15} /> Remove</button></div><strong>{t.priceInr === null ? "Price coming soon" : inr(t.priceInr)}</strong></article>)}</section>
      <aside className="cart-summary"><h2>Order summary</h2><div><span>Templates</span><span>{cart.items.length}</span></div><div className="cart-total"><span>Total (INR)</span><strong>{priced ? inr(total) : "To be announced"}</strong></div><p>Final pricing, applicable taxes and license terms will be shown before payment.</p>{localSandbox ? <SandboxCheckout key={[...cart.ids].sort().join(",")} productIds={cart.ids} onComplete={ids => { cart.removeMany(ids); navigate("/templates") }} /> : <><button type="button" disabled>Checkout opens soon</button><p>You can preview templates and save your selection now. Purchases and paid downloads will open when checkout is available.</p></>}<Link to="/contact">Ask about a template <ArrowUpRight size={16} /></Link></aside>
    </div>}
    <section className="cart-delivery"><h2>What happens after purchase?</h2><p>Once payment is verified, you’ll receive access to the ZIP files for the templates in your order. Extract the folder, read the README, then run <code>npm install</code> and <code>npm run dev</code>.</p><Link to="/privacy-policy">How we handle your information</Link></section>
  </main>
}
