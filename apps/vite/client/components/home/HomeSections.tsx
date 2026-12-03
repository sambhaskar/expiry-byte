import { useRef, useState } from "react"
import { Link } from "react-router-dom"
import { motion, useMotionValue, useSpring } from "framer-motion"
import { ArrowUpRight, Bot, Building2, Globe, LayoutDashboard, Palette, Rocket, ShoppingBag, Sparkles } from "lucide-react"
import { Eyebrow } from "../fx"
import { assetPath } from "../../lib/assetPath"
import { gsap, ScrollTrigger, useScrollScene } from "../../lib/gsap"

/* ------------------------------------------------------------------ */
/* Capabilities — cards that stack and recede as you scroll            */
/* ------------------------------------------------------------------ */

export function HomeStack() {
  const ref = useRef<HTMLElement>(null)

  useScrollScene(ref, ({ motion: canMove }) => {
    if (!canMove) return
    const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]")
    cards.forEach((card, i) => {
      const next = cards[i + 1]
      if (!next) return
      // Only a gentle scale-back while the next card slides over — no colour/brightness filter,
      // so the current card stays fully readable until it is covered.
      gsap.to(card, {
        scale: 0.95,
        ease: "none",
        scrollTrigger: { trigger: next, start: "top 85%", end: "top 15%", scrub: true },
      })
    })
  })

  return (
    <section ref={ref} className="relative z-10 pb-ds-3xl" data-oid="47fca63eed" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-ds-lg px-ds-lg" data-oid="da76a85517">
        <article data-stack-card className="sticky top-[6.5rem] grid min-h-[70vh] origin-top gap-ds-xl overflow-hidden rounded-[2.5rem] border border-border bg-card p-ds-xl shadow-[0_40px_100px_-50px_hsl(231.4_51.2%_8%/0.4)] md:p-ds-2xl lg:grid-cols-2" data-oid="7e5ca57b56">
          <div className="flex flex-col justify-between gap-ds-xl" data-oid="90a4e01bd3">
            <div className="flex items-center gap-ds-md" data-oid="255d2e7979">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground" data-oid="b0f2fa8102"><Globe className="h-5 w-5" data-oid="3e64974bda" /></span>
              <span className="text-muted-foreground t-eyebrow" data-oid="856f2c9c53">01 — Capability</span>
            </div>
            <div data-oid="f9d922813e">
              <h3 className="text-foreground t-band" data-oid="2afb145266">Websites</h3>
              <p className="mt-ds-lg max-w-[460px] text-muted-foreground t-lede-lg" data-oid="4f0452fe60">Responsive business sites, landing pages and content-led platforms.</p>
            </div>
          </div>
          <div aria-hidden="true" className="flex items-center" data-oid="d45c6622a9">
            <div className="w-full overflow-hidden rounded-[1.75rem] border border-border bg-background" data-oid="015c7558b3">
              <div className="flex gap-ds-xs border-b border-border px-ds-lg py-ds-md" data-oid="ba7379aa76"><span className="h-3 w-3 rounded-full bg-border" data-oid="d277eae528" /><span className="h-3 w-3 rounded-full bg-border" data-oid="e247c1f116" /><span className="h-3 w-3 rounded-full bg-border" data-oid="ef9bc198bd" /></div>
              <div className="relative flex flex-col gap-ds-md overflow-hidden p-ds-xl" data-oid="6f699bcd6c">
                <div className="h-10 w-3/4 rounded-full bg-foreground" data-oid="85edb46c42" />
                <div className="h-4 w-5/6 rounded-full bg-muted" data-oid="c036bfed58" />
                <div className="h-4 w-2/3 rounded-full bg-muted" data-oid="dc42f2521b" />
                <div className="mt-ds-md grid grid-cols-3 gap-ds-md" data-oid="9b3019cabe"><div className="h-28 rounded-2xl bg-muted" data-oid="0000469ee8" /><div className="h-28 rounded-2xl bg-primary" data-oid="3c62fe23b8" /><div className="h-28 rounded-2xl bg-secondary" data-oid="dd07e09c4a" /></div>
                <motion.div className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-card/80 to-transparent" animate={{ x: ["-120%", "420%"] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} data-oid="885f3ab3d5" />
              </div>
            </div>
          </div>
        </article>

        <article data-stack-card className="sticky top-[7.5rem] grid min-h-[70vh] origin-top gap-ds-xl overflow-hidden rounded-[2.5rem] bg-primary p-ds-xl md:p-ds-2xl lg:grid-cols-2" data-oid="c8b5ed3b52">
          <div className="flex flex-col justify-between gap-ds-xl" data-oid="5ca626e749">
            <div className="flex items-center gap-ds-md" data-oid="2f5d781317">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-secondary-foreground" data-oid="357f84115f"><Sparkles className="h-5 w-5" data-oid="d4c93127ec" /></span>
              <span className="text-primary-foreground/70 t-eyebrow" data-oid="54c661bfdf">02 — Capability</span>
            </div>
            <div data-oid="88162005bf">
              <h3 className="text-primary-foreground t-band" data-oid="95fa839e20">Experiences</h3>
              <p className="mt-ds-lg max-w-[460px] text-primary-foreground/85 t-lede-lg" data-oid="30747a8dd6">Scroll-driven stories, immersive interfaces and purposeful motion.</p>
            </div>
          </div>
          <div aria-hidden="true" className="relative flex items-center justify-center" data-oid="feb82204d1">
            <motion.div className="absolute h-48 w-48 rounded-full border-2 border-primary-foreground/30" animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }} transition={{ duration: 3, repeat: Infinity }} data-oid="f9be151bc8" />
            <motion.div className="h-36 w-36 rounded-full bg-secondary" animate={{ borderRadius: ["50%", "30% 70% 60% 40%", "50%"], rotate: [0, 90, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} data-oid="1510afc394" />
            <motion.div className="absolute h-14 w-14 rounded-xl bg-card" animate={{ x: [-80, 80, -80], y: [40, -40, 40], rotate: [0, 180, 360] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} data-oid="21e77dc151" />
          </div>
        </article>

        <article data-stack-card className="sticky top-[8.5rem] grid min-h-[70vh] origin-top gap-ds-xl overflow-hidden rounded-[2.5rem] bg-muted p-ds-xl md:p-ds-2xl lg:grid-cols-2" data-oid="8b9ea5af14">
          <div className="flex flex-col justify-between gap-ds-xl" data-oid="db0172bcfc">
            <div className="flex items-center gap-ds-md" data-oid="f314354bd4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-foreground text-card" data-oid="a543d9dd00"><LayoutDashboard className="h-5 w-5" data-oid="d434fbd9e3" /></span>
              <span className="text-muted-foreground t-eyebrow" data-oid="c33e436027">03 — Capability</span>
            </div>
            <div data-oid="4d3ed65a76">
              <h3 className="text-foreground t-band" data-oid="670376bf5b">Applications</h3>
              <p className="mt-ds-lg max-w-[460px] text-muted-foreground t-lede-lg" data-oid="dc9fe78fad">Portals, dashboards, booking systems and custom workflows.</p>
            </div>
          </div>
          <div aria-hidden="true" className="flex items-center" data-oid="8bd279c884">
            <div className="grid w-full grid-cols-3 gap-ds-md" data-oid="aef500109e">
              <div className="col-span-2 flex h-48 items-end gap-ds-sm rounded-[1.75rem] bg-card p-ds-lg" data-oid="6683d2f756">
                {[45, 70, 55, 85, 65, 95, 75].map((h, i) => (
                  <motion.div key={i} className="flex-1 rounded-full bg-primary" animate={{ height: [`${h * 0.45}%`, `${h}%`, `${h * 0.65}%`] }} transition={{ duration: 3, repeat: Infinity, repeatType: "mirror", delay: i * 0.18, ease: "easeInOut" }} data-oid="10b33640ec" data-oid-shared="true" data-oid-instance-targetable="true" />
                ))}
              </div>
              <div className="flex h-48 flex-col justify-between rounded-[1.75rem] bg-secondary p-ds-lg" data-oid="1d76e6085a">
                <div className="h-3 w-1/2 rounded-full bg-secondary-foreground/30" data-oid="0cbe5403f3" />
                <div className="h-12 w-12 rounded-full border-[8px] border-secondary-foreground border-r-transparent" data-oid="eaa502db22" />
              </div>
              <div className="col-span-3 flex h-20 items-center gap-ds-md rounded-[1.75rem] bg-card px-ds-lg" data-oid="b7ec989cb9">
                <span className="h-8 w-8 rounded-full bg-primary" data-oid="96bc1670a4" />
                <span className="h-3 w-1/3 rounded-full bg-muted" data-oid="99454dc235" />
                <span className="ml-auto h-8 w-24 rounded-full bg-foreground" data-oid="9984b9ff7a" />
              </div>
            </div>
          </div>
        </article>

        <article data-stack-card className="sticky top-[9.5rem] grid min-h-[70vh] origin-top gap-ds-xl overflow-hidden rounded-[2.5rem] bg-secondary p-ds-xl md:p-ds-2xl lg:grid-cols-2" data-oid="eb93ce365d">
          <div className="flex flex-col justify-between gap-ds-xl" data-oid="17adb7c739">
            <div className="flex items-center gap-ds-md" data-oid="2a8dea41f9">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary-foreground text-secondary" data-oid="aac358871c"><Bot className="h-5 w-5" data-oid="f4ddc21de2" /></span>
              <span className="text-secondary-foreground/70 t-eyebrow" data-oid="c0de59bc88">04 — Capability</span>
            </div>
            <div data-oid="c0891425a1">
              <h3 className="text-secondary-foreground t-band" data-oid="92c997f499">Intelligence</h3>
              <p className="mt-ds-lg max-w-[460px] text-secondary-foreground/80 t-lede-lg" data-oid="538358d0f5">AI assistants and automations integrated into existing business processes.</p>
            </div>
          </div>
          <div aria-hidden="true" className="flex flex-col justify-center gap-ds-md" data-oid="0670cc692f">
            <motion.span initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="self-end rounded-[1.5rem] rounded-br-md bg-secondary-foreground px-ds-lg py-ds-md text-lg text-secondary t-art" data-oid="6f0bc4bbdd">Can you route this enquiry?</motion.span>
            <motion.span initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.7 }} className="flex w-fit gap-ds-sm rounded-[1.5rem] rounded-bl-md bg-card px-ds-lg py-ds-lg" data-oid="07565b9329">
              <motion.span className="h-2.5 w-2.5 rounded-full bg-foreground" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.2, repeat: Infinity }} data-oid="4ebc13ef2a" />
              <motion.span className="h-2.5 w-2.5 rounded-full bg-foreground" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.2, repeat: Infinity, delay: 0.2 }} data-oid="4a74bc99e1" />
              <motion.span className="h-2.5 w-2.5 rounded-full bg-foreground" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.2, repeat: Infinity, delay: 0.4 }} data-oid="2d008a0da6" />
            </motion.span>
          </div>
        </article>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Featured — oversized list with a cursor-following preview           */
/* ------------------------------------------------------------------ */

const previews = [
  assetPath("mercury-stock/adobe-stock-385995291-4a495d41c062.jpg"),
  assetPath("mercury-stock/adobe-stock-163258289-6533b3774d87.jpg"),
  assetPath("mercury-stock/adobe-stock-573355904-4e774d872f97.jpg"),
  assetPath("mercury-stock/adobe-stock-526595285-61a7a74d82a2.jpg"),
]

export function HomeFeatured() {
  const [active, setActive] = useState<number | null>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 180, damping: 22 })
  const sy = useSpring(y, { stiffness: 180, damping: 22 })

  return (
    <section className="relative z-10 py-ds-3xl" onPointerMove={(e) => { x.set(e.clientX); y.set(e.clientY) }} data-oid="a72a51aff4" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      {/* Floating preview (desktop pointer only) */}
      <motion.div aria-hidden="true" style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[40] hidden lg:block" data-oid="cc5a44e67e" data-oid-style-dynamic="x,y">
        <motion.div
          animate={{ scale: active === null ? 0 : 1, rotate: active === null ? -8 : 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className="relative -ml-[11rem] -mt-[8rem] h-[16rem] w-[22rem] overflow-hidden rounded-[2rem] bg-primary shadow-[0_40px_80px_-30px_hsl(231.4_51.2%_8%/0.5)]" data-oid="bb6da109b6"
        >
          {previews.map((src, i) => (
            <img key={src} src={src} alt="" data-active={active === i} onError={(event) => { event.currentTarget.hidden = true }} className="absolute inset-0 h-full w-full scale-110 object-cover opacity-0 transition-all duration-500 data-[active=true]:scale-100 data-[active=true]:opacity-100" data-oid="9c7ab9282c" data-oid-shared="true" data-oid-instance-targetable="true" />
          ))}
        </motion.div>
      </motion.div>

      <div className="mx-auto max-w-[1600px] px-ds-lg" data-oid="ce1440d079">
        <div className="grid gap-ds-xl lg:grid-cols-12 lg:items-end" data-oid="63d40b006f">
          <div className="lg:col-span-7" data-oid="5592344ce3">
            <Eyebrow>BUILT AROUND YOUR GOALS</Eyebrow>
            <h2 className="mt-ds-xl text-foreground t-display" data-oid="522ef1e9b0">Different challenges. <span className="text-primary" data-oid="4b6e838140">Thoughtful solutions.</span></h2>
          </div>
          <p className="text-muted-foreground lg:col-span-4 lg:col-start-9 t-lede" data-oid="9e09e2fce6">Whether you need to launch quickly, improve an existing website or build a custom product, we choose an approach based on what your business needs—not a one-size-fits-all template.</p>
        </div>

        <ul className="mt-ds-2xl border-t border-foreground/20" onMouseLeave={() => setActive(null)} data-oid="b90618680c">
          <li data-oid="23d9a4c5ba">
            <Link to="/services/website-development" data-cursor="Open" onMouseEnter={() => setActive(0)} className="group grid items-center gap-ds-md border-b border-foreground/20 py-ds-xl md:grid-cols-12" data-oid="15122cd609">
              <span className="text-muted-foreground md:col-span-1 t-small" data-oid="e7ce43e91b">(01)</span>
              <span className="text-foreground transition-all duration-500 group-hover:translate-x-ds-lg group-hover:text-primary md:col-span-6 t-index" data-oid="f538797144">Website Development</span>
              <span className="text-muted-foreground md:col-span-4 t-body" data-oid="be4613ffe8">Digital foundations that load quickly and work across devices.</span>
              <ArrowUpRight className="h-8 w-8 text-foreground transition-transform duration-500 group-hover:rotate-45 md:col-span-1 md:justify-self-end" data-oid="ae8a490d6b" />
            </Link>
          </li>
          <li data-oid="708580cb1e">
            <Link to="/services/animated-websites" data-cursor="Open" onMouseEnter={() => setActive(1)} className="group grid items-center gap-ds-md border-b border-foreground/20 py-ds-xl md:grid-cols-12" data-oid="9d023927fc">
              <span className="text-muted-foreground md:col-span-1 t-small" data-oid="72f54de191">(02)</span>
              <span className="text-foreground transition-all duration-500 group-hover:translate-x-ds-lg group-hover:text-primary md:col-span-6 t-index" data-oid="d0811e27f5">Animated Websites</span>
              <span className="text-muted-foreground md:col-span-4 t-body" data-oid="2ee3b6243e">Interactive stories that keep the experience engaging without sacrificing usability.</span>
              <ArrowUpRight className="h-8 w-8 text-foreground transition-transform duration-500 group-hover:rotate-45 md:col-span-1 md:justify-self-end" data-oid="8c07736935" />
            </Link>
          </li>
          <li data-oid="1d5bd45eea">
            <Link to="/services/web-applications" data-cursor="Open" onMouseEnter={() => setActive(2)} className="group grid items-center gap-ds-md border-b border-foreground/20 py-ds-xl md:grid-cols-12" data-oid="c32011a00e">
              <span className="text-muted-foreground md:col-span-1 t-small" data-oid="76e0ea7736">(03)</span>
              <span className="text-foreground transition-all duration-500 group-hover:translate-x-ds-lg group-hover:text-primary md:col-span-6 t-index" data-oid="0b6348466f">Web Applications</span>
              <span className="text-muted-foreground md:col-span-4 t-body" data-oid="51bdb78026">Secure, structured tools that simplify how users and teams work.</span>
              <ArrowUpRight className="h-8 w-8 text-foreground transition-transform duration-500 group-hover:rotate-45 md:col-span-1 md:justify-self-end" data-oid="acf5ce49bf" />
            </Link>
          </li>
          <li data-oid="7c1f102810">
            <Link to="/services/ai-integration" data-cursor="Open" onMouseEnter={() => setActive(3)} className="group grid items-center gap-ds-md border-b border-foreground/20 py-ds-xl md:grid-cols-12" data-oid="ae87c0724e">
              <span className="text-muted-foreground md:col-span-1 t-small" data-oid="b8ca2a8dfc">(04)</span>
              <span className="text-foreground transition-all duration-500 group-hover:translate-x-ds-lg group-hover:text-primary md:col-span-6 t-index" data-oid="56c53a3a26">AI Integration</span>
              <span className="text-muted-foreground md:col-span-4 t-body" data-oid="54ad51d4bb">Intelligent support and automation for repetitive tasks.</span>
              <ArrowUpRight className="h-8 w-8 text-foreground transition-transform duration-500 group-hover:rotate-45 md:col-span-1 md:justify-self-end" data-oid="e8031bc434" />
            </Link>
          </li>
        </ul>

        <Link to="/services" className="group mt-ds-2xl inline-flex h-16 items-center gap-ds-md rounded-full bg-foreground pl-ds-xl pr-ds-xs text-card transition-[background-color,color,box-shadow] duration-300 ease-out hover:bg-primary focus-visible:bg-primary t-button" data-oid="cb4a88d886">
          See Service Details
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-transform duration-500 group-hover:rotate-45" data-oid="95186c02c6"><ArrowUpRight className="h-5 w-5" data-oid="83bf54eb5b" /></span>
        </Link>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Approach — a path draws itself through four steps                    */
/* ------------------------------------------------------------------ */

export function HomeApproach() {
  const ref = useRef<HTMLElement>(null)

  useScrollScene(ref, ({ motion: canMove }) => {
    if (!canMove || !ref.current) return
    const path = ref.current.querySelector<SVGPathElement>("[data-path]")
    if (path) {
      const len = path.getTotalLength()
      gsap.fromTo(path, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: "[data-path-wrap]", start: "top 70%", end: "bottom 70%", scrub: true } })
    }
    gsap.utils.toArray<HTMLElement>("[data-node]").forEach((node) => {
      node.dataset.on = "false"
      ScrollTrigger.create({ trigger: node, start: "top 68%", onEnter: () => { node.dataset.on = "true" }, onLeaveBack: () => { node.dataset.on = "false" } })
    })
  })

  return (
    <section ref={ref} className="relative z-10 py-ds-3xl" data-oid="fe5e8c2024" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-[1600px] px-ds-lg" data-oid="563e5c83bb">
        <div className="grid gap-ds-xl lg:grid-cols-12" data-oid="4c3f342c60">
          <div className="lg:col-span-7" data-oid="2b0ce146b0">
            <Eyebrow>HOW WE THINK</Eyebrow>
            <h2 className="mt-ds-xl text-foreground t-display" data-oid="6c9a78d0c4">Design attracts attention. <span className="text-primary" data-oid="28bbabe37e">Engineering earns trust.</span></h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:self-end" data-oid="291fd798f3">
            <p className="text-muted-foreground t-lede" data-oid="995b6ba3ec">Good digital experiences balance visual impact with clear navigation, accessible interfaces, reliable functionality and performance. We consider the entire journey: what people see, what they do, and what happens after they click.</p>
            <Link to="/process" className="group mt-ds-xl inline-flex h-14 items-center gap-ds-sm rounded-full border border-foreground/25 bg-card/70 px-ds-xl text-foreground backdrop-blur transition-colors hover:bg-foreground hover:text-card t-button" data-oid="df392c11df">
              See Our Process
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" data-oid="a58456d67c" />
            </Link>
          </div>
        </div>

        <div data-path-wrap className="relative mt-ds-2xl" data-oid="6965b9101b">
          <svg aria-hidden="true" viewBox="0 0 1000 1600" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden h-full w-full md:block" data-oid="66f61e2ee8">
            <path d="M500 0 C 500 100, 250 100, 250 200 C 250 400, 750 400, 750 600 C 750 800, 250 800, 250 1000 C 250 1200, 750 1200, 750 1400 C 750 1500, 500 1500, 500 1600" fill="none" stroke="hsl(223.4 35.8% 84.1%)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <path data-path d="M500 0 C 500 100, 250 100, 250 200 C 250 400, 750 400, 750 600 C 750 800, 250 800, 250 1000 C 250 1200, 750 1200, 750 1400 C 750 1500, 500 1500, 500 1600" fill="none" stroke="hsl(230.9 100% 58.4%)" strokeWidth="4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <ol className="relative grid gap-ds-lg md:grid-cols-2 md:gap-0" data-oid="0380413d1d">
            <li data-node data-on="true" className="group flex min-h-[18rem] items-center md:col-start-1 md:justify-center md:py-ds-xl" data-oid="694f09acf9">
              <div className="flex max-w-[26rem] flex-col items-start gap-ds-md rounded-[2rem] border border-border bg-card/90 p-ds-xl backdrop-blur transition-all duration-700 md:scale-90 md:opacity-40 md:group-data-[on=true]:scale-100 md:group-data-[on=true]:opacity-100" data-oid="d0b5d60ac0">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground t-title" data-oid="3557d82104">1</span>
                <p className="text-foreground t-statement" data-oid="d5d8ef62b5">Discover the business problem before choosing technology.</p>
              </div>
            </li>
            <li data-node data-on="true" className="group flex min-h-[18rem] items-center md:col-start-2 md:justify-center md:py-ds-xl" data-oid="0fe029cf1a">
              <div className="flex max-w-[26rem] flex-col items-start gap-ds-md rounded-[2rem] bg-primary p-ds-xl transition-all duration-700 md:scale-90 md:opacity-40 md:group-data-[on=true]:scale-100 md:group-data-[on=true]:opacity-100" data-oid="e9d24cb536">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-secondary-foreground t-title" data-oid="06f5d47d7b">2</span>
                <p className="text-primary-foreground t-statement" data-oid="3a4cbd872b">Design for the user, the device and the task.</p>
              </div>
            </li>
            <li data-node data-on="true" className="group flex min-h-[18rem] items-center md:col-start-1 md:justify-center md:py-ds-xl" data-oid="e6ae7d520a">
              <div className="flex max-w-[26rem] flex-col items-start gap-ds-md rounded-[2rem] border border-border bg-card/90 p-ds-xl backdrop-blur transition-all duration-700 md:scale-90 md:opacity-40 md:group-data-[on=true]:scale-100 md:group-data-[on=true]:opacity-100" data-oid="4c1a2aedc0">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-foreground text-card t-title" data-oid="8d2bd9701b">3</span>
                <p className="text-foreground t-statement" data-oid="7f52161ff6">Build with performance, maintainability and accessibility in mind.</p>
              </div>
            </li>
            <li data-node data-on="true" className="group flex min-h-[18rem] items-center md:col-start-2 md:justify-center md:py-ds-xl" data-oid="2cc3252702">
              <div className="flex max-w-[26rem] flex-col items-start gap-ds-md rounded-[2rem] bg-secondary p-ds-xl transition-all duration-700 md:scale-90 md:opacity-40 md:group-data-[on=true]:scale-100 md:group-data-[on=true]:opacity-100" data-oid="ffd7c7c78e">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary-foreground text-secondary t-title" data-oid="62f776b8a7">4</span>
                <p className="text-secondary-foreground t-statement" data-oid="2802f50603">Test, launch and keep improving.</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Audiences — a draggable ribbon of cards                              */
/* ------------------------------------------------------------------ */

export function HomeAudiences() {
  const ref = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)

  // Desktop: pin the section and turn vertical scroll into a horizontal ride
  // through every card; the page only moves on once the last card is in view.
  useScrollScene(ref, ({ motion: canMove, desktop }) => {
    if (!canMove || !desktop || !ref.current || !track.current) return
    const distance = () => Math.max(0, (track.current?.scrollWidth ?? 0) - window.innerWidth + 48)
    gsap.to(track.current, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: ref.current,
        start: () => (ref.current && ref.current.offsetHeight > window.innerHeight ? "bottom bottom" : "center center"),
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    })
  })

  return (
    <section ref={ref} className="relative z-10 overflow-hidden py-ds-3xl lg:py-ds-2xl" data-oid="5c41227c1e" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-[1600px] px-ds-lg" data-oid="0606226749">
        <div className="grid gap-ds-xl lg:grid-cols-12 lg:items-end" data-oid="830c1fd16b">
          <div className="lg:col-span-7" data-oid="043c413e0b">
            <Eyebrow>SOLUTIONS FOR REAL BUSINESSES</Eyebrow>
            <h2 className="mt-ds-xl text-foreground t-display" data-oid="d4026c13e7">Built for where you are. <span className="text-primary" data-oid="5431d42593">Ready for what comes next.</span></h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9" data-oid="e5734307f4">
            <p className="text-muted-foreground t-lede" data-oid="50ab07f9b6">From independent businesses launching their first site to startups building their first application, we shape the scope, features and technical approach to your stage of growth.</p>
          </div>
        </div>
      </div>

      <div className="mt-ds-2xl overflow-x-auto px-ds-lg pb-ds-2xl lg:overflow-visible" data-oid="49b6fa13bc">
        <div ref={track} className="flex w-max gap-ds-lg will-change-transform" data-oid="ec8c489b23">
          <Link to="/solutions" className="group relative flex h-[30rem] w-[80vw] flex-col justify-between overflow-hidden rounded-[2.5rem] bg-primary p-ds-xl sm:w-[26rem]" data-oid="9914e6a218">
            <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-secondary transition-transform duration-700 group-hover:scale-125" data-oid="d55d4ab4b1" />
            <Rocket className="relative h-10 w-10 text-primary-foreground" data-oid="61e913f9ba" />
            <div className="relative" data-oid="87b10622e3">
              <h3 className="text-primary-foreground t-h3-lg" data-oid="d4af472d47">Founders &amp; startups</h3>
              <p className="mt-ds-md text-primary-foreground/85 t-body" data-oid="406686f553">Product websites, MVPs and customer-facing platforms.</p>
            </div>
          </Link>
          <Link to="/solutions" className="group relative flex h-[30rem] w-[80vw] translate-y-ds-xl flex-col justify-between overflow-hidden rounded-[2.5rem] border border-border bg-card p-ds-xl sm:w-[26rem]" data-oid="82f12a6fb3">
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rotate-12 rounded-[3rem] bg-muted transition-transform duration-700 group-hover:rotate-45" data-oid="19f9229066" />
            <Building2 className="relative h-10 w-10 text-primary" data-oid="4bd3988ac6" />
            <div className="relative" data-oid="23284c0abf">
              <h3 className="text-foreground t-h3-lg" data-oid="e20193c639">Growing companies</h3>
              <p className="mt-ds-md text-muted-foreground t-body" data-oid="880612c113">Scalable websites, marketing pages and operational dashboards.</p>
            </div>
          </Link>
          <Link to="/solutions" className="group relative flex h-[30rem] w-[80vw] flex-col justify-between overflow-hidden rounded-[2.5rem] bg-secondary p-ds-xl sm:w-[26rem]" data-oid="84c147a2b0">
            <span aria-hidden="true" className="pointer-events-none absolute -right-10 bottom-10 h-40 w-40 rounded-full border-[18px] border-secondary-foreground/15 transition-transform duration-700 group-hover:scale-150" data-oid="4bd5299eb8" />
            <ShoppingBag className="relative h-10 w-10 text-secondary-foreground" data-oid="68e098645a" />
            <div className="relative" data-oid="280f1cf725">
              <h3 className="text-secondary-foreground t-h3-lg" data-oid="471ac1dcfb">E-commerce brands</h3>
              <p className="mt-ds-md text-secondary-foreground/80 t-body" data-oid="e607ed94ab">Storefronts, product storytelling and integrations.</p>
            </div>
          </Link>
          <Link to="/solutions" className="group relative flex h-[30rem] w-[80vw] translate-y-ds-xl flex-col justify-between overflow-hidden rounded-[2.5rem] bg-accent p-ds-xl sm:w-[26rem]" data-oid="0fdcdbdb49">
            <span aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-primary transition-transform duration-700 group-hover:translate-y-10" data-oid="67c154e770" />
            <Palette className="relative h-10 w-10 text-secondary" data-oid="0fc117d895" />
            <div className="relative" data-oid="0a184e529d">
              <h3 className="text-accent-foreground t-h3-lg" data-oid="f28a9f6e92">Creative agencies</h3>
              <p className="mt-ds-md text-card/80 t-body" data-oid="f3ecf8c8af">Reliable design-to-code and white-label development.</p>
            </div>
          </Link>
          <Link to="/solutions" className="group flex h-[30rem] w-[80vw] flex-col items-center justify-center gap-ds-lg rounded-[2.5rem] border-2 border-dashed border-foreground/25 p-ds-xl text-center transition-colors hover:border-primary sm:w-[22rem]" data-oid="3b59e07452">
            <span className="flex h-24 w-24 items-center justify-center rounded-full bg-foreground text-card transition-transform duration-500 group-hover:rotate-45 group-hover:bg-primary" data-oid="cca63502aa"><ArrowUpRight className="h-9 w-9" data-oid="ef9e644552" /></span>
            <span className="text-foreground t-h3" data-oid="300f066a36">Explore Solutions</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
