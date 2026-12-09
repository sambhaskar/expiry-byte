import { useEffect, useId, useRef, useState, type ReactNode, type MouseEvent } from "react"
import { animate, motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion"
import { gsap, useScrollScene } from "../lib/gsap"

const ease = [0.16, 1, 0.3, 1] as const

/** Word-by-word rising reveal. Render inside a heading element. */
export function SplitWords({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const words = text.split(" ")
  return (
    <>
      <span className="sr-only" data-oid="947ac7c81e">{text}</span>
      <span aria-hidden="true" data-oid="1955347762">
        {words.map((word, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom" data-oid="9c70245177" data-oid-shared="true">
            <motion.span
              className={`inline-block ${className ?? ""}`}
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.1, ease, delay: delay + i * 0.06 }} data-oid="eaf6d39aed" data-oid-shared="true" data-oid-classname-dynamic="true"
            >
              {word}&nbsp;
            </motion.span>
          </span>
        ))}
      </span>
    </>
  )
}

/** Paragraph whose words fill from faint to solid as it scrolls through the viewport. */
export function ScrollFill({ text, className, controlled = false }: { text: string; className?: string; controlled?: boolean }) {
  const ref = useRef<HTMLParagraphElement>(null)
  useScrollScene(ref, ({ motion: canMove }) => {
    // controlled: the surrounding section animates [data-fill-word] itself (see DetailSection)
    if (!canMove || controlled) return
    gsap.fromTo(
      "[data-fill-word]",
      { opacity: 0.14 },
      { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 82%", end: "bottom 50%", scrub: true } },
    )
  }, [text])
  return (
    <p ref={ref} className={className} data-oid="9030f27e8c" data-oid-component-root="true" data-oid-callsite-editable="true" data-oid-classname-dynamic="true">
      {text.split(" ").map((word, i) => (
        <span key={i} data-fill-word data-oid="61b5cfe7bb" data-oid-shared="true">{word} </span>
      ))}
    </p>
  )
}

/** Element gently follows the cursor while hovered. */
export function Magnetic({ children, strength = 0.25 }: { children: ReactNode; strength?: number }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 180, damping: 16 })
  const sy = useSpring(y, { stiffness: 180, damping: 16 })
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * strength)
    y.set((e.clientY - r.top - r.height / 2) * strength)
  }
  return (
    <motion.div style={{ x: sx, y: sy }} onMouseMove={onMove} onMouseLeave={() => { x.set(0); y.set(0) }} className="inline-block" data-oid="761938d949" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true" data-oid-style-dynamic="x,y">
      {children}
    </motion.div>
  )
}

/** Subtle 3D tilt with a soft blue spotlight that follows the cursor. */
export function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const px = useMotionValue(50)
  const py = useMotionValue(50)
  const srx = useSpring(rx, { stiffness: 150, damping: 20 })
  const sry = useSpring(ry, { stiffness: 150, damping: 20 })
  const glow = useTransform([px, py], ([a, b]) => `radial-gradient(420px circle at ${a}% ${b}%, hsl(230.9 100% 58.4% / 0.1), transparent 60%)`)
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - r.left) / r.width
    const ny = (e.clientY - r.top) / r.height
    ry.set((nx - 0.5) * 6)
    rx.set((0.5 - ny) * 6)
    px.set(nx * 100)
    py.set(ny * 100)
  }
  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={() => { rx.set(0); ry.set(0) }}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1100 }}
      className={`relative h-full ${className ?? ""}`} data-oid="321cbd4685" data-oid-component-root="true" data-oid-text-editable="false" data-oid-style-dynamic="rotateX,rotateY" data-oid-classname-dynamic="true"
    >
      <motion.div aria-hidden="true" style={{ background: glow }} className="pointer-events-none absolute inset-0 z-10 rounded-[inherit]" data-oid="1c340a3d46" data-oid-style-dynamic="background" />
      {children}
    </motion.div>
  )
}

/** Counts up from 0 to `to` when scrolled into view. */
export function CountUp({ to, suffix = "", prefix = "" }: { to: number; suffix?: string; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, { duration: 1.6, ease, onUpdate: (v) => setValue(Math.round(v)) })
    return () => controls.stop()
  }, [inView, to])
  return <span ref={ref} data-oid="8881ca77d9" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-text-editable="false" data-oid-text-source="expression:b4ebfe34d0fa|expression:f32b67c7e263|expression:ec87faca4cba">{prefix}{value}{suffix}</span>
}

/** Thin progress bar at the top of the viewport. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return <motion.div aria-hidden="true" style={{ scaleX }} className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-primary to-secondary" data-oid="e3e9deb3a5" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-style-dynamic="scaleX" />
}

/** Kept for compatibility. */
export function CursorGlow() {
  return null
}

/** Kept for compatibility — subtle column guides. */
export function GridLines() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 mx-auto grid max-w-[1440px] grid-cols-4 px-ds-lg opacity-60 md:grid-cols-12" data-oid="ebaecb220e" data-oid-component-root="true">
      <span className="border-l border-foreground/[0.05]" data-oid="8b5460bba4" />
      <span className="border-l border-foreground/[0.05]" data-oid="b3acb73ae8" />
      <span className="border-l border-foreground/[0.05]" data-oid="3bd1739ce2" />
      <span className="border-x border-foreground/[0.05] md:border-r-0" data-oid="22b78d974b" />
      <span className="hidden border-l border-foreground/[0.05] md:block" data-oid="64c7c65288" />
      <span className="hidden border-l border-foreground/[0.05] md:block" data-oid="10ddd55764" />
      <span className="hidden border-l border-foreground/[0.05] md:block" data-oid="df2a435001" />
      <span className="hidden border-l border-foreground/[0.05] md:block" data-oid="f54af2d6ca" />
      <span className="hidden border-l border-foreground/[0.05] md:block" data-oid="c3a7d7b047" />
      <span className="hidden border-l border-foreground/[0.05] md:block" data-oid="b3e467474e" />
      <span className="hidden border-l border-foreground/[0.05] md:block" data-oid="277c49b467" />
      <span className="hidden border-x border-foreground/[0.05] md:block" data-oid="8414c93f54" />
    </div>
  )
}

/** Soft drifting colour haze for section backgrounds. */
export function Mesh({ intensity = 1 }: { intensity?: number }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden" data-oid="0ba4e1e485" data-oid-component-root="true" data-oid-callsite-editable="true">
      <motion.div
        className="absolute -right-[8%] -top-[30%] h-[70vh] w-[70vh] rounded-full bg-[radial-gradient(closest-side,var(--primary)_25%,transparent_100%)] scale-[1.35]"
        style={{ opacity: 0.2 * intensity }}
        animate={{ x: [0, -80, 0], y: [0, 50, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }} data-oid="3541ae3a53" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-style-dynamic="opacity"
      />
      <motion.div
        className="absolute -left-[10%] bottom-[-35%] h-[55vh] w-[55vh] rounded-full bg-[radial-gradient(closest-side,var(--secondary)_25%,transparent_100%)] scale-[1.35]"
        style={{ opacity: 0.35 * intensity }}
        animate={{ x: [0, 90, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }} data-oid="52dce4b7a1" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-style-dynamic="opacity"
      />
    </div>
  )
}

/** Section label: a soft pill with a pulsing blue signal. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-ds-sm rounded-full border border-foreground/15 bg-card/70 px-ds-md py-ds-xs text-foreground backdrop-blur t-eyebrow" data-oid="2ae5c90f06" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="element:span|expression:42685f11da91">
      <span aria-hidden="true" className="relative flex h-2 w-2" data-oid="53f51544fe" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
        <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-60 motion-reduce:hidden" data-oid="9893d8882d" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
        <span className="relative h-2 w-2 rounded-full bg-primary" data-oid="53c498309e" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
      </span>
      {children}
    </p>
  )
}

/** Rounded image capsule that sits inside a line of display type (decorative). */
export function MediaPill({ src, className }: { src: string; className?: string }) {
  return (
    <span aria-hidden="true" data-pill className={`relative mx-[0.1em] inline-block h-[0.74em] w-[1.8em] overflow-hidden rounded-full bg-primary align-[-0.04em] ${className ?? ""}`} data-oid="796d86c517" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true" data-oid-classname-dynamic="true">
      <img src={src} alt="" onError={(event) => { event.currentTarget.hidden = true }} className="h-full w-full object-cover" data-oid="a0c24ca9b3" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
    </span>
  )
}

/** Circular rotating text badge (decorative). */
export function RotatingBadge({ text, className }: { text: string; className?: string }) {
  const id = `badge-${useId().replace(/:/g, "")}`
  return (
    <svg aria-hidden="true" viewBox="0 0 200 200" className={`animate-[spin_16s_linear_infinite] motion-reduce:animate-none ${className ?? ""}`} data-oid="792e7770d7" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true" data-oid-classname-dynamic="true">
      <defs>
        <path id={id} d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
      </defs>
      <text fill="currentColor" fontSize="15" letterSpacing="4.6">
        <textPath href={`#${id}`}>{text}</textPath>
      </text>
    </svg>
  )
}

/** Photo that follows the pointer while a list row is hovered (desktop with a mouse only). */
export function CursorPreview({ images, active }: { images: string[]; active: number | null }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 180, damping: 22 })
  const sy = useSpring(y, { stiffness: 180, damping: 22 })

  useEffect(() => {
    const move = (event: PointerEvent) => { x.set(event.clientX); y.set(event.clientY) }
    window.addEventListener("pointermove", move, { passive: true })
    return () => window.removeEventListener("pointermove", move)
  }, [x, y])

  return (
    <motion.div aria-hidden="true" style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[40] hidden lg:block">
      <motion.div
        initial={false}
        animate={{ scale: active === null ? 0 : 1, rotate: active === null ? -8 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        className="relative -ml-[11rem] -mt-[8rem] h-[16rem] w-[22rem] overflow-hidden rounded-[2rem] bg-primary shadow-[0_40px_80px_-30px_hsl(231.4_51.2%_8%/0.5)]"
      >
        {images.map((src, i) => (
          <img key={src} src={src} alt="" loading="lazy" data-active={active === i} onError={(event) => { event.currentTarget.hidden = true }} className="absolute inset-0 h-full w-full scale-110 object-cover opacity-0 transition-all duration-500 data-[active=true]:scale-100 data-[active=true]:opacity-100" />
        ))}
      </motion.div>
    </motion.div>
  )
}
