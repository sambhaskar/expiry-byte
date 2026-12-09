import { useRef, type ReactNode } from "react"
import { motion } from "framer-motion"
import { Eyebrow, Mesh, RotatingBadge, SplitWords } from "./fx"
import { gsap, useScrollScene } from "../lib/gsap"

const ease = [0.16, 1, 0.3, 1] as const

export function PageHero({
  eyebrow,
  title,
  accent,
  intro,
  image,
  imageAlt = "",
  children,
}: {
  eyebrow: string
  title: string
  accent?: string
  intro: string
  image?: string
  imageAlt?: string
  children?: ReactNode
}) {
  const ref = useRef<HTMLElement>(null)

  useScrollScene(ref, ({ motion: canMove }) => {
    if (!canMove || !image) return
    // The image capsule widens into a full panel as it scrolls into view
    gsap.fromTo(
      "[data-hero-media]",
      { width: "46%", borderRadius: "999px" },
      { width: "100%", borderRadius: "40px", ease: "none", scrollTrigger: { trigger: "[data-hero-media]", start: "top 95%", end: "top 20%", scrub: 0.6 } },
    )
    gsap.fromTo(
      "[data-hero-img]",
      { scale: 1.25 },
      { scale: 1, ease: "none", scrollTrigger: { trigger: "[data-hero-media]", start: "top bottom", end: "bottom top", scrub: true } },
    )
  }, [image])

  return (
    <section ref={ref} className="relative z-10 overflow-hidden pb-ds-3xl pt-[9.5rem]" data-oid="2f879fe921" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true" data-oid-text-editable="false">
      <Mesh />
      <div className="relative mx-auto max-w-[1600px] px-ds-lg" data-oid="85410a2799" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} data-oid="51acdb766c" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          <Eyebrow>{eyebrow}</Eyebrow>
        </motion.div>
        <h1 className={`mt-ds-xl max-w-[1400px] text-foreground t-h1 t-h1--sentence`} data-oid="760320a799" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false">
          <SplitWords text={title} delay={0.15} />
          {accent && <span className="block"><SplitWords text={accent} delay={0.15 + title.split(" ").length * 0.06} className="text-primary" /></span>}
        </h1>
        <div className="mt-[20px] grid items-end gap-ds-xl md:mt-ds-xl md:grid-cols-12" data-oid="8e374f1226" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          <div className="hidden md:col-span-4 md:block" data-oid="ba8cb7386e" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
            <RotatingBadge text="experibyte • move people • move business • " className="h-32 w-32 text-foreground" />
          </div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.6 }} className="md:col-span-7 md:col-start-6" data-oid="b61ce6108c" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="element:p|expression:6f66ef5fb22d">
            <p className="text-muted-foreground t-lede" data-oid="312042c6c2" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{intro}</p>
            {children && <div className="mt-ds-xl flex flex-wrap items-center gap-ds-sm" data-oid="b88966697a" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{children}</div>}
          </motion.div>
        </div>
      </div>

      {image && (
        <div className="relative mx-auto mt-ds-2xl flex max-w-[1600px] justify-center px-ds-lg" data-oid="6ed131f12b" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          <div data-hero-media className="relative h-[46vh] w-full overflow-hidden rounded-[40px] bg-muted md:h-[68vh]" data-oid="2f45de1c01" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
            <img data-hero-img src={image} alt={imageAlt} onError={(event) => { event.currentTarget.hidden = true }} className="h-full w-full object-cover" data-oid="117503c815" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
          </div>
        </div>
      )}
    </section>
  )
}
