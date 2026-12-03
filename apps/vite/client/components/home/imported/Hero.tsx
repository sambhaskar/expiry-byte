import type { MouseEvent } from "react"
import { Link } from "react-router-dom"
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion"
import { ArrowRight, Bot, Check, Code2, LayoutDashboard, Sparkles } from "lucide-react"

const ease = [0.16, 1, 0.3, 1] as const

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.35 } },
}

const lineUp = {
  hidden: { y: "115%", rotate: 4 },
  visible: { y: "0%", rotate: 0, transition: { duration: 1.1, ease } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
}

const popIn = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.9, ease } },
}

export function Hero() {
  const reducedMotion = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 80, damping: 20 })
  const sy = useSpring(my, { stiffness: 80, damping: 20 })
  const nearX = useTransform(sx, (v) => v * 40)
  const nearY = useTransform(sy, (v) => v * 40)
  const farX = useTransform(sx, (v) => v * -24)
  const farY = useTransform(sy, (v) => v * -24)

  function handleMove(e: MouseEvent<HTMLElement>) {
    if (reducedMotion) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  return (
    <section
      onMouseMove={handleMove}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-ds-lg pb-ds-2xl pt-[160px]" data-oid="49f061745f" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:96px_96px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" data-oid="592c389ace" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/60 blur-[120px]" data-oid="f44ab6b507" />

      <motion.div style={{ x: farX, y: farY }} className="pointer-events-none absolute left-[8%] top-[24%] hidden xl:block" data-oid="4ce871d9f1" data-oid-style-dynamic="x,y">
        <motion.div initial={reducedMotion ? false : "hidden"} animate="visible" variants={popIn} transition={{ delay: 1.1 }} data-oid="0d2a343561">
          <div className="flex -rotate-6 items-center gap-ds-sm rounded-md bg-primary px-ds-md py-ds-md text-primary-foreground shadow-2xl" data-oid="d1dd79843d">
            <Code2 className="h-6 w-6" aria-hidden="true" data-oid="4d4252b7cc" />
            <span className="type-label" data-oid="14b7ca3601">Websites</span>
          </div>
        </motion.div>
      </motion.div>
      <motion.div style={{ x: nearX, y: nearY }} className="pointer-events-none absolute bottom-[26%] left-[12%] hidden xl:block" data-oid="b2f962d426" data-oid-style-dynamic="x,y">
        <motion.div initial={reducedMotion ? false : "hidden"} animate="visible" variants={popIn} transition={{ delay: 1.25 }} data-oid="71befbaf47">
          <div className="flex rotate-3 items-center gap-ds-sm rounded-md bg-secondary px-ds-md py-ds-md text-secondary-foreground shadow-2xl" data-oid="015bd112cb">
            <Sparkles className="h-6 w-6" aria-hidden="true" data-oid="c447a3c724" />
            <span className="type-label" data-oid="7399b67da5">Experiences</span>
          </div>
        </motion.div>
      </motion.div>
      <motion.div style={{ x: nearX, y: nearY }} className="pointer-events-none absolute right-[9%] top-[22%] hidden xl:block" data-oid="6f8a535325" data-oid-style-dynamic="x,y">
        <motion.div initial={reducedMotion ? false : "hidden"} animate="visible" variants={popIn} transition={{ delay: 1.4 }} data-oid="52d56ccfa7">
          <div className="flex rotate-6 items-center gap-ds-sm rounded-md border border-border bg-background px-ds-md py-ds-md text-foreground shadow-2xl" data-oid="bf2fc6348e">
            <LayoutDashboard className="h-6 w-6 text-primary" aria-hidden="true" data-oid="2b49801b8c" />
            <span className="type-label" data-oid="c2b138756f">Applications</span>
          </div>
        </motion.div>
      </motion.div>
      <motion.div style={{ x: farX, y: farY }} className="pointer-events-none absolute bottom-[28%] right-[13%] hidden xl:block" data-oid="29ac06e2e1" data-oid-style-dynamic="x,y">
        <motion.div initial={reducedMotion ? false : "hidden"} animate="visible" variants={popIn} transition={{ delay: 1.55 }} data-oid="328d0c1056">
          <div className="flex -rotate-3 items-center gap-ds-sm rounded-md bg-foreground px-ds-md py-ds-md text-background shadow-2xl" data-oid="7d9c740d3c">
            <Bot className="h-6 w-6 text-secondary" aria-hidden="true" data-oid="6511de2292" />
            <span className="type-label" data-oid="59e85f5612">Intelligence</span>
          </div>
        </motion.div>
      </motion.div>

      <motion.div initial={reducedMotion ? false : "hidden"} animate="visible" variants={stagger} className="relative flex max-w-[1200px] flex-col items-center text-center" data-oid="0a2d8a079b">
        <motion.div variants={fadeUp} data-oid="3570b24fdc">
          <p className="flex items-center gap-ds-sm rounded-full border border-border bg-background px-ds-md py-ds-sm type-caption font-bold uppercase text-foreground" data-oid="a10a42d230">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" aria-hidden="true" data-oid="1c54e968bf" />
            Web • Motion • Apps • AI
          </p>
        </motion.div>

        <h1 className="type-display mt-ds-xl text-6xl text-foreground md:text-8xl xl:text-display" data-oid="ff9880aaba">
          <span className="block overflow-hidden pb-[0.08em]" data-oid="69ae9f5bea">
            <motion.span className="block" variants={lineUp} data-oid="c75d753159">
              <span className="block" data-oid="0e5eec3d2b">Your business.</span>
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.08em]" data-oid="0a81492c96">
            <motion.span className="block" variants={lineUp} data-oid="5917c853c2">
              <span className="relative inline-block" data-oid="a7ecff7180">
                <span className="relative z-10" data-oid="05d8719bc9">Better</span>
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-x-[-0.08em] bottom-[0.08em] top-[0.18em] -z-0 block origin-left bg-secondary"
                  initial={reducedMotion ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 1.2, ease }} data-oid="2e7c8c6e95"
                />
              </span>
              <span data-oid="94a1a47cd9"> online.</span>
            </motion.span>
          </span>
        </h1>

        <motion.div variants={fadeUp} data-oid="50981e4bfd">
          <p className="mt-ds-lg font-heading text-3xl font-bold tracking-[-0.035em] text-primary md:text-5xl" data-oid="a279b61c9b">Websites. Web apps. Practical AI.</p>
        </motion.div>

        <motion.div variants={fadeUp} data-oid="f707212103">
          <p className="mt-ds-xl max-w-2xl font-body text-lg leading-[1.75] text-muted-foreground" data-oid="79273afe53">
            Turn your next idea into a website people can use, a web app that simplifies work or an AI workflow that saves your team time. Experibyte brings design and development together, from the first conversation to launch.
          </p>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-ds-xl flex flex-wrap items-center justify-center gap-ds-md" data-oid="9b502a49e0">
          <Link to="/services" className="ds-button ds-button-primary group gap-ds-md rounded-full px-ds-lg py-ds-md text-base" data-oid="fe1e817e86">
            Explore Our Services
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" data-oid="3ab08aa18d" />
          </Link>
          <Link to="/contact" className="ds-button ds-button-secondary rounded-full px-ds-lg py-ds-md text-base" data-oid="88044e7983">
            Start a Project
          </Link>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-ds-xl" data-oid="e4bd20edb5">
          <ul className="flex flex-wrap justify-center gap-ds-sm" data-oid="c371a0578a">
            <li className="flex items-center gap-ds-sm rounded-full bg-muted px-ds-md py-ds-sm font-body text-sm font-medium text-foreground" data-oid="3ed7ecb35d">
              <Check className="h-4 w-4 text-primary" aria-hidden="true" data-oid="921fbe84d3" />
              Pixel-perfect, mobile-first &amp; responsive
            </li>
            <li className="flex items-center gap-ds-sm rounded-full bg-muted px-ds-md py-ds-sm font-body text-sm font-medium text-foreground" data-oid="cd2ea8ef85">
              <Check className="h-4 w-4 text-primary" aria-hidden="true" data-oid="1581331413" />
              Basic SEO setup with every website
            </li>
            <li className="flex items-center gap-ds-sm rounded-full bg-muted px-ds-md py-ds-sm font-body text-sm font-medium text-foreground" data-oid="d21e583383">
              <Check className="h-4 w-4 text-primary" aria-hidden="true" data-oid="128393171c" />
              No hidden costs: price agreed before we start
            </li>
          </ul>
        </motion.div>
      </motion.div>

      <motion.div
        className="pointer-events-none absolute bottom-ds-lg left-1/2 -translate-x-1/2"
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }} data-oid="f3ab7a1e23"
      >
        <motion.div
          className="h-12 w-[2px] origin-top bg-foreground"
          animate={reducedMotion ? { scaleY: 1 } : { scaleY: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease }} data-oid="7b27c8386e"
        />
      </motion.div>
    </section>
  )
}


