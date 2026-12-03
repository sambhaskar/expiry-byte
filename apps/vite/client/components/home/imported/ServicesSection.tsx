import { useState } from "react"
import { Link } from "react-router-dom"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowRight, Bot, Code2, LayoutDashboard, Sparkles } from "lucide-react"
import { Reveal } from "./Reveal"

const ease = [0.16, 1, 0.3, 1] as const

const services = [
  {
    id: "websites",
    title: "Websites",
    description: "Responsive business sites, landing pages and content-led platforms.",
    panelClassName: "bg-primary text-primary-foreground",
    Icon: Code2,
  },
  {
    id: "experiences",
    title: "Experiences",
    description: "Scroll-driven stories, immersive interfaces and purposeful motion.",
    panelClassName: "bg-secondary text-secondary-foreground",
    Icon: Sparkles,
  },
  {
    id: "applications",
    title: "Applications",
    description: "Portals, dashboards, booking systems and custom workflows.",
    panelClassName: "bg-foreground text-background",
    Icon: LayoutDashboard,
  },
  {
    id: "intelligence",
    title: "Intelligence",
    description: "AI assistants and automations integrated into existing business processes.",
    panelClassName: "bg-accent text-accent-foreground",
    Icon: Bot,
  },
]

export function ServicesSection() {
  const reducedMotion = useReducedMotion()
  const [active, setActive] = useState(0)
  const current = services[active]
  const Icon = current.Icon

  return (
    <section id="services" className="relative overflow-hidden bg-muted py-ds-3xl" data-oid="3b587fea36" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto grid max-w-[1600px] gap-ds-2xl px-ds-lg lg:grid-cols-[1fr_1.25fr] lg:px-ds-2xl" data-oid="37a413990f">
        <div className="flex flex-col" data-oid="b07d314658">
          <Reveal>
            <p className="type-caption font-bold uppercase text-primary" data-oid="c6504e4f8d">Design. Develop. Evolve.</p>
            <h2 className="type-heading mt-ds-lg text-5xl text-foreground lg:text-heading" data-oid="9e63997f7d">One technology partner. Multiple possibilities.</h2>
            <p className="mt-ds-lg max-w-xl text-lg leading-[1.75] text-muted-foreground" data-oid="e42e053df2">
              A website is only one part of your digital business. Experibyte connects design, development, interaction and automation to create cohesive experiences that are practical to manage and ready to evolve.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-ds-xl">
            <div role="tablist" aria-label="Services" aria-orientation="vertical" className="ds-tab-list flex flex-col items-stretch gap-ds-xs border-0 bg-transparent p-0" data-oid="f727a3cd2c">
              {services.map((s, index) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  id={`home-service-tab-${s.id}`}
                  aria-controls="home-service-panel"
                  tabIndex={active === index ? 0 : -1}
                  aria-selected={active === index}
                  onKeyDown={(event) => {
                    const offsets: Record<string, number> = { ArrowDown: 1, ArrowUp: -1 }
                    if (!(event.key in offsets) && event.key !== "Home" && event.key !== "End") return
                    event.preventDefault()
                    const next = event.key === "Home" ? 0 : event.key === "End" ? services.length - 1 : (index + offsets[event.key] + services.length) % services.length
                    setActive(next)
                    document.getElementById(`home-service-tab-${services[next].id}`)?.focus()
                  }}
                  onClick={() => setActive(index)}
                  onMouseEnter={() => setActive(index)}
                  className="ds-tab group flex items-center justify-between rounded-md px-ds-lg py-ds-md text-left font-heading text-3xl font-bold tracking-[-0.035em] text-muted-foreground transition-all hover:bg-background aria-selected:bg-background aria-selected:text-foreground aria-selected:shadow-[0_20px_50px_-30px_hsl(231.4_51.2%_8%/0.4)] lg:text-5xl" data-oid="ac2622e860" data-oid-shared="true" data-oid-instance-targetable="true"
                >
                  <span data-oid="5486a802e6" data-oid-shared="true" data-oid-instance-targetable="true">{s.title}</span>
                  <span className="type-label text-muted-foreground group-aria-selected:text-primary" data-oid="da983fe360" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="text|expression:e0eb03ee3065">0{index + 1}</span>
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2} className="mt-ds-xl">
            <Link to="/services" className="ds-button ds-button-secondary group gap-ds-sm rounded-full px-ds-lg py-ds-md" data-oid="85c7f82b59">
              View All Services
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" data-oid="6c75fcbdeb" />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={0.25} className="relative min-h-[620px] lg:sticky lg:top-[120px] lg:self-start">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              role="tabpanel"
              id="home-service-panel"
              aria-labelledby={`home-service-tab-${current.id}`}
              tabIndex={0}
              initial={reducedMotion ? false : { opacity: 0, clipPath: "inset(0 0 100% 0 round 24px)" }}
              animate={{ opacity: 1, clipPath: "inset(0 0 0% 0 round 24px)" }}
              exit={{ opacity: 0, clipPath: "inset(100% 0 0 0 round 24px)" }}
              transition={{ duration: reducedMotion ? 0 : 0.6, ease }}
              className={`relative flex min-h-[620px] flex-col justify-between overflow-hidden rounded-xl p-ds-xl ${current.panelClassName}`} data-oid="350d3ef540" data-oid-classname-dynamic="true"
            >
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full border-[56px] border-current opacity-10"
                initial={{ scale: 0.4, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 1, ease }} data-oid="082f295482"
              />
              <div className="relative flex items-start justify-between" data-oid="e824f10016">
                <span className="font-heading text-[160px] font-extrabold leading-none tracking-[-0.05em] opacity-20" data-oid="4f06ee75a1" data-oid-text-editable="false" data-oid-text-source="text|expression:e6318a9265e9">0{active + 1}</span>
                <motion.div initial={{ rotate: -90, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ duration: 0.7, delay: 0.15, ease }} data-oid="a82067495a">
                  <Icon className="h-16 w-16" aria-hidden="true" />
                </motion.div>
              </div>
              <motion.div className="relative" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, delay: 0.2, ease }} data-oid="5c386fb8ac">
                <h3 className="type-display text-6xl lg:text-8xl" data-oid="be5678f115">{current.title}</h3>
                <p className="mt-ds-md max-w-lg text-xl leading-[1.6] opacity-80" data-oid="892a1565f2">{current.description}</p>
                <Link to="/contact" className="group mt-ds-xl inline-flex items-center gap-ds-sm border-b-2 border-current pb-ds-xs type-label" data-oid="5a0149fb34">
                  Start a Project
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" data-oid="d4de5635e8" />
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}
