import { useEffect, useState, type ReactNode } from "react"
import { Link } from "react-router-dom"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight, Bot, MapPin, MousePointer2, Plus } from "lucide-react"
import { CursorPreview, Eyebrow, Mesh, RotatingBadge } from "../components/fx"
import { PageCta } from "../components/PageCta"
import { assetPath } from "../lib/assetPath"
import { usePageMeta } from "../lib/meta"

const words = ["Web", "Motion", "Apps", "AI", "UX", "SEO"]
const ease = [0.16, 1, 0.3, 1] as const

// Hover photos for the service list, in row order (the photos the home page list used, plus UI/UX and SEO)
const previews = [
  assetPath("mercury-stock/adobe-stock-385995291-4a495d41c062.jpg"),
  assetPath("mercury-stock/adobe-stock-163258289-6533b3774d87.jpg"),
  assetPath("mercury-stock/adobe-stock-573355904-4e774d872f97.jpg"),
  assetPath("mercury-stock/adobe-stock-526595285-61a7a74d82a2.jpg"),
  assetPath("mercury-stock/adobe-stock-301703064-00f1e75b7899.jpg"),
  assetPath("mercury-stock/adobe-stock-287336002-12a74465185d.jpg"),
]

function RotatingWord() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = window.setInterval(() => setI((v) => (v + 1) % words.length), 1700)
    return () => window.clearInterval(id)
  }, [])
  return (
    <span className="relative mx-[0.08em] inline-flex h-[0.9em] min-w-[2.4em] items-center justify-center overflow-hidden rounded-full bg-secondary px-[0.3em] align-[-0.08em] text-secondary-foreground" data-oid="bfa0fc8b74" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <span className="sr-only" data-oid="0cd24cacd7">Web, Motion, Apps, AI, UX, SEO</span>
      <AnimatePresence mode="wait">
        <motion.span key={words[i]} aria-hidden="true" initial={{ y: "100%" }} animate={{ y: "0%" }} exit={{ y: "-100%" }} transition={{ duration: 0.4, ease }} className="inline-block text-[0.7em]" data-oid="c648d15433">
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function Hero() {
  return (
    <section className="relative z-10 overflow-hidden pb-ds-2xl pt-[9.5rem]" data-oid="63a4948173" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <Mesh />
      <div className="relative mx-auto max-w-[1600px] px-ds-lg" data-oid="eecd9f3bab">
        <Eyebrow>OUR EXPERTISE</Eyebrow>
        <h1 className="mt-ds-xl max-w-[1450px] text-foreground t-h1 t-h1--sentence" data-oid="dd1972ecca">
          Digital solutions <RotatingWord /> built around your <span className="text-primary" data-oid="f64e06912b">next move.</span>
        </h1>
        <div className="mt-ds-2xl grid items-end gap-ds-xl lg:grid-cols-12" data-oid="4ed002713b">
          <div className="relative h-[18rem] overflow-hidden rounded-full bg-muted lg:col-span-5" data-oid="900b6905e0">
            <img src={assetPath("mercury-stock/adobe-stock-203752309-8901a1119083.jpg")} alt="Designer working on a responsive website across devices" onError={(event) => { event.currentTarget.hidden = true }} className="h-full w-full object-cover" data-oid="028ecf463d" />
            <RotatingBadge text="web • motion • apps • ai • ux • seo • " className="absolute right-ds-md top-ds-md h-28 w-28 text-card" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7" data-oid="aeb3a1a071">
            <p className="text-muted-foreground t-lede" data-oid="f1a6d265cb">Great digital products require more than good-looking screens. We bring design, front-end development, application engineering, AI integration and search-ready foundations together to build solutions around your objectives.</p>
            <Link to="/contact" data-cursor="Talk" className="group mt-ds-xl inline-flex h-16 items-center gap-ds-md rounded-full bg-foreground pl-ds-xl pr-ds-xs text-card transition-[background-color,color,box-shadow] duration-300 ease-out hover:bg-primary focus-visible:bg-primary t-button" data-oid="fd8e3bcc33">
              Discuss Your Requirements
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-transform duration-500 group-hover:rotate-45" data-oid="44ad681349"><ArrowUpRight className="h-5 w-5" data-oid="d6d84fc10a" /></span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function Panel({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.6, ease }} className="overflow-hidden" data-oid="6729d6c611" data-oid-instance-targetable="true" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function AllServices() {
  const [open, setOpen] = useState(0)
  const [hover, setHover] = useState<number | null>(null)
  const toggle = (i: number) => setOpen((v) => (v === i ? -1 : i))

  return (
    <section id="all-services" className="relative z-10 py-ds-3xl" data-oid="b4c7222e92" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <CursorPreview images={previews} active={hover} />
      <div className="mx-auto max-w-[1600px] px-ds-lg" data-oid="72a8a4a1cb">
        <div className="border-t border-foreground/20" data-oid="d334e47afd">
          {/* 01 */}
          <article className="border-b border-foreground/20" data-oid="067c3381db">
            <h2 data-oid="aa5fcd4292"><button type="button" aria-expanded={open === 0} onClick={() => toggle(0)} onMouseEnter={() => setHover(0)} onMouseLeave={() => setHover(null)} data-cursor="Open" className="group flex w-full items-center gap-ds-lg py-ds-xl text-left" data-oid="df6b2d5cd1">
              <span className="hidden w-44 shrink-0 text-muted-foreground md:block t-eyebrow" data-oid="b09587b512">01 · WEB</span>
              <span className="flex-1 text-foreground transition-colors group-hover:text-primary group-aria-expanded:text-primary t-index" data-oid="c34aa35b4d">Website Development</span>
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-foreground/20 transition-all duration-500 group-aria-expanded:rotate-45 group-aria-expanded:border-primary group-aria-expanded:bg-primary group-aria-expanded:text-primary-foreground" data-oid="0f21a76d84"><Plus className="h-6 w-6" data-oid="3b5c9c1a91" /></span>
            </button></h2>
            <Panel open={open === 0}>
              <div className="grid gap-ds-xl pb-ds-2xl md:grid-cols-12 md:pl-[12.5rem]" data-oid="2a69e6f2cb">
                <div className="md:col-span-6" data-oid="f1090dbbc0">
                  <p className="text-muted-foreground t-lede" data-oid="c3adae909e">Make a strong first impression with a fast, responsive website that explains your business clearly and makes it easy for visitors to act. We build marketing websites, landing pages, business platforms and content-driven experiences.</p>
                  <Link to="/services/website-development" className="group mt-ds-xl inline-flex items-center gap-ds-sm text-foreground t-button" data-oid="8c758d0782"><span className="border-b border-foreground pb-[2px] group-hover:border-primary group-hover:text-primary" data-oid="5268063848">Learn more</span><ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" data-oid="6bf56374a2" /></Link>
                </div>
                <div aria-hidden="true" className="flex min-h-[16rem] flex-col justify-between rounded-[2rem] bg-primary p-ds-xl md:col-span-5 md:col-start-8" data-oid="437ac7bb8c">
                  <p className="text-5xl leading-[0.95] tracking-[-0.05em] text-primary-foreground t-art" data-oid="8a42ca92f5">Look sharp.<br data-oid="9a8ba64473" />Load fast.</p>
                  <div className="flex items-center justify-between" data-oid="08f6967b32">
                    <p className="text-sm text-primary-foreground/80 t-art" data-oid="22237b0f91">Website Development</p>
                    <span className="rounded-full bg-secondary px-ds-md py-ds-xs text-sm text-secondary-foreground t-art" data-oid="2e23ae7ef3">Fully responsive ↗</span>
                  </div>
                </div>
              </div>
            </Panel>
          </article>

          {/* 02 */}
          <article className="border-b border-foreground/20" data-oid="711e11931e">
            <h2 data-oid="d4406cc922"><button type="button" aria-expanded={open === 1} onClick={() => toggle(1)} onMouseEnter={() => setHover(1)} onMouseLeave={() => setHover(null)} data-cursor="Open" className="group flex w-full items-center gap-ds-lg py-ds-xl text-left" data-oid="f6faa51839">
              <span className="hidden w-44 shrink-0 text-muted-foreground md:block t-eyebrow" data-oid="b59346a6d3">02 · MOTION</span>
              <span className="flex-1 text-foreground transition-colors group-hover:text-primary group-aria-expanded:text-primary t-index" data-oid="3435532bf0">Animated &amp; Scroll Websites</span>
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-foreground/20 transition-all duration-500 group-aria-expanded:rotate-45 group-aria-expanded:border-primary group-aria-expanded:bg-primary group-aria-expanded:text-primary-foreground" data-oid="ea514d029d"><Plus className="h-6 w-6" data-oid="cf28616f89" /></span>
            </button></h2>
            <Panel open={open === 1}>
              <div className="grid gap-ds-xl pb-ds-2xl md:grid-cols-12 md:pl-[12.5rem]" data-oid="cf734cb1ce">
                <div className="md:col-span-6" data-oid="e7ca54556d">
                  <p className="text-muted-foreground t-lede" data-oid="e2614dd0e8">Turn static pages into memorable digital journeys. We design scroll-based storytelling, responsive transitions and interactive product presentations that give your content a sense of pace and purpose.</p>
                  <Link to="/services/animated-websites" className="group mt-ds-xl inline-flex items-center gap-ds-sm text-foreground t-button" data-oid="860845ba89"><span className="border-b border-foreground pb-[2px] group-hover:border-primary group-hover:text-primary" data-oid="541376d1f4">Learn more</span><ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" data-oid="bc5a53e0f4" /></Link>
                </div>
                <div aria-hidden="true" className="flex min-h-[16rem] items-center justify-between rounded-[2rem] bg-secondary p-ds-xl md:col-span-5 md:col-start-8" data-oid="e9515d1de2">
                  <div data-oid="c21f58643a">
                    <p className="text-5xl tracking-[-0.05em] text-secondary-foreground t-art" data-oid="b721bff5ca">Scroll</p>
                    <p className="text-5xl tracking-[-0.05em] text-primary t-art" data-oid="995835f124">Animations</p>
                  </div>
                  <motion.span animate={{ y: [0, 14, 0] }} transition={{ duration: 1.6, repeat: Infinity }} className="flex h-16 w-10 justify-center rounded-full border-2 border-secondary-foreground/40 pt-ds-sm" data-oid="dd63ea987d"><span className="h-2.5 w-2.5 rounded-full bg-primary" data-oid="8cbcc14e8c" /></motion.span>
                </div>
              </div>
            </Panel>
          </article>

          {/* 03 */}
          <article className="border-b border-foreground/20" data-oid="ccbf5313f3">
            <h2 data-oid="3d2162659e"><button type="button" aria-expanded={open === 2} onClick={() => toggle(2)} onMouseEnter={() => setHover(2)} onMouseLeave={() => setHover(null)} data-cursor="Open" className="group flex w-full items-center gap-ds-lg py-ds-xl text-left" data-oid="a8a1fd9491">
              <span className="hidden w-44 shrink-0 text-muted-foreground md:block t-eyebrow" data-oid="404432afcd">03 · PRODUCT</span>
              <span className="flex-1 text-foreground transition-colors group-hover:text-primary group-aria-expanded:text-primary t-index" data-oid="54839124af">Web Applications</span>
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-foreground/20 transition-all duration-500 group-aria-expanded:rotate-45 group-aria-expanded:border-primary group-aria-expanded:bg-primary group-aria-expanded:text-primary-foreground" data-oid="ef5f081085"><Plus className="h-6 w-6" data-oid="770ab3d7af" /></span>
            </button></h2>
            <Panel open={open === 2}>
              <div className="grid gap-ds-xl pb-ds-2xl md:grid-cols-12 md:pl-[12.5rem]" data-oid="1c9a802244">
                <div className="md:col-span-6" data-oid="9fa3e0a3ef">
                  <p className="text-muted-foreground t-lede" data-oid="6be921a1fb">Bring complicated workflows into one clear interface. From booking systems to customer portals and subscription products, we develop web applications shaped around real people and processes.</p>
                  <Link to="/services/web-applications" className="group mt-ds-xl inline-flex items-center gap-ds-sm text-foreground t-button" data-oid="8cc59e9303"><span className="border-b border-foreground pb-[2px] group-hover:border-primary group-hover:text-primary" data-oid="33ebc6e3be">Learn more</span><ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" data-oid="550b0bb182" /></Link>
                </div>
                <div aria-hidden="true" className="min-h-[16rem] rounded-[2rem] bg-muted p-ds-xl md:col-span-5 md:col-start-8" data-oid="53393e90c6">
                  <p className="text-2xl tracking-[-0.03em] text-foreground t-art" data-oid="4a885d5b76">Web Applications</p>
                  <div className="mt-ds-lg grid grid-cols-3 gap-ds-sm" data-oid="068eb44cb0"><div className="h-20 rounded-2xl bg-primary" data-oid="474a1f8af5" /><div className="h-20 rounded-2xl bg-card" data-oid="507b203cde" /><div className="h-20 rounded-2xl bg-secondary" data-oid="4a44608d77" /></div>
                  <div className="mt-ds-sm h-16 rounded-2xl bg-card" data-oid="be0df24157" />
                </div>
              </div>
            </Panel>
          </article>

          {/* 04 */}
          <article className="border-b border-foreground/20" data-oid="26cb8d6c25">
            <h2 data-oid="4c4c423dc5"><button type="button" aria-expanded={open === 3} onClick={() => toggle(3)} onMouseEnter={() => setHover(3)} onMouseLeave={() => setHover(null)} data-cursor="Open" className="group flex w-full items-center gap-ds-lg py-ds-xl text-left" data-oid="1775a96cdf">
              <span className="hidden w-44 shrink-0 text-muted-foreground md:block t-eyebrow" data-oid="e735e4b1e7">04 · INTELLIGENCE</span>
              <span className="flex-1 text-foreground transition-colors group-hover:text-primary group-aria-expanded:text-primary t-index" data-oid="52c01dde75">AI Integration &amp; Automation</span>
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-foreground/20 transition-all duration-500 group-aria-expanded:rotate-45 group-aria-expanded:border-primary group-aria-expanded:bg-primary group-aria-expanded:text-primary-foreground" data-oid="a1b2c432a6"><Plus className="h-6 w-6" data-oid="bce4f6e3d6" /></span>
            </button></h2>
            <Panel open={open === 3}>
              <div className="grid gap-ds-xl pb-ds-2xl md:grid-cols-12 md:pl-[12.5rem]" data-oid="e1d0fb08d2">
                <div className="md:col-span-6" data-oid="b954f3b3a8">
                  <p className="text-muted-foreground t-lede" data-oid="83aa6a6a80">Make routine work simpler through AI-assisted experiences and connected workflows. We explore practical use cases such as customer support assistants, lead routing and repetitive task automation.</p>
                  <Link to="/services/ai-integration" className="group mt-ds-xl inline-flex items-center gap-ds-sm text-foreground t-button" data-oid="2c3c3dc62c"><span className="border-b border-foreground pb-[2px] group-hover:border-primary group-hover:text-primary" data-oid="e671216879">Learn more</span><ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" data-oid="946b550a04" /></Link>
                </div>
                <div aria-hidden="true" className="flex min-h-[16rem] items-center gap-ds-lg rounded-[2rem] bg-primary p-ds-xl md:col-span-5 md:col-start-8" data-oid="e687e960f1">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary" data-oid="1651ff40d1"><Bot className="h-9 w-9 text-secondary-foreground" data-oid="9064a095b3" /></span>
                  <p className="text-4xl tracking-[-0.04em] text-primary-foreground t-art" data-oid="56e39354e3">AI Integration</p>
                </div>
              </div>
            </Panel>
          </article>

          {/* 05 */}
          <article className="border-b border-foreground/20" data-oid="63f995232c">
            <h2 data-oid="c7e31a5ded"><button type="button" aria-expanded={open === 4} onClick={() => toggle(4)} onMouseEnter={() => setHover(4)} onMouseLeave={() => setHover(null)} data-cursor="Open" className="group flex w-full items-center gap-ds-lg py-ds-xl text-left" data-oid="aee959e869">
              <span className="hidden w-44 shrink-0 text-muted-foreground md:block t-eyebrow" data-oid="79e18e52f6">05 · EXPERIENCE</span>
              <span className="flex-1 text-foreground transition-colors group-hover:text-primary group-aria-expanded:text-primary t-index" data-oid="f538b7f579">UI/UX Design</span>
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-foreground/20 transition-all duration-500 group-aria-expanded:rotate-45 group-aria-expanded:border-primary group-aria-expanded:bg-primary group-aria-expanded:text-primary-foreground" data-oid="69083eaa73"><Plus className="h-6 w-6" data-oid="e5021a1de5" /></span>
            </button></h2>
            <Panel open={open === 4}>
              <div className="grid gap-ds-xl pb-ds-2xl md:grid-cols-12 md:pl-[12.5rem]" data-oid="946827086f">
                <div className="md:col-span-6" data-oid="e6381dc577">
                  <p className="text-muted-foreground t-lede" data-oid="e8de0fb2bd">Design interfaces that users understand, trust and enjoy. We create wireframes, layouts, design systems and interactive prototypes that translate business goals into usable experiences.</p>
                  <Link to="/services/ui-ux-design" className="group mt-ds-xl inline-flex items-center gap-ds-sm text-foreground t-button" data-oid="3f4779a570"><span className="border-b border-foreground pb-[2px] group-hover:border-primary group-hover:text-primary" data-oid="67028078ee">Learn more</span><ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" data-oid="a347360235" /></Link>
                </div>
                <div aria-hidden="true" className="flex min-h-[16rem] items-center justify-between rounded-[2rem] border border-border bg-card p-ds-xl md:col-span-5 md:col-start-8" data-oid="c908c243de">
                  <p className="text-8xl tracking-[-0.06em] text-foreground t-art" data-oid="11b7e9c498">Aa</p>
                  <div className="text-right" data-oid="61d6b653de">
                    <MousePointer2 className="ml-auto h-7 w-7 text-primary" data-oid="73c967d0aa" />
                    <p className="mt-ds-sm text-xl text-foreground t-art" data-oid="bded544984">UI / UX Design</p>
                  </div>
                </div>
              </div>
            </Panel>
          </article>

          {/* 06 */}
          <article className="border-b border-foreground/20" data-oid="ce0b1b0c1c">
            <h2 data-oid="2f16a2beaf"><button type="button" aria-expanded={open === 5} onClick={() => toggle(5)} onMouseEnter={() => setHover(5)} onMouseLeave={() => setHover(null)} data-cursor="Open" className="group flex w-full items-center gap-ds-lg py-ds-xl text-left" data-oid="75fe4b3a10">
              <span className="hidden w-44 shrink-0 text-muted-foreground md:block t-eyebrow" data-oid="a8127e80d6">06 · DISCOVERABILITY</span>
              <span className="flex-1 text-foreground transition-colors group-hover:text-primary group-aria-expanded:text-primary t-index" data-oid="ba88d9d771">SEO &amp; Website Growth</span>
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-foreground/20 transition-all duration-500 group-aria-expanded:rotate-45 group-aria-expanded:border-primary group-aria-expanded:bg-primary group-aria-expanded:text-primary-foreground" data-oid="a69861009e"><Plus className="h-6 w-6" data-oid="3bd40e606b" /></span>
            </button></h2>
            <Panel open={open === 5}>
              <div className="grid gap-ds-xl pb-ds-2xl md:grid-cols-12 md:pl-[12.5rem]" data-oid="18e0ae130d">
                <div className="md:col-span-6" data-oid="08d32a254d">
                  <p className="text-muted-foreground t-lede" data-oid="12b2ceb70b">Give your website a stronger technical foundation for organic discovery. Our SEO work covers on-page structure, technical health, local visibility and ongoing improvement plans.</p>
                  <Link to="/pricing" className="group mt-ds-xl inline-flex items-center gap-ds-sm text-foreground t-button" data-oid="1262c00b2e"><span className="border-b border-foreground pb-[2px] group-hover:border-primary group-hover:text-primary" data-oid="b62f06074f">See SEO plans</span><ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" data-oid="9fd50dfe44" /></Link>
                </div>
                <div aria-hidden="true" className="min-h-[16rem] rounded-[2rem] bg-secondary p-ds-xl md:col-span-5 md:col-start-8" data-oid="e398c6d394">
                  <p className="rounded-full bg-card px-ds-lg py-ds-md text-muted-foreground t-body" data-oid="268ac35f18">your business</p>
                  <div className="mt-ds-lg flex items-center gap-ds-md" data-oid="7480aca36f">
                    <span className="text-7xl tracking-[-0.06em] text-primary t-art" data-oid="46ecf12ad1">01</span>
                    <div data-oid="e0a2b92184">
                      <p className="inline-flex items-center gap-ds-xs text-secondary-foreground t-body" data-oid="58bc4ff79e"><MapPin className="h-4 w-4 text-primary" data-oid="5b61c6caac" />Local</p>
                      <p className="text-2xl text-secondary-foreground t-art" data-oid="120a9391bc">SEO</p>
                    </div>
                  </div>
                </div>
              </div>
            </Panel>
          </article>
        </div>
      </div>
    </section>
  )
}

export default function Services() {
  usePageMeta("Services – Websites, Web Apps, AI & SEO | Experibyte", "Explore website development, interactive web design, custom applications, AI integration, UI/UX and SEO services from Experibyte.")
  return (
    <main className="min-h-screen bg-background" data-oid="f5203c2fb7" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <Hero />
      <AllServices />
      <PageCta variant="blue"
        eyebrow="NOT SURE WHERE TO START?"
        title="Tell us the challenge. We’ll find the right approach."
        text="Some projects need a focused website. Others need design, development and ongoing support together. We can help define the scope before the build begins."
        cta="Get a Custom Quote"
      />
    </main>
  )
}
