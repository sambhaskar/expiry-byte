import { motion, useScroll, useSpring, useTransform } from "framer-motion"
import { Link } from "react-router-dom"
import { useRef } from "react"
import { ArrowUpRight, Bot, Globe, LayoutDashboard, Sparkles } from "lucide-react"

export function HorizontalServices() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })
  const x = useTransform(smooth, [0, 1], ["0vw", "-262vw"])

  return (
    <section ref={ref} className="relative h-[420vh] bg-background" data-oid="e534659c50" data-oid-component-root="true">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden" data-oid="154b3642c9">
        <div className="mx-auto mb-ds-lg flex w-full max-w-[1680px] items-center justify-between px-ds-lg md:px-ds-2xl" data-oid="e583632e0b">
          <p className="type-label text-primary" data-oid="a2a3de6d11">DESIGN. DEVELOP. EVOLVE.</p>
          <div className="h-[3px] w-[30vw] overflow-hidden rounded-full bg-border" data-oid="96fdadcd74">
            <motion.div style={{ scaleX: smooth }} className="h-full origin-left bg-primary" data-oid="0930321e3e" data-oid-style-dynamic="scaleX" />
          </div>
        </div>

        <motion.div style={{ x }} className="flex w-max gap-[2vw] pl-[3vw]" data-oid="2a991c11a9" data-oid-style-dynamic="x">
          <article className="flex h-[68vh] w-[70vw] flex-col justify-between rounded-xl border border-border bg-card p-ds-2xl" data-oid="b6bad8e764">
            <h2 className="type-display text-6xl text-foreground md:text-8xl" data-oid="280166623d">One technology partner. <span className="text-primary" data-oid="86f9d3c65e">Multiple possibilities.</span></h2>
            <div className="flex flex-wrap items-end justify-between gap-ds-xl" data-oid="4ffbc65e1e">
              <p className="type-body max-w-[560px] text-lg text-muted-foreground" data-oid="772caf52ba">
                A website is only one part of your digital business. Experibyte connects design, development, interaction and automation to create cohesive experiences that are practical to manage and ready to evolve.
              </p>
              <Link to="/services" className="ds-button ds-button-primary group h-14 rounded-full px-ds-xl" data-oid="9cbc1e7928">
                View All Services
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" data-oid="6ac2014769" />
              </Link>
            </div>
          </article>

          <article className="group relative flex h-[68vh] w-[70vw] flex-col justify-between overflow-hidden rounded-xl bg-primary p-ds-2xl" data-oid="679d3a3eb2">
            <div className="pointer-events-none absolute -right-[10%] -top-[30%] h-[80vh] w-[80vh] rounded-full border-[60px] border-primary-foreground/10 transition-transform duration-1000 group-hover:scale-110" data-oid="62c344e9a8" />
            <div className="relative flex items-start justify-between" data-oid="82e1f38816">
              <span className="type-label text-secondary" data-oid="ace5ad9599">01 / 04</span>
              <Globe className="h-14 w-14 text-secondary transition-transform duration-1000 group-hover:rotate-180" data-oid="76d6e6e2e5" />
            </div>
            <div className="relative" data-oid="58ace63380">
              <h3 className="font-heading text-[8rem] font-extrabold leading-[0.85] tracking-[-0.05em] text-primary-foreground xl:text-[12rem]" data-oid="caa2c706ab">Websites</h3>
              <p className="type-body mt-ds-lg max-w-[520px] text-xl text-primary-foreground/85" data-oid="3e40eb172a">Responsive business sites, landing pages and content-led platforms.</p>
            </div>
          </article>

          <article className="group relative flex h-[68vh] w-[70vw] flex-col justify-between overflow-hidden rounded-xl bg-secondary p-ds-2xl" data-oid="071e6dc7c6">
            <div className="pointer-events-none absolute bottom-[-20%] right-[8%] h-[50vh] w-[50vh] rotate-12 rounded-xl bg-foreground/10 transition-transform duration-1000 group-hover:rotate-45" data-oid="e595053b81" />
            <div className="relative flex items-start justify-between" data-oid="1db5eea03d">
              <span className="type-label text-foreground" data-oid="05be3f2c5f">02 / 04</span>
              <Sparkles className="h-14 w-14 text-foreground transition-transform duration-700 group-hover:scale-125" data-oid="0ecd440768" />
            </div>
            <div className="relative" data-oid="53a6192c7f">
              <h3 className="font-heading text-[8rem] font-extrabold leading-[0.85] tracking-[-0.05em] text-foreground xl:text-[12rem]" data-oid="c2f9000fcd">Experiences</h3>
              <p className="type-body mt-ds-lg max-w-[520px] text-xl text-foreground/80" data-oid="3f71294097">Scroll-driven stories, immersive interfaces and purposeful motion.</p>
            </div>
          </article>

          <article className="group relative flex h-[68vh] w-[70vw] flex-col justify-between overflow-hidden rounded-xl bg-accent p-ds-2xl" data-oid="742856bd34">
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,hsl(0_0%_100%/0.06)_1px,transparent_1px),linear-gradient(to_bottom,hsl(0_0%_100%/0.06)_1px,transparent_1px)] bg-[size:64px_64px]" data-oid="f744de6e76" />
            <div className="relative flex items-start justify-between" data-oid="3c49297884">
              <span className="type-label text-secondary" data-oid="067baa364e">03 / 04</span>
              <LayoutDashboard className="h-14 w-14 text-secondary" data-oid="9c2d831bd1" />
            </div>
            <div className="relative" data-oid="17d114264a">
              <h3 className="font-heading text-[8rem] font-extrabold leading-[0.85] tracking-[-0.05em] text-card xl:text-[12rem]" data-oid="96b7b46d32">Applications</h3>
              <p className="type-body mt-ds-lg max-w-[520px] text-xl text-border" data-oid="41f0cd6a7d">Portals, dashboards, booking systems and custom workflows.</p>
            </div>
          </article>

          <article className="group relative flex h-[68vh] w-[70vw] flex-col justify-between overflow-hidden rounded-xl border-2 border-foreground bg-card p-ds-2xl" data-oid="8d59e002f3">
            <div className="pointer-events-none absolute -bottom-[25%] -right-[5%] h-[60vh] w-[60vh] rounded-full bg-primary/20 blur-[80px] transition-transform duration-1000 group-hover:scale-125" data-oid="f9249e28d3" />
            <div className="relative flex items-start justify-between" data-oid="e55405550f">
              <span className="type-label text-primary" data-oid="84bd43216f">04 / 04</span>
              <Bot className="h-14 w-14 text-primary" data-oid="0a17269c30" />
            </div>
            <div className="relative" data-oid="64b531f428">
              <h3 className="font-heading text-[8rem] font-extrabold leading-[0.85] tracking-[-0.05em] text-foreground xl:text-[12rem]" data-oid="cb59cd21f2">Intelligence</h3>
              <p className="type-body mt-ds-lg max-w-[520px] text-xl text-muted-foreground" data-oid="11aeb55163">AI assistants and automations integrated into existing business processes.</p>
            </div>
          </article>
        </motion.div>
      </div>
    </section>
  )
}
