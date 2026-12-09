import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowDown, ArrowUpRight, Check, Code2, Download, Play, Search, ShoppingBag, X } from "lucide-react"
import { inr, templates, useTemplateCart, type Template } from "../../lib/template-store"
import { usePageMeta } from "../../lib/meta"
import { TemplateFeedback } from "./TemplateFeedback"
import "./store.css"

function Preview({ template, close }: { template: Template; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [failed, setFailed] = useState(false)
  const [usingFallback, setUsingFallback] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const source = usingFallback ? template.videoFallback || template.video : template.video
  const videoUrl = `${source}${source.includes("?") ? "&" : "?"}v=${encodeURIComponent(template.version)}&retry=${attempt}`
  const retry = () => { setUsingFallback(false); setAttempt(value => value + 1); setFailed(false) }
  useEffect(() => { const node = dialog.current; node?.showModal(); return () => node?.close() }, [])
  return <dialog ref={dialog} className="template-preview" aria-labelledby="preview-title" onCancel={close} onClick={e => { if (e.target === e.currentTarget) close() }}>
    <div className="preview-top"><div><h2 id="preview-title">{template.name}</h2><p>Recorded website preview · {template.framework}{template.priceInr !== null && <> · {inr(template.priceInr)}</>}</p></div><button type="button" onClick={close} aria-label="Close video preview"><X /></button></div>
    {failed ? <div className="preview-error" role="alert"><p>The preview could not load. Check your connection and try again.</p><button type="button" onClick={retry}>Try again</button></div> : <video key={videoUrl} src={videoUrl} poster={template.poster} autoPlay muted controls playsInline preload="metadata" onError={() => { if (!usingFallback && template.videoFallback) setUsingFallback(true); else setFailed(true) }} aria-label={`${template.name} website walkthrough`} />}
    <p className="preview-note">Designed for smooth scrolling and fluid animations. This recorded preview may show occasional pauses or stutters caused by recording or playback; these may not reflect the live website experience. Demo brands, product claims and interactions are part of the preview.</p>
  </dialog>
}

export default function Storefront() {
  usePageMeta("Website Templates in INR | Experibyte", "Preview React and Next.js website templates and build your template cart. Source-code ZIP downloads with npm setup guides.")
  const cart = useTemplateCart()
  const [filter, setFilter] = useState("All templates"), [query, setQuery] = useState("")
  const [preview, setPreview] = useState<Template | null>(null), [notice, setNotice] = useState("")
  const visible = templates.filter(t => (filter === "All templates" || t.framework === filter || t.category === filter) && `${t.name} ${t.summary} ${t.category}`.toLowerCase().includes(query.trim().toLowerCase()))
  return <main className="template-store">
    <section className="store-intro store-container">
      <div className="store-intro-row"><span className="store-wordmark">The template collection</span><Link to="/templates/cart" className="store-cart-link"><ShoppingBag size={18} /> Your cart <span>{cart.ids.length}</span></Link></div>
      <div className="store-hero-grid"><h1>Your next website<br /><span>starts here.</span></h1><div className="store-hero-aside"><p>Choose the design. Make it yours.<br />Explore websites built with React and Next.js, from editorial stays to interactive 3D product launches.</p><a href="#template-collection">Explore the collection <ArrowDown size={18} /></a></div></div>
      <div className="store-promises"><span><Code2 size={17} /> Editable source code</span><span><Download size={17} /> Project ZIP + setup guide</span><span><Check size={17} /> Prices in INR</span></div>
    </section>
    <section id="template-collection" className="store-container store-collection" aria-label="Template collection">
      <div className="store-toolbar"><div className="store-filters" aria-label="Filter templates">{["All templates", "React", "Next.js", "3D"].map(label => <button type="button" key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>{label}</button>)}</div><label className="store-search"><Search size={18} /><span className="sr-only">Search templates</span><input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Find your starting point" /></label></div>
      <div className="store-results"><p>{visible.length} {visible.length === 1 ? "template" : "templates"}</p><p>One-time template prices. Customisation quoted separately.</p></div><p className="sr-only" aria-live="polite">{notice}</p>
      {visible.length ? <div className="template-grid">{visible.map(t => <article className="template-product" key={t.id}>
        <button className="template-cover" type="button" onClick={() => setPreview(t)} aria-label={`Play ${t.name} video preview`}><img src={t.poster} alt={`${t.name} website screenshot`} loading="lazy" width="960" height="600" /><span className="template-play"><Play size={18} fill="currentColor" /> Play preview</span><span className="template-tech">{t.framework}</span></button>
        <div className="template-product-heading"><div><p>{t.category} / Website template</p><h2>{t.name}</h2></div><span className="template-price">{t.priceInr === null ? "Price coming soon" : inr(t.priceInr)}</span></div>
        <p className="template-description">{t.summary}</p><div className="template-product-bottom"><span>Source code · Setup README</span><button type="button" aria-pressed={cart.ids.includes(t.id)} onClick={() => { cart.add(t.id); setNotice(`${t.name} added to your cart`) }}>{cart.ids.includes(t.id) ? <><Check size={16} /> In your cart</> : <>Add to cart <ArrowUpRight size={17} /></>}</button></div>
      </article>)}</div> : <div className="store-empty"><h2>No templates found.</h2><p>Try another search or explore the full collection.</p><button type="button" onClick={() => { setFilter("All templates"); setQuery("") }}>Show all templates</button></div>}
    </section>
    <TemplateFeedback />
    <section className="store-how store-container"><div><h2>From download<br />to your first edit.</h2><p>Each release includes source files and a guide written for that project. Install Node.js, extract your ZIP and open a terminal in the project folder.</p></div><div className="store-terminal"><div><span /> Getting started</div><pre><code>npm install{"\n"}npm run dev</code></pre><p>Then open the local address shown in your terminal.</p></div></section>
    <section className="store-help store-container"><div><h2>Like the template.<br />Need a different finish?</h2><p>We can quote brand changes, extra pages and deployment separately.</p></div><Link to="/contact">Talk about customisation <ArrowUpRight size={20} /></Link></section>
    {preview && <Preview key={preview.id} template={preview} close={() => setPreview(null)} />}
  </main>
}
