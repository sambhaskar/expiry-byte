import { useRef } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { CountUp, Eyebrow, Magnetic, MediaPill, RotatingBadge, ScrollFill } from "../fx"
import { assetPath } from "../../lib/assetPath"
import { gsap, useScrollScene } from "../../lib/gsap"

const ease = [0.16, 1, 0.3, 1] as const

export function HomeHero() {
  const ref = useRef<HTMLElement>(null)

  useScrollScene(ref, ({ motion: canMove }) => {
    if (!canMove) return
    gsap.from("[data-hero-line]", { yPercent: 115, duration: 1.3, ease: "expo.out", stagger: 0.1, delay: 0.35 })
    gsap.from("[data-pill]", { width: 0, duration: 1.4, ease: "expo.out", stagger: 0.15, delay: 1 })
    const st = { trigger: ref.current, start: "top top", end: "bottom top", scrub: true }
    gsap.to("[data-drift='left']", { xPercent: -10, ease: "none", scrollTrigger: st })
    gsap.to("[data-drift='right']", { xPercent: 8, ease: "none", scrollTrigger: st })
  })

  return (
    <section ref={ref} className="relative z-10 flex min-h-screen flex-col justify-between overflow-hidden pb-ds-xl pt-[8.5rem]" data-oid="d62beb5803" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      {/* Calm backdrop: a faint grid fading out from the top, with one soft glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:88px_88px] opacity-50 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_30%,black,transparent)]" data-oid="c0a2dc5f0f" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-[10%] -top-[20%] h-[70vh] w-[70vh] rounded-full bg-[radial-gradient(closest-side,var(--primary)_25%,transparent_100%)] opacity-[0.08] scale-[1.35]" data-oid="b867fa569f" />
      <div className="relative mx-auto w-full max-w-[1600px] px-ds-lg" data-oid="8dbf2f8d2f">
        <div className="flex flex-wrap items-center justify-between gap-ds-md" data-oid="a18c1c29a5">
          <Eyebrow>WEB • MOTION • APPS • AI</Eyebrow>
        </div>

        <h1 className="mt-ds-xl text-foreground t-hero" data-oid="81a7420ede">
          <span className="block overflow-hidden pb-[0.05em]" data-oid="b229cca235"><span data-hero-line className="block" data-oid="8287fa7137"><span data-drift="left" className="block" data-oid="fb8c901f4b">Websites that</span></span></span>
          <span className="block overflow-hidden pb-[0.05em]" data-oid="ff53e3b208"><span data-hero-line className="block" data-oid="d7c64f87a4"><span data-drift="right" className="block md:pl-[14%]" data-oid="72b24ed8d4">move <MediaPill src={assetPath("mercury-stock/adobe-stock-718983865-65f33c5161ac.jpg")} /> people.</span></span></span>
          <span className="block overflow-hidden pb-[0.05em]" data-oid="1bdf81a0a5"><span data-hero-line className="block" data-oid="29524a9e7c"><span data-drift="left" className="block text-primary" data-oid="35d26511f2">Technology that</span></span></span>
          <span className="block overflow-hidden pb-[0.05em]" data-oid="3e79a071cc"><span data-hero-line className="block" data-oid="2ae96a7a08"><span data-drift="right" className="block text-primary md:pl-[8%]" data-oid="5ea8f8889f">moves <MediaPill src={assetPath("mercury-stock/adobe-stock-219155014-2caab835b24b.jpg")} className="bg-secondary" /> businesses.</span></span></span>
        </h1>
      </div>

      <div className="relative mx-auto mt-ds-2xl grid w-full max-w-[1600px] items-end gap-ds-xl px-ds-lg lg:grid-cols-12" data-oid="69aacecf00">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 1.1 }} className="lg:col-span-5" data-oid="9225e04a91">
          <p className="text-muted-foreground t-hero-body" data-oid="edd6098e47">
            We design and develop high-performance websites, interactive digital experiences, custom web applications and AI-powered workflows. From a strong first impression to the systems behind your business, we build digital products made to work in the real world.
          </p>
          <div className="mt-ds-xl flex flex-wrap items-center gap-ds-md" data-oid="452d68802f">
            <Magnetic>
              <Link to="/services" data-cursor="Explore" className="group inline-flex h-16 items-center gap-ds-md rounded-full bg-foreground pl-ds-xl pr-ds-xs text-card transition-[background-color,color,box-shadow] duration-300 ease-out hover:bg-primary focus-visible:bg-primary t-button" data-oid="270e8d6e14">
                Explore Our Services
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-transform duration-500 group-hover:rotate-45" data-oid="415cc9a3f8">
                  <ArrowUpRight className="h-5 w-5" data-oid="1bb99c7200" />
                </span>
              </Link>
            </Magnetic>
            <Link to="/contact" className="inline-flex h-16 items-center gap-ds-sm rounded-full border border-foreground/20 bg-card/60 px-ds-xl text-foreground backdrop-blur transition-colors hover:border-foreground t-button" data-oid="a73dd2662c">
              Start a Project ↗
            </Link>
          </div>
        </motion.div>
        <div className="hidden justify-end lg:col-span-3 lg:col-start-10 lg:flex" data-oid="9614878385">
          <a href="#what-we-do" aria-label="Scroll to what we do" className="group relative flex h-36 w-36 items-center justify-center text-foreground" data-oid="bf84d8228d">
            <RotatingBadge text="scroll • explore • scroll • explore • " className="absolute inset-0" />
            <span className="h-3 w-3 rounded-full bg-primary transition-transform duration-500 group-hover:scale-[3]" data-oid="51ef20ae99" />
          </a>
        </div>
      </div>
    </section>
  )
}

/** Stats as three floating bubbles that drift into a cluster. */
export function HomeStats() {
  const ref = useRef<HTMLElement>(null)

  useScrollScene(ref, ({ motion: canMove }) => {
    if (!canMove) return
    const st = { trigger: ref.current, start: "top bottom", end: "center center", scrub: 0.8 }
    gsap.fromTo("[data-bubble='a']", { y: 160, x: -80, rotate: -12 }, { y: 0, x: 0, rotate: 0, ease: "none", scrollTrigger: st })
    gsap.fromTo("[data-bubble='b']", { y: 260 }, { y: 0, ease: "none", scrollTrigger: st })
    gsap.fromTo("[data-bubble='c']", { y: 160, x: 80, rotate: 12 }, { y: 0, x: 0, rotate: 0, ease: "none", scrollTrigger: st })
  })

  return (
    <section ref={ref} className="relative z-10 overflow-hidden py-ds-3xl" data-oid="a253eb7ce4" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-[1600px] px-ds-lg" data-oid="70557af796">
        <h2 className="mx-auto max-w-[1100px] text-center text-foreground t-display" data-oid="46f3999214">Built for every screen. <span className="text-primary" data-oid="86b48f9096">Ready for growth.</span></h2>
        <div className="mt-ds-2xl flex flex-col items-center justify-center gap-ds-md md:flex-row md:gap-0" data-oid="45bfc9ebdd">
          <div data-bubble="a" className="flex aspect-square w-[78vw] max-w-[23rem] flex-col items-center justify-center rounded-full border border-border bg-card p-ds-xl text-center shadow-[0_40px_80px_-40px_hsl(231.4_51.2%_8%/0.35)] md:-mr-ds-lg" data-oid="fe9368bf57">
            <p className="text-foreground t-stat" data-oid="70fb84ecb7"><CountUp to={100} suffix="%" /></p>
            <p className="mt-ds-sm max-w-[13rem] text-muted-foreground t-body" data-oid="d746ebc6c7">pixel-perfect, mobile-first &amp; responsive</p>
          </div>
          <div data-bubble="b" className="relative z-10 flex aspect-square w-[78vw] max-w-[26rem] flex-col items-center justify-center rounded-full bg-primary p-ds-xl text-center shadow-[0_40px_90px_-30px_hsl(230.9_100%_58.4%/0.7)]" data-oid="28e6e30fd9">
            <p className="text-primary-foreground t-stat" data-oid="47914c2719">Free</p>
            <p className="mt-ds-sm max-w-[13rem] text-primary-foreground/85 t-body" data-oid="5c5ebd4d9d">basic SEO setup with every website</p>
          </div>
          <div data-bubble="c" className="flex aspect-square w-[78vw] max-w-[23rem] flex-col items-center justify-center rounded-full bg-secondary p-ds-xl text-center md:-ml-ds-lg" data-oid="ecdaefe535">
            <p className="text-secondary-foreground t-stat" data-oid="e76698c9c2">₹0</p>
            <p className="mt-ds-sm max-w-[13rem] text-secondary-foreground/80 t-body" data-oid="3f14056017">hidden costs: price agreed before we start</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Manifesto: oversized statement and a paragraph that fills in as you read. */
export function HomeManifesto() {
  return (
    <section id="what-we-do" className="relative z-10 scroll-mt-[6rem] py-ds-3xl" data-oid="0c87964017" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-[1600px] px-ds-lg" data-oid="b5feb73007">
        <Eyebrow>DESIGN. DEVELOP. EVOLVE.</Eyebrow>
        <h2 className="mt-ds-xl max-w-[1400px] text-foreground t-display" data-oid="53845cafd2">
          One technology partner. <MediaPill src={assetPath("mercury-stock/adobe-stock-494744521-0ad9570b966e.jpg")} /> <span className="text-primary" data-oid="8896bf8be0">Multiple possibilities.</span>
        </h2>
        <div className="mt-ds-2xl grid gap-ds-xl lg:grid-cols-12" data-oid="5ffae5b360">
          <ScrollFill
            className="text-foreground lg:col-span-9 lg:col-start-4 t-h2"
            text="A website is only one part of your digital business. Experibyte connects design, development, interaction and automation to create cohesive experiences that are practical to manage and ready to evolve."
          />
          <div className="lg:col-span-9 lg:col-start-4" data-oid="0b79cd37c1">
            <Link to="/services" data-cursor="View" className="group inline-flex items-center gap-ds-md text-foreground t-button" data-oid="6323a83119">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-500 group-hover:rotate-45" data-oid="fc632a8648"><ArrowUpRight className="h-5 w-5" data-oid="4227eae859" /></span>
              <span className="border-b border-foreground pb-[2px] transition-colors group-hover:border-primary group-hover:text-primary" data-oid="4ade425536">View All Services</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
