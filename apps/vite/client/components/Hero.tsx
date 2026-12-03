import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { ArrowDown, ArrowUpRight } from "lucide-react"

const ease = [0.16, 1, 0.3, 1] as const
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.45 } } }
const line = { hidden: { y: "110%", rotate: 3 }, visible: { y: "0%", rotate: 0, transition: { duration: 1.1, ease } } }
const fade = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease } } }
const pill = { hidden: { width: 0, opacity: 0 }, visible: { width: "auto", opacity: 1, transition: { duration: 1, ease, delay: 0.5 } } }

const CELLS = Array.from({ length: 24 * 12 }, (_, i) => i)

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden pt-[8rem]" data-oid="ec1eab6a74" data-oid-component-root="true">
      {/* Interactive byte grid — cells light up as the cursor passes */}
      <div aria-hidden="true" className="absolute inset-0 grid grid-cols-[repeat(24,minmax(0,1fr))] grid-rows-[repeat(12,minmax(0,1fr))]" data-oid="01a77e43b2">
        {CELLS.map((i) => (
          <div
            key={i}
            data-lime={i % 7 === 3}
            className="border-b border-r border-border/40 transition-colors duration-[1400ms] hover:bg-primary hover:duration-0 data-[lime=true]:hover:bg-secondary" data-oid="5e426f6d01" data-oid-shared="true" data-oid-instance-targetable="true"
          />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(228_100%_98%/0.92)_25%,hsl(228_100%_98%/0.4)_60%,transparent_85%)]" data-oid="4ab69f9ce5" />

      <motion.div variants={stagger} initial="hidden" animate="visible" className="pointer-events-none relative mx-auto flex w-full max-w-[1680px] flex-1 flex-col px-ds-lg md:px-ds-2xl" data-oid="71e5dea7d5">
        <motion.div variants={fade} className="flex justify-center" data-oid="124684c0e1">
          <p className="type-label inline-flex items-center gap-ds-sm rounded-full border border-border bg-card px-ds-md py-ds-sm text-muted-foreground" data-oid="37f57f3ee7">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" data-oid="88fe0a8438" />
            WEB • MOTION • APPS • AI
          </p>
        </motion.div>

        <h1 className="mt-ds-xl text-center" data-oid="68377df4ae">
          <span className="type-display block text-6xl text-foreground md:text-8xl xl:text-[10.5rem]" data-oid="c531885cba">
          <span className="block overflow-hidden pb-ds-xs" data-oid="5e2d146a00">
            <motion.span variants={line} className="block origin-left" data-oid="05b698cad9"><span data-oid="4d29a0dc4b">Websites that</span></motion.span>
          </span>
          <span className="flex items-center justify-center gap-ds-md overflow-hidden pb-ds-xs" data-oid="5b803bb60a">
            <motion.span variants={pill} className="hidden overflow-hidden md:block" data-oid="11e9b523a0">
              <span className="flex h-[0.72em] w-[1.6em] items-center justify-center rounded-full bg-secondary" data-oid="97ebf2e1e2">
                <ArrowUpRight className="h-[0.5em] w-[0.5em] animate-pulse text-foreground" data-oid="f8cfa03682" />
              </span>
            </motion.span>
            <motion.span variants={line} className="block origin-left" data-oid="41e49b49f9"><span data-oid="5b03574792">move people.</span></motion.span>
          </span>
          </span>
          <motion.span variants={fade} className="mt-ds-md block" data-oid="7cc64c15e3">
          <span className="type-heading block text-3xl text-foreground md:text-5xl" data-oid="259dd539bb">
            <span className="text-primary" data-oid="c14a60a2f3">Technology</span> that moves <span className="relative isolate inline-block" data-oid="a2e2d42779"><span className="pointer-events-none absolute inset-x-[-6px] bottom-[8%] -z-10 h-[40%] -rotate-1 bg-secondary" data-oid="f26b0ad754" />businesses.</span>
          </span>
          </motion.span>
        </h1>

        <motion.div variants={fade} className="mt-auto grid items-end gap-ds-xl pb-ds-xl pt-ds-2xl lg:grid-cols-[1fr_auto_1fr]" data-oid="d1c3ab006a">
          <p className="type-body max-w-[520px] rounded-lg bg-card/80 p-ds-lg text-muted-foreground backdrop-blur" data-oid="35848b5e42">
            We design and develop high-performance websites, interactive digital experiences, custom web applications and AI-powered workflows. From a strong first impression to the systems behind your business, we build digital products made to work in the real world.
          </p>
          <div className="pointer-events-auto hidden flex-col items-center gap-ds-sm lg:flex" data-oid="af0198822c">
            <a href="#growth" aria-label="Scroll down" className="flex h-14 w-9 justify-center rounded-full border-2 border-foreground pt-ds-sm transition-colors hover:bg-secondary" data-oid="58a40a4c2e">
              <ArrowDown className="h-4 w-4 animate-bounce" data-oid="0794089001" />
            </a>
          </div>
          <div className="pointer-events-auto flex flex-wrap items-center gap-ds-sm lg:justify-end" data-oid="423173fc4f">
            <Link to="/services" className="ds-button group h-14 rounded-full bg-foreground px-ds-xl text-card hover:bg-primary" data-oid="068452cd10">
              Explore Our Services
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" data-oid="5f4bdc1ba3" />
            </Link>
            <Link to="/contact" className="ds-button group h-14 rounded-full border-foreground bg-card px-ds-lg text-foreground hover:bg-secondary" data-oid="2b49801b8c">
              Start a Project
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" data-oid="6c5ff6995e" />
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
