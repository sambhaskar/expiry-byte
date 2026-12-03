import { useRef, type ReactNode } from "react"
import { Link, useParams } from "react-router-dom"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Mesh, ScrollFill } from "../components/fx"
import { PageHero } from "../components/PageHero"
import { PageCta } from "../components/PageCta"
import { AppVisual, BookingVisual, BrowserVisual, ChatVisual, ScrollVisual } from "../components/ServiceVisuals"
import { serviceDetails, type ServiceDetail as Detail } from "../lib/services"
import { usePageMeta } from "../lib/meta"
import { gsap, useScrollScene } from "../lib/gsap"
import NotFound from "./NotFound"

function Visual({ kind }: { kind: Detail["visual"] }) {
  if (kind === "browser") return <BrowserVisual />
  if (kind === "scroll") return <ScrollVisual />
  if (kind === "app") return <AppVisual />
  if (kind === "chat") return <ChatVisual />
  return <BookingVisual />
}

/** The product visual unfolds from a tilted plane as it scrolls into view. */
function VisualStage({ kind }: { kind: Detail["visual"] }) {
  const ref = useRef<HTMLElement>(null)
  useScrollScene(ref, ({ motion }) => {
    if (!motion) return
    gsap.fromTo("[data-stage]", { rotateX: 32, scale: 0.82, y: 80 }, { rotateX: 0, scale: 1, y: 0, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 95%", end: "center 55%", scrub: 0.6 } })
  }, [kind])
  return (
    <section ref={ref} className="relative z-10 -mt-ds-2xl pb-ds-3xl" data-oid="66d51891da" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="relative mx-auto max-w-[1100px] px-ds-lg [perspective:1400px]" data-oid="04981adfd0">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-[10%] -bottom-ds-xl top-[20%] rounded-full bg-[radial-gradient(closest-side,var(--primary)_25%,transparent_100%)] opacity-30 scale-[1.25]" data-oid="eac5eeb090" />
        <div data-stage className="relative origin-bottom rounded-[2.5rem] bg-card p-ds-md shadow-[0_60px_120px_-50px_hsl(231.4_51.2%_8%/0.45)] md:p-ds-lg" data-oid="1a5807fe8a">
          <Visual kind={kind} />
        </div>
      </div>
    </section>
  )
}

/**
 * A service section whose statement reveals word by word as you scroll.
 * Desktop, statement-only sections pin in place until every word is shown, then the page moves on.
 * Sections with cards below (and phones) are not pinned; the reveal starts once the whole statement is on screen
 * and finishes before its first line reaches the header.
 */
function DetailSection({ id, pin, children }: { id?: string; pin: boolean; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  useScrollScene(ref, ({ motion, desktop }) => {
    const words = ref.current?.querySelectorAll("[data-fill-word]")
    if (!motion || !words?.length) return
    if (pin && desktop) {
      const section = ref.current!
      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: () => (section.offsetHeight <= window.innerHeight ? "center center" : "top top"),
          end: () => `+=${Math.max(window.innerHeight * 0.8, words.length * 28)}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.4,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      }).fromTo(words, { opacity: 0.14 }, { opacity: 1, stagger: 0.05, ease: "none" })
      return
    }
    gsap.fromTo(words, { opacity: 0.14 }, { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: words[0].parentElement, start: "bottom 92%", end: "top 18%", scrub: true } })
  }, [pin])
  return (
    <section ref={ref} id={id} className="relative z-10 scroll-mt-[6rem] py-ds-3xl">
      {children}
    </section>
  )
}

function DetailView({ data }: { data: Detail }) {
  usePageMeta(data.seoTitle, data.seoDescription)
  return (
    <main className="min-h-screen bg-background" data-oid="ec4350c710" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-text-editable="false">
      <PageHero eyebrow={data.eyebrow} title={data.title} intro={data.intro}>
        <Link to="/contact" data-cursor="Start" className="group inline-flex h-16 items-center gap-ds-md rounded-full bg-foreground pl-ds-xl pr-ds-xs text-card transition-[background-color,color,box-shadow] duration-300 ease-out hover:bg-primary focus-visible:bg-primary t-button" data-oid="48c09f2209" data-oid-text-editable="false" data-oid-text-source="expression:e1e266af2605|element:span">
          {data.heroCta}
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-transform duration-500 group-hover:rotate-45" data-oid="7005c1a4bf"><ArrowUpRight className="h-5 w-5" data-oid="7650ab3646" /></span>
        </Link>
        <Link to="/services" className="inline-flex h-16 items-center gap-ds-sm rounded-full border border-foreground/20 bg-card/60 px-ds-xl text-foreground backdrop-blur transition-colors hover:border-foreground t-button" data-oid="1ed1d54b94">
          <ArrowLeft className="h-4 w-4" data-oid="c5ffab02d8" />
          All services
        </Link>
      </PageHero>

      <VisualStage kind={data.visual} />

      {data.sections.map((section, index) => (
        <DetailSection key={section.title} id={section.id} pin={!section.items}>
          {index % 2 === 1 && <Mesh intensity={0.6} />}
          <div className="relative mx-auto grid max-w-[1600px] grid-cols-1 gap-ds-2xl px-ds-lg lg:grid-cols-12" data-oid="c1d1977dd4" data-oid-shared="true" data-oid-instance-targetable="true">
            <div className="lg:sticky lg:top-[8rem] lg:col-span-5 lg:self-start" data-oid="a17ed07778" data-oid-shared="true" data-oid-instance-targetable="true">
              <p className="text-[7rem] leading-none tracking-[-0.08em] text-primary md:text-[10rem] t-art" data-oid="3e3e38b32d" data-oid-shared="true" data-oid-instance-targetable="true">{String(index + 1).padStart(2, "0")}</p>
              <p className="mt-ds-md text-muted-foreground t-eyebrow" data-oid="01ba994647" data-oid-shared="true" data-oid-instance-targetable="true">{section.eyebrow}</p>
              <h2 className="mt-ds-md text-foreground t-h2" data-oid="61def1e0f2" data-oid-shared="true" data-oid-instance-targetable="true">{section.title}</h2>
            </div>
            <div className="lg:col-span-7" data-oid="5a3f0e9cdb" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="expression:b4b8deb42863|expression:26096eb35f95|expression:59e1271936e5|expression:f4c4e7169019">
              {section.text && <ScrollFill controlled text={section.text} className="text-foreground t-h2" />}

              {section.items && !section.numbered && (
                <ul className="mt-ds-2xl grid gap-ds-md sm:grid-cols-2" data-oid="5eb6a7ac63" data-oid-shared="true">
                  {section.items.map((item, i) => {
                    const [title, desc] = item.split(" — ")
                    return (
                      <li key={i} className="group relative overflow-hidden rounded-[2rem] border border-border bg-card p-ds-xl transition-colors duration-500 hover:border-primary hover:bg-primary" data-oid="18d64fd2ea" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="element:span|expression:ce496c1ff491">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-primary transition-colors duration-500 group-hover:bg-secondary group-hover:text-secondary-foreground t-small" data-oid="ba66f5be22" data-oid-shared="true">{i + 1}</span>
                        {desc ? (
                          <>
                            <h3 className="mt-ds-lg text-foreground transition-colors duration-500 group-hover:text-primary-foreground t-h3" data-oid="d2b9bd97d1" data-oid-shared="true">{title}</h3>
                            <p className="mt-ds-sm text-muted-foreground transition-colors duration-500 group-hover:text-primary-foreground/85 t-body" data-oid="e177914e9c" data-oid-shared="true">{desc}</p>
                          </>
                        ) : (
                          <p className="mt-ds-lg text-foreground transition-colors duration-500 group-hover:text-primary-foreground t-title" data-oid="f812dad744" data-oid-shared="true">{title}</p>
                        )}
                      </li>
                    )
                  })}
                </ul>
              )}

              {section.items && section.numbered && (
                <ol className="relative mt-ds-2xl flex flex-col gap-ds-md before:absolute before:bottom-ds-lg before:left-[1.75rem] before:top-ds-lg before:w-px before:bg-border" data-oid="24b7d028dd" data-oid-shared="true">
                  {section.items.map((item, i) => (
                    <li key={i} className="relative flex items-center gap-ds-lg" data-oid="4d5b699950" data-oid-shared="true">
                      <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground t-body" data-oid="9380fd3cd0" data-oid-shared="true">{i + 1}</span>
                      <span className="min-w-0 flex-1 rounded-full bg-card px-ds-lg sm:px-ds-xl py-ds-md text-foreground shadow-[0_20px_40px_-30px_hsl(231.4_51.2%_8%/0.4)] t-title" data-oid="a2ad411803" data-oid-shared="true">{item}</span>
                    </li>
                  ))}
                </ol>
              )}

              {section.cta && (
                <Link to={section.cta.to} className="group mt-ds-2xl inline-flex h-16 items-center gap-ds-md rounded-full bg-primary pl-ds-xl pr-ds-xs text-primary-foreground transition-[background-color,color,box-shadow] duration-300 ease-out hover:bg-foreground t-button" data-oid="fadd170029" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="expression:82cab5ab0fa2|element:span">
                  {section.cta.label}
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-transform duration-500 group-hover:rotate-45" data-oid="9f284a3b1a" data-oid-shared="true"><ArrowUpRight className="h-5 w-5" data-oid="f1c58ad446" data-oid-shared="true" /></span>
                </Link>
              )}
            </div>
          </div>
        </DetailSection>
      ))}

      {data.marquee && <DetailMarquee text={data.marquee} />}

      <PageCta variant="ink" eyebrow={data.closing.eyebrow} title={data.closing.title} text={data.closing.text} cta={data.closing.cta} />
    </main>
  )
}

function DetailMarquee({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useScrollScene(ref, ({ motion }) => {
    if (!motion) return
    gsap.fromTo("[data-dm]", { xPercent: 0 }, { xPercent: -35, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } })
  }, [text])
  return (
    <div ref={ref} aria-hidden="true" className="relative z-10 overflow-hidden py-ds-2xl" data-oid="0bd9947e80" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div data-dm className="flex w-max items-center gap-ds-xl whitespace-nowrap text-7xl tracking-[-0.06em] text-foreground md:text-[9rem] t-art" data-oid="2ab3573786">
        <span data-oid="a1c599c7bc">{text}</span>
        <span className="h-12 w-12 rounded-full bg-primary md:h-20 md:w-20" data-oid="5f150273b8" />
        <span className="text-primary" data-oid="5a5b202da2">{text}</span>
        <span className="h-12 w-12 rounded-full bg-secondary md:h-20 md:w-20" data-oid="88a93a9776" />
        <span data-oid="08a0cda1dc">{text}</span>
      </div>
    </div>
  )
}

export default function ServiceDetail() {
  const { slug } = useParams()
  const data = serviceDetails.find((item) => item.slug === slug)
  if (!data) return <NotFound />
  return <DetailView key={data.slug} data={data} />
}
