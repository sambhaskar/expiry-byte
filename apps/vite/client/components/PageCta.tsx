import { useRef, type ReactNode } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Magnetic, RotatingBadge } from "./fx"
import { gsap, useScrollScene } from "../lib/gsap"

export type CtaVariant = "orb" | "split" | "blue" | "ink" | "lime" | "steps" | "editorial" | "terminal" | "stack" | "band" | "letter"

type Props = {
  eyebrow?: string
  title: string
  text: string
  cta: string
  to?: string
  extra?: ReactNode
  /** Each page picks its own closing layout. */
  variant?: CtaVariant
}

/** Closing call-to-action. Every page uses a different `variant` so endings never repeat. */
export function PageCta({ eyebrow, title, text, cta, to = "/contact", extra, variant = "orb" }: Props) {
  const ref = useRef<HTMLElement>(null)

  useScrollScene(ref, ({ motion: canMove }) => {
    if (!canMove || !ref.current) return
    gsap.fromTo("[data-cta-title]", { yPercent: 30, opacity: 0.2 }, { yPercent: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 85%", end: "top 30%", scrub: 0.6 } })
    if (variant === "orb") {
      gsap.fromTo("[data-cta-orb]", { scale: 0.4 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "center center", scrub: true } })
    }
  }, [variant])

  const extras = extra ? <div className="flex flex-wrap items-center gap-ds-md" data-oid="abdf95589d" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{extra}</div> : null

  /* About — split editorial layout with quick facts */
  if (variant === "split") {
    return (
      <section ref={ref} className="relative z-10 overflow-hidden border-t border-border bg-card py-ds-3xl" data-oid="36efb92196" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true">
        <div className="mx-auto grid max-w-[1440px] gap-[20px] px-ds-lg lg:grid-cols-12 lg:items-end lg:gap-ds-2xl" data-oid="3cc8a35349" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          <div className="lg:col-span-7" data-oid="0ba85b099a" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="expression:17fa70d0514e|element:h2">
            {eyebrow && <p className="text-primary t-eyebrow" data-oid="7c1daa7ff0" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{eyebrow}</p>}
            <h2 data-cta-title className="mt-ds-lg text-foreground t-cta" data-oid="81701768a0" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{title}</h2>
          </div>
          <div className="flex flex-col items-start gap-ds-lg lg:col-span-4 lg:col-start-9" data-oid="f08dac739d" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false">
            <p className="text-muted-foreground t-lede" data-oid="dda25b56b6" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{text}</p>
            <Link to={to} className="group inline-flex items-center gap-ds-sm rounded-full bg-primary px-ds-lg py-ds-md text-primary-foreground transition-[background-color,color,box-shadow] duration-300 ease-out hover:bg-foreground t-button" data-oid="c7b3d09f05" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false">
              {cta}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5 motion-reduce:transition-none" data-oid="77c742a8a1" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
            </Link>
            {extras}
          </div>
        </div>
        <ul className="mx-auto mt-ds-2xl grid max-w-[1440px] gap-ds-md px-ds-lg sm:grid-cols-3" data-oid="8e3a91a802" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          <li className="border-t border-foreground/15 pt-ds-md text-muted-foreground t-eyebrow" data-oid="f214995cc3" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">Free first conversation</li>
          <li className="border-t border-foreground/15 pt-ds-md text-muted-foreground t-eyebrow" data-oid="0cdfd23cdb" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">Reply within one business day</li>
          <li className="border-t border-foreground/15 pt-ds-md text-muted-foreground t-eyebrow" data-oid="02b9fdb1fe" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">Written quote before we build</li>
        </ul>
      </section>
    )
  }

  /* Services — full-bleed electric blue with a running marquee */
  /* Services — blue close between the pale service list and the ink footer */
  if (variant === "blue") {
    const question = eyebrow ? eyebrow.charAt(0) + eyebrow.slice(1).toLowerCase() : null
    const promises = ["Free first conversation", "Reply within one business day", "Written quote before we build"]
    return (
      <section ref={ref} className="relative z-10 bg-primary py-[clamp(96px,12vw,192px)] text-card">
        <div className="mx-auto max-w-[1440px] px-ds-lg">
          {question && <p className="text-secondary t-lede">{question}</p>}
          <h2 data-cta-title className="mt-ds-md max-w-[1200px] text-card t-cta">{title}</h2>
          <div className="mt-[clamp(48px,6vw,96px)] grid gap-ds-2xl lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <p className="max-w-[560px] text-card/85 t-lede">{text}</p>
              {extras && <div className="mt-ds-lg">{extras}</div>}
            </div>
            <div className="flex flex-col gap-ds-xl lg:col-span-5 lg:col-start-8">
              <Link
                to={to}
                data-cursor="Go"
                className="group inline-flex w-full items-center justify-between gap-ds-lg rounded-full bg-secondary py-ds-sm pl-ds-xl pr-ds-sm text-secondary-foreground transition-colors duration-300 hover:bg-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary sm:w-auto lg:self-start t-button"
              >
                {cta}
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-foreground text-card transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </Link>
              <ul className="flex flex-col gap-ds-sm">
                {promises.map((item) => (
                  <li key={item} className="flex items-center gap-ds-sm text-card t-body">
                    <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-secondary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    )
  }

  /* Service detail — deep ink panel with lime accents */
  if (variant === "ink") {
    return (
      <section ref={ref} className="relative z-10 overflow-hidden bg-accent py-ds-3xl" data-oid="9493f7426b" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true">
        <span aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full border border-accent-foreground/20" data-oid="19146f3cfd" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
        <span aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-[22rem] w-[22rem] rounded-full border border-accent-foreground/30" data-oid="8496098d02" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
        <div className="relative mx-auto max-w-[1440px] px-ds-lg" data-oid="5935de7588" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="expression:747c0abc160b|element:h2|element:div">
          {eyebrow && <p className="text-sm uppercase tracking-[0.2em] text-accent-foreground t-mono" data-oid="800d742075" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="text|expression:c44e12466ad9">/ {eyebrow}</p>}
          <h2 data-cta-title className="mt-ds-lg max-w-[1100px] text-card t-cta" data-oid="82685f8873" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{title}</h2>
          <div className="mt-ds-2xl flex flex-col gap-ds-xl border-t border-card/15 pt-ds-xl md:flex-row md:items-center md:justify-between" data-oid="c61c462a71" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
            <p className="max-w-[620px] text-card/70 t-lede" data-oid="c047cba4b3" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{text}</p>
            <div className="flex flex-wrap items-center gap-ds-md" data-oid="f7d804981f" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false">
              <Link to={to} className="group inline-flex h-16 items-center gap-ds-md rounded-full bg-accent-foreground pl-ds-xl pr-ds-sm text-accent t-button" data-oid="e3bc4dbb82" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="expression:9613c87ef22f|element:span">
                {cta}
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform duration-500 group-hover:rotate-45" data-oid="f86c68be1d" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
                  <ArrowUpRight className="h-5 w-5" data-oid="7843ee91e4" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
                </span>
              </Link>
              {extra}
            </div>
          </div>
        </div>
      </section>
    )
  }

  /* Pricing — big lime card on the pale canvas */
  if (variant === "lime") {
    return (
      <section ref={ref} className="relative z-10 py-ds-3xl" data-oid="83dfb5c830" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true">
        <div className="mx-auto max-w-[1440px] px-ds-lg" data-oid="2914ae2f60" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-secondary p-ds-xl md:p-ds-2xl" data-oid="5c3c8dddf1" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-accent" data-oid="53812dd79b" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
            <div className="relative grid gap-ds-xl lg:grid-cols-12 lg:items-end" data-oid="21ff398aeb" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
              <div className="lg:col-span-8" data-oid="cc92781e05" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="expression:78d76c6350d8|element:h2|element:p">
                {eyebrow && <p className="text-secondary-foreground/70 t-eyebrow" data-oid="c590568466" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{eyebrow}</p>}
                <h2 data-cta-title className="mt-ds-lg text-secondary-foreground t-cta" data-oid="1bcdcebe65" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{title}</h2>
                <p className="mt-ds-lg max-w-[620px] text-secondary-foreground/75 t-lede" data-oid="a90929ed6e" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{text}</p>
              </div>
              <div className="flex flex-col items-start gap-ds-md lg:col-span-4 lg:items-end" data-oid="05bce13af4" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false">
                <Link to={to} className="group inline-flex items-center gap-ds-sm rounded-full bg-accent px-ds-xl py-ds-md text-accent-foreground t-button" data-oid="9a6c8ba058" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false">
                  {cta}
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" data-oid="4365c78939" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
                </Link>
                {extras}
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  /* Solutions — three next steps before the button */
  if (variant === "steps") {
    return (
      <section ref={ref} className="relative z-10 overflow-hidden bg-muted py-ds-3xl" data-oid="3ef23862bc" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true">
        <div className="mx-auto max-w-[1440px] px-ds-lg" data-oid="477201addf" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="expression:32a286245945|element:h2|element:p|element:ol|element:div">
          {eyebrow && <p className="text-primary t-eyebrow" data-oid="fc0ef036ea" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{eyebrow}</p>}
          <h2 data-cta-title className="mt-ds-lg max-w-[1000px] text-foreground t-cta" data-oid="3a462cfa24" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{title}</h2>
          <p className="mt-ds-lg max-w-[640px] text-muted-foreground t-lede" data-oid="5ac690a214" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{text}</p>
          <ol className="mt-ds-2xl grid gap-ds-md md:grid-cols-3" data-oid="99dad48eb9" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
            <li className="rounded-lg bg-card p-ds-xl" data-oid="ec33d1fe1e" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
              <span className="text-primary t-label" data-oid="92abce2ba0" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">01</span>
              <p className="mt-ds-md text-foreground t-statement" data-oid="ad2829c846" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">Share your brief</p>
            </li>
            <li className="rounded-lg bg-card p-ds-xl md:translate-y-ds-lg" data-oid="c93d4487b6" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
              <span className="text-primary t-label" data-oid="9d1e3aa727" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">02</span>
              <p className="mt-ds-md text-foreground t-statement" data-oid="3f37af139e" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">Scope it together</p>
            </li>
            <li className="rounded-lg bg-primary p-ds-xl md:translate-y-ds-xl" data-oid="40296cd961" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
              <span className="text-primary-foreground/80 t-label" data-oid="7d691a3045" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">03</span>
              <p className="mt-ds-md text-primary-foreground t-statement" data-oid="f5e8ebd6df" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">Receive a written quote</p>
            </li>
          </ol>
          <div className="mt-[50px] flex flex-wrap items-center gap-ds-md md:mt-ds-3xl" data-oid="3d87a10912" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false">
            <Link to={to} className="group inline-flex items-center gap-ds-sm rounded-full bg-foreground px-ds-xl py-ds-md text-card transition-[background-color,color,box-shadow] duration-300 ease-out hover:bg-primary focus-visible:bg-primary t-button" data-oid="e239b55c9e" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false">
              {cta}
              <ArrowRight className="h-5 w-5 transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5 motion-reduce:transition-none" data-oid="a734e0e2be" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
            </Link>
            {extra}
          </div>
        </div>
      </section>
    )
  }

  /* Process — the "next step" as a numbered chapter with a full-width link row */
  if (variant === "editorial") {
    return (
      <section ref={ref} className="relative z-10 overflow-hidden py-ds-3xl" data-oid="3dcc95f368" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true">
        <div className="mx-auto max-w-[1440px] px-ds-lg" data-oid="e4f747993c" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          <div className="grid gap-ds-xl border-t-2 border-foreground pt-ds-xl lg:grid-cols-12" data-oid="19fe6499ad" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
            <p aria-hidden="true" className="text-8xl leading-none tracking-[-0.08em] text-primary md:text-[11rem] lg:col-span-4 t-art" data-oid="ba9108499a" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">06</p>
            <div className="lg:col-span-8" data-oid="1fde34428d" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="expression:461f94233c65|element:h2|element:p|expression:d4462a444271">
              {eyebrow && <p className="text-muted-foreground t-eyebrow" data-oid="c84f8bb25b" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{eyebrow}</p>}
              <h2 data-cta-title className="mt-ds-md text-foreground t-cta" data-oid="27b5a1a6a0" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{title}</h2>
              <p className="mt-ds-lg max-w-[640px] text-muted-foreground t-lede" data-oid="c82d1a47c3" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{text}</p>
              {extras && <div className="mt-ds-lg" data-oid="789f0bb3b7" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{extras}</div>}
            </div>
          </div>
          <Link to={to} className="group mt-ds-2xl flex items-center justify-between border-y border-foreground/20 py-ds-lg text-foreground transition-colors hover:text-primary t-h2" data-oid="135029ab9f" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="expression:9613c87ef22f|element:span">
            {cta}
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-foreground text-card transition-all duration-500 group-hover:translate-x-2 group-hover:bg-primary md:h-20 md:w-20" data-oid="b60d784118" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
              <ArrowRight className="h-7 w-7" data-oid="f5458bc15b" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
            </span>
          </Link>
        </div>
      </section>
    )
  }

  /* Technologies — a terminal window */
  if (variant === "terminal") {
    return (
      <section ref={ref} className="relative z-10 overflow-hidden bg-accent py-ds-3xl" data-oid="74568e52bf" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true">
        <div className="mx-auto max-w-[1200px] px-ds-lg" data-oid="99b7edafca" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          <div className="overflow-hidden rounded-lg border border-card/15 bg-card/[0.04]" data-oid="e8e0d940dc" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
            <div className="flex items-center gap-ds-sm border-b border-card/15 px-ds-lg py-ds-md" data-oid="f761ea0549" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
              <span aria-hidden="true" className="h-3 w-3 rounded-full bg-card/25" data-oid="788129102f" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
              <span aria-hidden="true" className="h-3 w-3 rounded-full bg-card/25" data-oid="28e6bf49f3" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
              <span aria-hidden="true" className="h-3 w-3 rounded-full bg-accent-foreground" data-oid="08f3302cc7" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
              <span className="ml-ds-md text-xs text-card/50 t-mono" data-oid="01a35158bc" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">experibyte — new-project</span>
            </div>
            <div className="p-ds-xl md:p-ds-2xl" data-oid="4dffc9cdb5" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
              <p className="text-sm text-accent-foreground t-mono" data-oid="b5ef500a2a" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="text|expression:92075c4cced5">$ experibyte start --project {eyebrow ? `"${eyebrow.toLowerCase()}"` : ""}</p>
              <h2 data-cta-title className="mt-ds-lg text-card t-cta" data-oid="f9c9886bd6" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{title}</h2>
              <p className="mt-ds-lg max-w-[640px] text-base leading-relaxed text-card/65 t-mono" data-oid="6b56f22d87" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="text|expression:372ea08cab33">// {text}</p>
              <div className="mt-ds-xl flex flex-wrap items-center gap-ds-md" data-oid="7fe0600f3f" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false">
                <Link to={to} className="group inline-flex items-center gap-ds-sm rounded-full bg-accent-foreground px-ds-lg py-ds-md text-base text-accent t-mono" data-oid="d9e3e94ada" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="text|expression:9613c87ef22f|element:span">
                  ▸ {cta}
                  <span aria-hidden="true" className="inline-block h-5 w-2 animate-pulse bg-accent" data-oid="23b93c8967" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
                </Link>
                {extra}
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  /* Templates — title beside a fanned stack of colour cards */
  if (variant === "stack") {
    return (
      <section ref={ref} className="relative z-10 overflow-hidden py-ds-3xl" data-oid="2fb18d0f11" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true">
        <div className="mx-auto grid max-w-[1440px] gap-ds-2xl px-ds-lg lg:grid-cols-2 lg:items-center" data-oid="6ff92fa3b8" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          <div data-oid="09788bc00b" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="expression:b4d4fe8ad4d1|element:h2|element:p|expression:f53dac620d95">
            {eyebrow && <p className="text-primary t-eyebrow" data-oid="004c443293" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{eyebrow}</p>}
            <h2 data-cta-title className="mt-ds-lg text-foreground t-cta" data-oid="4f7ee6a6c1" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{title}</h2>
            <p className="mt-ds-lg max-w-[560px] text-muted-foreground t-lede" data-oid="e8879a48b7" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{text}</p>
            {extras && <div className="mt-ds-lg" data-oid="7969608910" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{extras}</div>}
          </div>
          <div className="relative mx-auto h-[24rem] w-full max-w-[28rem]" data-oid="c1ce801c30" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-ds-xl top-0 h-72 -rotate-6 rounded-lg bg-secondary" data-oid="37690feb7a" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-ds-lg top-ds-md h-72 rotate-3 rounded-lg bg-accent" data-oid="b28ec09cad" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
            <Link to={to} className="group absolute inset-x-0 top-ds-xl flex h-72 flex-col justify-between rounded-lg bg-primary p-ds-xl text-primary-foreground shadow-[0_40px_80px_-30px_hsl(230.9_100%_58.4%/0.7)] transition-transform duration-500 hover:-rotate-2" data-oid="48a9fc6fd8" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
              <ArrowUpRight className="h-10 w-10 self-end transition-transform duration-500 group-hover:rotate-45" data-oid="9c8d7514c1" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
              <span className="text-4xl tracking-[-0.04em] t-art" data-oid="d18d3aad10" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{cta}</span>
            </Link>
          </div>
        </div>
      </section>
    )
  }

  /* Insights — compact horizontal band */
  if (variant === "band") {
    return (
      <section ref={ref} className="relative z-10 overflow-hidden py-ds-2xl" data-oid="eb4ec3aa40" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true">
        <div className="mx-auto max-w-[1440px] px-ds-lg" data-oid="3cc3aed7e0" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          <div className="flex flex-col gap-ds-xl rounded-[2rem] border border-border bg-card p-ds-xl md:flex-row md:items-center md:justify-between md:p-ds-2xl" data-oid="f26571870b" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
            <div className="max-w-[820px]" data-oid="71d404a37c" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="expression:9cedb5ffbd6c|element:h2|element:p">
              {eyebrow && <p className="text-primary t-eyebrow" data-oid="8b600224c8" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{eyebrow}</p>}
              <h2 data-cta-title className="mt-ds-md text-foreground t-h2" data-oid="5d27ebe3a0" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{title}</h2>
              <p className="mt-ds-md text-muted-foreground t-lede" data-oid="054f682530" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{text}</p>
            </div>
            <div className="flex shrink-0 flex-col items-start gap-ds-md" data-oid="e5a6260e1f" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false">
              <Link to={to} className="group inline-flex items-center gap-ds-sm rounded-full bg-primary px-ds-xl py-ds-md text-primary-foreground transition-[background-color,color,box-shadow] duration-300 ease-out hover:bg-foreground t-button" data-oid="4381a0a158" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false">
                {cta}
                <ArrowRight className="h-5 w-5 transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5 motion-reduce:transition-none" data-oid="5ca8a5b1b0" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
              </Link>
              {extras}
            </div>
          </div>
        </div>
      </section>
    )
  }

  /* Insight article — a short signed note from the studio */
  if (variant === "letter") {
    return (
      <section ref={ref} className="relative z-10 overflow-hidden bg-muted py-ds-3xl" data-oid="903a89fcac" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true">
        <div className="mx-auto max-w-[860px] px-ds-lg" data-oid="3c589592b4" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          <div className="-rotate-1 rounded-lg border border-border bg-card p-ds-xl shadow-[0_30px_70px_-40px_hsl(231.4_51.2%_8%/0.45)] md:p-ds-2xl" data-oid="c2845d51f6" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground t-mono" data-oid="275a1f16fd" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{eyebrow ?? "A note from the studio"}</p>
            <h2 data-cta-title className="mt-ds-lg text-foreground t-h2" data-oid="e11aa83671" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{title}</h2>
            <p className="mt-ds-lg text-muted-foreground t-lede" data-oid="8cfd04fa13" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{text}</p>
            <p className="mt-ds-xl italic text-foreground t-body" data-oid="ecbf2cb346" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">— The Experibyte team</p>
            <div className="mt-ds-xl flex flex-wrap items-center gap-ds-md border-t border-border pt-ds-lg" data-oid="cf4163177a" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false">
              <Link to={to} className="group inline-flex items-center gap-ds-sm rounded-full bg-foreground px-ds-lg py-ds-md text-card transition-[background-color,color,box-shadow] duration-300 ease-out hover:bg-primary focus-visible:bg-primary t-button" data-oid="07b6bf9fa5" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false">
                {cta}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5 motion-reduce:transition-none" data-oid="78b8414798" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
              </Link>
              {extra}
            </div>
          </div>
        </div>
      </section>
    )
  }

  /* Home — giant type with a spinning circular button */
  return (
    <section ref={ref} className="relative z-10 overflow-hidden py-ds-3xl" data-oid="022338bb6c" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true">
      <div data-cta-orb aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[90vh] w-[90vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,hsl(70.7_100%_56.1%/0.55),hsl(230.9_100%_58.4%/0.18)_45%,transparent_70%)] blur-[40px]" data-oid="6645f7585a" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
      <div className="relative mx-auto max-w-[1600px] px-ds-lg text-center" data-oid="e774012854" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="expression:b3d343fbb17b|element:h2|element:p|element:div">
        {eyebrow && <p className="text-primary t-eyebrow" data-oid="0ec174bbe3" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{eyebrow}</p>}
        <h2 data-cta-title className="mx-auto mt-ds-lg max-w-[1300px] text-foreground t-cta" data-oid="ec812f3f83" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{title}</h2>
        <p className="mx-auto mt-ds-xl max-w-[720px] text-muted-foreground t-lede" data-oid="b255ff59b8" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{text}</p>
        <div className="mt-ds-2xl flex flex-col items-center gap-ds-lg" data-oid="c6e7b4cd69" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false">
          <Magnetic strength={0.35}>
            <Link to={to} data-cursor="Go" className="group relative flex h-48 w-48 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_30px_80px_-20px_hsl(230.9_100%_58.4%/0.7)] transition-colors hover:bg-foreground md:h-56 md:w-56" data-oid="2e227c2c96" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
              <RotatingBadge text={`${cta} • `} className="absolute inset-ds-sm text-primary-foreground" />
              <span className="sr-only" data-oid="2742ad6f20" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{cta}</span>
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-transform duration-500 group-hover:rotate-45" data-oid="30829c3459" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
                <ArrowUpRight className="h-7 w-7" data-oid="f56416bd05" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
              </span>
            </Link>
          </Magnetic>
          <p className="text-foreground t-body" data-oid="e0e9bb5f03" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{cta}</p>
          {extra && <div className="flex flex-wrap items-center justify-center gap-ds-md" data-oid="96750a210d" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{extra}</div>}
        </div>
      </div>
    </section>
  )
}
