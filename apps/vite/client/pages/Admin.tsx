import { useCallback, useEffect, useRef, useState, type FormEvent } from "react"
import { Link } from "react-router-dom"
import { ArrowDownToLine, ArrowLeft, ArrowUpRight, Check, ChevronLeft, ChevronRight, ClipboardList, ExternalLink, LayoutDashboard, LockKeyhole, LogOut, Mail, MessageSquare, Package, RefreshCw, Search, ShieldCheck, Users, X } from "lucide-react"
import { backendUrl } from "../lib/backend"
import { inr } from "../lib/template-store"
import "./admin.css"

type Tab = "overview" | "orders" | "templates" | "customers" | "feedback" | "contact"
type Row = {
  id?: string; name?: string; email?: string; phone?: string; amount_paise?: number; status?: string; created_at?: string; updated_at?: string; paid_at?: string; last_order?: string;
  customer?: { name: string; email: string; phone: string }; items?: { id: string; name: string; version: string; pricePaise: number }[];
  details?: Record<string, string>; mode?: string; orders?: number; paid?: number; revenue?: number; priceInr?: number; version?: string; category?: string; framework?: string; summary?: string; readyForSale?: boolean; poster?: string;
}
type Overview = { environment: string; defaultMode: string; byMode: Record<string, { orders: number; paid: number; revenue: number }>; orders: number; paid: number; revenue: number; customers: number; templateCount: number; inbox: { kind: string; total: number; unread: number }[]; recent: Row[] }
type Results = { environment?: string; rows: Row[]; total: number; page: number; pageSize: number }
const sections = [
  { id: "overview" as Tab, title: "Overview", icon: LayoutDashboard },
  { id: "orders" as Tab, title: "Orders", icon: ClipboardList },
  { id: "templates" as Tab, title: "Templates", icon: Package },
  { id: "customers" as Tab, title: "Customers", icon: Users },
  { id: "feedback" as Tab, title: "Template feedback", icon: MessageSquare },
  { id: "contact" as Tab, title: "Contact enquiries", icon: Mail },
]
const descriptions: Record<Tab, string> = {
  overview: "Your template store and client inbox, in one place.",
  orders: "Review each order, its customer, purchased files and verified payment status.",
  templates: "Your complete catalogue, current prices and verified sales by template.",
  customers: "Customer contact details and purchase history, grouped by email address.",
  feedback: "What visitors like, their suggestions and the websites they want.",
  contact: "Project enquiries, requirements, budgets and requested launch dates.",
}
const fieldNames: Record<string,string> = { name:"Name",email:"Email",phone:"Phone / WhatsApp",business:"Business / organisation",favourite_template:"Favourite template",collection_rating:"Collection rating",what_you_like:"What they like",suggestions:"Suggestions",website_type:"Website type",preferred_framework:"Preferred framework",requested_features:"Requested features",project_budget:"Project budget",launch_timeline:"Launch timeline",website_requirements:"Website requirements",follow_up_permission:"Permission to follow up",service:"Service",budget:"Budget",timeline:"Timeline",message:"Project description",privacyConsent:"Privacy consent" }
const date = (value?: string) => value ? new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(new Date(value)) : "—"
const money = (value: unknown) => inr(Number(value || 0) / 100)
function Badge({ value }: { value?: string }) { return <span className="admin-badge" data-state={value}>{value || "—"}</span> }

export default function Admin() {
  const [session, setSession] = useState<{ token:string; expiresAt:string; email:string } | null>(null)
  const [tab, setTab] = useState<Tab>("overview")
  const [search, setSearch] = useState("")
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState("")
  const [environment, setEnvironment] = useState("")
  const [page, setPage] = useState(1)
  const [data, setData] = useState<Results | null>(null)
  const [overview, setOverview] = useState<Overview | null>(null)
  const [selected, setSelected] = useState<Row | null>(null)
  const [error, setError] = useState("")
  const [notice, setNotice] = useState("")
  const [loading, setLoading] = useState(false)
  const [working, setWorking] = useState(false)
  const [revision, setRevision] = useState(0)
  const detailRef = useRef<HTMLElement>(null)
  useEffect(() => { if (selected) detailRef.current?.scrollIntoView({ block:"start", behavior:"instant" as ScrollBehavior }) }, [selected?.id, selected?.email])
  useEffect(() => {
    document.title = "Admin | Experibyte"
    const meta = document.createElement("meta"); meta.name = "robots"; meta.content = "noindex, nofollow"; document.head.append(meta)
    return () => meta.remove()
  }, [])
  useEffect(() => {
    if (!session) return
    const timer = window.setTimeout(() => { setSession(null); setData(null); setOverview(null); setSelected(null); setError("Your session expired. Please sign in again.") }, Math.max(0, Date.parse(session.expiresAt) - Date.now()))
    return () => clearTimeout(timer)
  }, [session])
  const request = useCallback(async (path: string, options: RequestInit = {}) => {
    if (!backendUrl) throw new Error("The admin API is not configured.")
    const response = await fetch(backendUrl + "/api/admin/" + path, { ...options, headers: { "Content-Type":"application/json", ...(session ? { Authorization: "Bearer " + session.token } : {}), ...options.headers }, signal: options.signal || AbortSignal.timeout(20000) })
    const result = await response.json()
    if (!response.ok) {
      if (response.status === 401 && session) { setSession(null); setData(null); setOverview(null); setSelected(null) }
      throw new Error(result.error || "The request could not be completed.")
    }
    return result
  }, [session])
  useEffect(() => {
    if (!session) return
    const controller = new AbortController()
    setLoading(true); setError(""); setData(null); setOverview(null)
    void request(tab + "?" + new URLSearchParams({ page:String(page),search:query,status:filter,...(environment ? { environment } : {}) }), { signal:controller.signal }).then(result => {
      if (controller.signal.aborted) return
      if (tab === "overview") setOverview(result); else setData(result)
    }).catch(error => { if (!controller.signal.aborted) setError(error instanceof Error ? error.message : "Could not load records.") }).finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [session,tab,page,query,filter,environment,revision,request])
  function go(next:Tab, value = "") { setTab(next); setSearch(value); setQuery(value); setFilter(""); setPage(1); setSelected(null); setError(""); setNotice("") }
  async function login(event:FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (working) return
    const fields = new FormData(event.currentTarget)
    setWorking(true); setError("")
    try { setSession(await request("login", { method:"POST",body:JSON.stringify({ email:fields.get("email"),password:fields.get("password") }) })); setTab("overview") }
    catch(error) { setError(error instanceof Error ? error.message : "Sign-in failed.") }
    finally { setWorking(false) }
  }
  async function logout() {
    setWorking(true); setError("")
    try { await request("logout", {method:"POST"}); setSession(null); setData(null); setOverview(null); setSelected(null); setNotice("") }
    catch(error) { setError(error instanceof Error ? error.message : "Sign-out failed. Please retry.") }
    finally { setWorking(false) }
  }
  async function updateStatus(status:string) {
    if (!selected?.id || working) return
    setWorking(true); setError(""); setNotice("")
    try { await request("submissions/" + selected.id, {method:"POST",body:JSON.stringify({status})}); setSelected({...selected,status}); setRevision(value => value+1); setNotice("Message status updated.") }
    catch(error) { setError(error instanceof Error ? error.message : "Could not update message.") }
    finally { setWorking(false) }
  }
  function exportCsv() {
    if (!data?.rows.length) return
    const rows = data.rows.map(row => tab === "orders" ? {order:row.id,environment:row.mode,name:row.customer?.name,email:row.customer?.email,phone:row.customer?.phone,amount_inr:Number(row.amount_paise)/100,status:row.status,created_at:row.created_at,paid_at:row.paid_at,items:row.items?.map(item=>item.name).join("; ")} : tab === "customers" ? {name:row.name,email:row.email,phone:row.phone,orders:row.orders,paid:row.paid,paid_inr:Number(row.amount_paise)/100,last_order:row.last_order} : tab === "templates" ? {id:row.id,name:row.name,price_inr:row.priceInr,framework:row.framework,version:row.version,orders:row.orders,paid:row.paid,revenue_inr:Number(row.revenue)/100} : {id:row.id,status:row.status,created_at:row.created_at,...row.details})
    const headers = [...new Set(rows.flatMap(row => Object.keys(row)))]
    const cell = (value:unknown) => { let text = String(value ?? ""); if (/^[\s]*[=+@-]/.test(text)) text = "'" + text; return '"' + text.replaceAll('"','""') + '"' }
    const csv = "\uFEFF" + [headers.map(cell).join(","),...rows.map(row => headers.map(key=>cell((row as Record<string,unknown>)[key])).join(","))].join("\r\n")
    const url = URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"})); const link=document.createElement("a");link.href=url;link.download=`experibyte-${tab}-${activeEnv}-page-${page}.csv`;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
  }
  if (!session) return <main className="admin-root admin-login">
    <Link to="/" className="admin-brand">experibyte<span>Admin</span></Link>
    <section className="admin-login-panel" aria-labelledby="admin-login-title">
      <LockKeyhole size={28} aria-hidden="true" /><h1 id="admin-login-title">Your store.<br />Behind the scenes.</h1>
      <p>Sign in to manage orders, review feedback and keep track of new enquiries.</p>
      <form onSubmit={login}><label>Email address<input name="email" type="email" autoComplete="username" required maxLength={254}/></label><label>Password<input name="password" type="password" autoComplete="current-password" required maxLength={256}/></label>
        <button className="admin-primary" disabled={working}>{working ? "Signing in…" : "Sign in"}<ArrowUpRight size={17}/></button>
      </form>
      {error && <p className="admin-error" role="alert">{error}</p>}
      <p className="admin-security"><ShieldCheck size={15}/> Protected admin access · 8-hour sessions</p>
    </section>
    <Link to="/templates" className="admin-back"><ArrowLeft size={15}/> Back to the website</Link>
  </main>
  const title = sections.find(section=>section.id===tab)!.title
  const activeEnv = environment || overview?.environment || data?.environment || "sandbox"
  const label = activeEnv === "production" ? "Revenue" : activeEnv === "sandbox" ? "Test revenue" : "Revenue (incl. test)"
  const hasPayments = tab === "overview" || tab === "orders" || tab === "customers" || tab === "templates"
  const modeSummary = (mode: "production" | "sandbox") => overview?.byMode?.[mode]
  const isInbox = tab === "feedback" || tab === "contact"
  return <div className="admin-root admin-shell">
    <aside className="admin-sidebar"><Link className="admin-brand" to="/">experibyte<span>Admin</span></Link>
      <nav aria-label="Admin sections">{sections.map(section=><button type="button" key={section.id} aria-current={tab===section.id?"page":undefined} onClick={()=>go(section.id)}><section.icon size={18}/>{section.title}</button>)}</nav>
      <div className="admin-sidebar-bottom"><p><ShieldCheck size={15}/> {activeEnv === "production" ? "Live payments" : activeEnv === "sandbox" ? "Sandbox workspace" : "All environments"}</p><small>{activeEnv === "production" ? "Totals shown are real customer payments." : activeEnv === "sandbox" ? "Payment totals shown here are test transactions." : "Totals combine real and test payments."}</small><Link to="/templates">View website <ExternalLink size={14}/></Link></div>
    </aside>
    <div className="admin-workspace">
      <header className="admin-topbar"><span>Store management <span className="admin-topbar-divider">/</span> {title}</span><div><span className="admin-account">{session.email}</span><button type="button" disabled={working} onClick={()=>void logout()}><LogOut size={16}/> Sign out</button></div></header>
      <main className="admin-main">
        <div className="admin-page-heading"><div><h1>{title}</h1><p>{descriptions[tab]}</p></div><button className="admin-secondary" disabled={loading} onClick={()=>setRevision(value=>value+1)}><RefreshCw size={16} className={loading?"admin-spinning":""}/> Refresh</button></div>
        {hasPayments && <div className="admin-env-switch" role="group" aria-label="Payment environment">{(["production","sandbox","all"] as const).map(value=><button type="button" key={value} aria-pressed={activeEnv===value} disabled={loading} onClick={()=>{setEnvironment(value);setPage(1);setSelected(null)}}>{value==="production"?"Production (live)":value==="sandbox"?"Sandbox (test)":"All"}</button>)}</div>}
        <p className="admin-environment" data-env={hasPayments ? activeEnv : "sandbox"}><ShieldCheck size={15}/>{hasPayments ? (activeEnv === "production" ? <><strong>Production data</strong> Real customer payments. All dates use India Standard Time.</> : activeEnv === "sandbox" ? <><strong>Sandbox data</strong> Amounts are test payments, not live revenue. All dates use India Standard Time.</> : <><strong>All environments</strong> Totals mix real and test payments, so they are not revenue. Dates use India Standard Time.</>) : <>Form submissions are not affected by the payment environment. All dates use India Standard Time.</>}</p>
        {error && <div className="admin-error" role="alert">{error}<button type="button" onClick={()=>setRevision(value=>value+1)}>Retry</button></div>}
        {notice && <p className="admin-notice" role="status"><Check size={16}/>{notice}</p>}
        {loading && <div className="admin-loading" role="status"><RefreshCw size={20}/> Loading your {title.toLowerCase()}…</div>}
        {overview && <><section className="admin-metrics" aria-label="Store totals">
          <div><p>{activeEnv === "production" ? "Verified payments" : activeEnv === "sandbox" ? "Verified test payments" : "Verified payments (all)"}</p><strong>{money(overview.revenue)}</strong><span>{overview.paid} paid orders</span></div>
          <div><p>Total orders</p><strong>{overview.orders}</strong><span>{overview.orders-overview.paid} awaiting payment</span></div>
          <div><p>Customers</p><strong>{overview.customers}</strong><span>Unique checkout email addresses</span></div>
          <div><p>Templates</p><strong>{overview.templateCount}</strong><span>In your catalogue</span></div>
        </section>
        <section className="admin-env-compare" aria-label="Production and sandbox compared">{(["production","sandbox"] as const).map(mode=><div key={mode} data-env={mode}><p>{mode==="production"?"Production (live)":"Sandbox (test)"}</p><strong>{money(modeSummary(mode)?.revenue)}</strong><span>{modeSummary(mode)?.paid ?? 0} paid of {modeSummary(mode)?.orders ?? 0} orders</span></div>)}</section>
        <div className="admin-overview-grid"><section className="admin-surface"><div className="admin-section-heading"><h2>Recent orders</h2><button onClick={()=>go("orders")}>View all <ArrowUpRight size={15}/></button></div>
          {overview.recent.length ? <div className="admin-table-wrap"><table><thead><tr><th>Customer / order</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead><tbody>{overview.recent.map(row=><tr key={row.id}><td><button className="admin-record-link" onClick={()=>go("orders",row.id)}>{row.name || "Customer"}</button><small>{row.id}</small></td><td>{date(row.created_at)}</td><td className="admin-numeric">{money(row.amount_paise)}</td><td><Badge value={row.status}/>{activeEnv==="all"&&<Badge value={row.mode}/>}</td></tr>)}</tbody></table></div> : <div className="admin-empty"><ClipboardList size={25}/><h3>No orders yet</h3><p>Checkout orders will appear here once created.</p></div>}
        </section><section className="admin-surface"><div className="admin-section-heading"><h2>Your inbox</h2></div>{(["feedback","contact"] as const).map(kind=>{const inbox=overview.inbox.find(value=>value.kind===kind);return <button className="admin-inbox-link" key={kind} onClick={()=>go(kind)}><span>{kind==="feedback"?<MessageSquare size={20}/>:<Mail size={20}/>}<span><strong>{kind==="feedback"?"Template feedback":"Contact enquiries"}</strong><small>{inbox?.total || 0} total messages</small></span></span><span className="admin-unread">{inbox?.unread || 0} new <ArrowUpRight size={14}/></span></button>})}<p className="admin-inbox-help">Open a message to review all details and update its status as you follow up.</p></section></div></>}
        {tab !== "overview" && <section className="admin-surface">
          <div className="admin-toolbar"><form onSubmit={event=>{event.preventDefault();setPage(1);setQuery(search.trim());setSelected(null)}} role="search"><label className="admin-search"><Search size={17}/><span className="sr-only">Search {title.toLowerCase()}</span><input value={search} onChange={event=>setSearch(event.target.value)} placeholder={isInbox?"Search names, emails or messages…":"Search names, emails or IDs…"} maxLength={120}/></label><button className="admin-secondary">Search</button></form>
            <div>{(tab==="orders"||isInbox)&&<label><span className="sr-only">Filter by status</span><select value={filter} onChange={event=>{setFilter(event.target.value);setPage(1);setSelected(null)}}><option value="">All statuses</option>{(isInbox?["new","read","replied","archived"]:["paid","pending"]).map(status=><option key={status}>{status}</option>)}</select></label>}<button type="button" className="admin-secondary" disabled={!data?.rows.length} onClick={exportCsv}><ArrowDownToLine size={16}/> Export page</button></div>
          </div>
          {data && <><div className="admin-results-label"><span>{data.total} {data.total===1?"record":"records"}{query&&` matching “${query}”`}</span><span>Select a record to view full details</span></div>
          {!data.rows.length ? <div className="admin-empty"><Search size={28}/><h3>{query || filter ? "No matching records" : "Nothing here yet"}</h3><p>{query || filter ? "Try another search or clear the status filter." : isInbox ? "New form submissions will appear here after they are saved." : "Records will appear as customers use the store."}</p>{(query||filter)&&<button className="admin-secondary" onClick={()=>go(tab)}>Clear filters</button>}</div> :
          <div className="admin-table-wrap"><table><thead><tr>{(tab==="orders"?["Order / customer","Templates","Amount","Status","Created",""]:tab==="templates"?["Template","Framework / version","Price","Paid / orders",label,""]:tab==="customers"?["Customer","Phone","Paid / orders",label.replace("revenue","spend").replace("Revenue","Spend"),"Last order",""]:["Sender","Details","Status","Received",""]).map((heading,index)=><th key={index}>{heading}</th>)}</tr></thead>
          <tbody>{data.rows.map(row=><tr key={row.id || row.email} data-selected={selected===(row)}>
            {tab==="orders"?<><td><button className="admin-record-link" onClick={()=>{setSelected(row);setNotice("")}}>{row.id}</button><small>{row.customer?.name} · {row.customer?.email}</small></td><td>{row.items?.map(item=>item.name).join(", ")}</td><td className="admin-numeric">{money(row.amount_paise)}</td><td><Badge value={row.status}/>{activeEnv==="all"&&<Badge value={row.mode}/>}</td><td>{date(row.created_at)}</td></>:
            tab==="templates"?<><td><button className="admin-record-link" onClick={()=>setSelected(row)}>{row.name}</button><small>{row.category} · {row.id}</small></td><td>{row.framework}<small>v{row.version}</small></td><td className="admin-numeric">{inr(Number(row.priceInr || 0))}</td><td>{row.paid} / {row.orders}</td><td className="admin-numeric">{money(row.revenue)}</td></>:
            tab==="customers"?<><td><button className="admin-record-link" onClick={()=>setSelected(row)}>{row.name}</button><small>{row.email}</small></td><td>{row.phone || "—"}</td><td>{row.paid} / {row.orders}</td><td className="admin-numeric">{money(row.amount_paise)}</td><td>{date(row.last_order)}</td></>:
            <><td><button className="admin-record-link" onClick={()=>{setSelected(row);setNotice("")}}>{row.name}</button><small>{row.email}</small></td><td><span className="admin-message-snippet">{tab==="feedback"?(row.details?.favourite_template || row.details?.what_you_like):row.details?.message}</span>{tab==="feedback"&&<small>{row.details?.collection_rating}</small>}</td><td><Badge value={row.status}/></td><td>{date(row.created_at)}</td></>}
            <td><button className="admin-open" aria-label={`View details for ${row.name || row.customer?.name || row.id}`} onClick={()=>{setSelected(row);setNotice("")}}>Details <ArrowUpRight size={14}/></button></td>
          </tr>)}</tbody></table></div>}
          <div className="admin-pagination"><span>Page {page} of {Math.max(1,Math.ceil(data.total/data.pageSize))} · {data.pageSize} per page</span><div><button disabled={page===1||loading} onClick={()=>{setPage(value=>value-1);setSelected(null)}} aria-label="Previous page"><ChevronLeft size={17}/></button><button disabled={page*data.pageSize>=data.total||loading} onClick={()=>{setPage(value=>value+1);setSelected(null)}} aria-label="Next page"><ChevronRight size={17}/></button></div></div></>}
        </section>}
        {selected && <section ref={detailRef} className="admin-surface admin-detail" aria-label="Selected record details"><div className="admin-section-heading"><div><h2>{tab==="orders"?"Order details":tab==="customers"?"Customer details":tab==="templates"?"Template details":"Message details"}</h2><p>{selected.id || selected.email}</p></div><button className="admin-secondary" onClick={()=>setSelected(null)} aria-label="Close details"><X size={16}/> Close</button></div>
          {isInbox?<><div className="admin-detail-actions"><label>Message status<select aria-label="Message status" value={selected.status} disabled={working} onChange={event=>void updateStatus(event.target.value)}>{["new","read","replied","archived"].map(status=><option key={status}>{status}</option>)}</select></label><a className="admin-secondary" href={`mailto:${encodeURIComponent(selected.email || "")}`}>Reply by email <ArrowUpRight size={15}/></a></div><dl className="admin-details-grid">{Object.keys(fieldNames).filter(key => selected.details && key in selected.details).map(key=><div key={key} data-wide={["what_you_like","suggestions","website_requirements","message"].includes(key)}><dt>{fieldNames[key] || key.replaceAll("_"," ")}</dt><dd>{selected.details?.[key] || "Not provided"}</dd></div>)}<div><dt>Received (IST)</dt><dd>{date(selected.created_at)}</dd></div><div><dt>Last updated (IST)</dt><dd>{date(selected.updated_at)}</dd></div></dl></>:
          tab==="orders"?<><dl className="admin-details-grid"><div><dt>Customer</dt><dd>{selected.customer?.name}</dd></div><div><dt>Email</dt><dd>{selected.customer?.email}</dd></div><div><dt>Phone</dt><dd>{selected.customer?.phone}</dd></div><div><dt>Payment status</dt><dd><Badge value={selected.status}/></dd></div><div><dt>Environment</dt><dd><Badge value={selected.mode}/></dd></div><div><dt>Created (IST)</dt><dd>{date(selected.created_at)}</dd></div><div><dt>Verified paid (IST)</dt><dd>{date(selected.paid_at)}</dd></div></dl><h3>Purchased templates</h3><ul className="admin-order-items">{selected.items?.map(item=><li key={item.id}><span><strong>{item.name}</strong><small>{item.id} · Version {item.version}</small></span><strong>{money(item.pricePaise)}</strong></li>)}</ul><div className="admin-order-total"><span>Order total · INR · Sandbox</span><strong>{money(selected.amount_paise)}</strong></div><p className="admin-detail-help">Payment status is verified by the backend. Admin access cannot manually mark an order as paid.</p></>:
          tab==="customers"?<><dl className="admin-details-grid"><div><dt>Name</dt><dd>{selected.name}</dd></div><div><dt>Email</dt><dd>{selected.email}</dd></div><div><dt>Phone</dt><dd>{selected.phone || "Not provided"}</dd></div><div><dt>Orders</dt><dd>{selected.paid} paid / {selected.orders} total</dd></div><div><dt>{activeEnv==="production"?"Verified spend":activeEnv==="sandbox"?"Verified test spend":"Verified spend (all)"}</dt><dd>{money(selected.amount_paise)}</dd></div><div><dt>Latest order (IST)</dt><dd>{date(selected.last_order)}</dd></div></dl><button className="admin-primary" onClick={()=>go("orders",selected.email)}>View this customer's orders <ArrowUpRight size={16}/></button></>:
          <><dl className="admin-details-grid"><div><dt>Template</dt><dd>{selected.name}</dd></div><div><dt>Category</dt><dd>{selected.category}</dd></div><div><dt>Framework / version</dt><dd>{selected.framework} · {selected.version}</dd></div><div><dt>Current price</dt><dd>{inr(Number(selected.priceInr || 0))}</dd></div><div><dt>Orders / verified payments</dt><dd>{selected.orders} / {selected.paid}</dd></div><div><dt>Verified test revenue</dt><dd>{money(selected.revenue)}</dd></div><div data-wide="true"><dt>Description</dt><dd>{selected.summary}</dd></div><div><dt>Live sale status</dt><dd>{selected.readyForSale?"Available":"Not enabled"}</dd></div></dl><Link className="admin-secondary" to="/templates">Open template collection <ExternalLink size={15}/></Link></>}
        </section>}
        <footer className="admin-footer"><span>Experibyte administration</span><span>Private records · Secure sign-in · IST</span></footer>
      </main>
    </div>
  </div>
}

