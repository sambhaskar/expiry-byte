import { Link } from "react-router-dom"
import { ArrowRight, Clock } from "lucide-react"
import { PageHero } from "../components/PageHero"
import { PageCta } from "../components/PageCta"
import { Reveal } from "../components/Reveal"
import { assetPath } from "../lib/assetPath"
import { usePageMeta } from "../lib/meta"

export default function Insights() {
  usePageMeta("Insights | Experibyte", "Practical perspectives on website development, user experience, performance, animation, web applications and AI.")
  return (
    <main className="min-h-screen bg-background" data-oid="22eb12500f" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <PageHero
        eyebrow="INSIGHTS & IDEAS"
        title="Better digital decisions start with better questions."
        intro="Explore practical perspectives on website development, user experience, performance, animation, web applications and AI. Our goal is to make technology easier to understand and use."
      >
        <a href="#featured-topics" className="group inline-flex items-center gap-ds-sm rounded-full bg-primary px-ds-lg py-ds-md text-primary-foreground transition-[background-color,color,box-shadow] duration-300 ease-out t-button" data-oid="9be75980f1">
          Explore Articles
          <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5 motion-reduce:transition-none" data-oid="32f2b95b8d" />
        </a>
      </PageHero>

      <section id="featured-topics" className="scroll-mt-[6rem] bg-card py-ds-3xl" data-oid="dd9b545d65">
        <div className="mx-auto grid max-w-[1320px] gap-ds-lg px-ds-lg md:grid-cols-2" data-oid="ffad8f0ccd">
          <Reveal>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background transition-colors hover:border-primary" data-oid="9427506f2f">
              <div className="h-[280px] overflow-hidden bg-muted" data-oid="a495149089"><img src={assetPath("mercury-stock/adobe-stock-243630765-0de084500bf2.jpg")} alt="Designer sketching website wireframes" onError={(event) => { event.currentTarget.hidden = true }} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" data-oid="213bd4c676" /></div>
              <div className="flex flex-1 flex-col p-ds-xl" data-oid="669c73a2cc">
                <p className="text-primary t-eyebrow" data-oid="15a4386d6c">WEB DEVELOPMENT</p>
                <h2 className="mt-ds-sm text-foreground t-h3" data-oid="a4c25dbd00">What makes a good business website in 2026?</h2>
                <p className="mt-ds-md text-muted-foreground t-body" data-oid="58e43c395a">A strong website is more than a striking homepage. Clear positioning, accessible navigation, mobile usability, page speed and purposeful calls to action work together to create a more useful experience.</p>
                <Link to="/insights/what-makes-a-good-business-website" className="mt-auto inline-flex items-center gap-ds-sm pt-ds-lg text-foreground after:absolute after:inset-0 group-hover:text-primary t-button" data-oid="90a7955528">Read the article · <Clock className="h-4 w-4 text-muted-foreground" data-oid="7a7c8975d2" />4 min</Link>
              </div>
            </article>
          </Reveal>
          <Reveal delay={0.06}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background transition-colors hover:border-primary" data-oid="f353d15959">
              <div className="h-[280px] overflow-hidden bg-muted" data-oid="840f77f6f6"><img src={assetPath("mercury-stock/adobe-stock-487722615-e4dc11c6ec38.jpg")} alt="Designers working with devices and colour swatches" onError={(event) => { event.currentTarget.hidden = true }} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" data-oid="1c2fce5d7a" /></div>
              <div className="flex flex-1 flex-col p-ds-xl" data-oid="e964ac4d0d">
                <p className="text-primary t-eyebrow" data-oid="7975e8ae0f">DIGITAL EXPERIENCES</p>
                <h2 className="mt-ds-sm text-foreground t-h3" data-oid="bb1cfc1c72">When should you use scroll animation on a website?</h2>
                <p className="mt-ds-md text-muted-foreground t-body" data-oid="0c3a6de8d9">Scroll interactions can make complex stories easier to follow, but only when they support the content. Explore how thoughtful motion, mobile adaptations and performance planning shape a better experience.</p>
                <Link to="/insights/when-to-use-scroll-animation" className="mt-auto inline-flex items-center gap-ds-sm pt-ds-lg text-foreground after:absolute after:inset-0 group-hover:text-primary t-button" data-oid="8dcc0ade3b">Read the article · <Clock className="h-4 w-4 text-muted-foreground" data-oid="c494233821" />3 min</Link>
              </div>
            </article>
          </Reveal>
          <Reveal>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background transition-colors hover:border-primary" data-oid="9a6a53dbf6">
              <div className="h-[280px] overflow-hidden bg-muted" data-oid="38a2d1b0a2"><img src={assetPath("mercury-stock/adobe-stock-364309616-12f225732f1b.jpg")} alt="Code on two computer screens" onError={(event) => { event.currentTarget.hidden = true }} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" data-oid="d6fc32d6ff" /></div>
              <div className="flex flex-1 flex-col p-ds-xl" data-oid="c36686a5fe">
                <p className="text-primary t-eyebrow" data-oid="92ec3c7ebc">WEB APPLICATIONS</p>
                <h2 className="mt-ds-sm text-foreground t-h3" data-oid="fdd1408821">Website or web app: which does your business need?</h2>
                <p className="mt-ds-md text-muted-foreground t-body" data-oid="57d6fb78a4">A website communicates. A web application lets people perform tasks, access data and manage workflows. Understanding that difference helps businesses scope the right solution before investing in development.</p>
                <Link to="/insights/website-or-web-app" className="mt-auto inline-flex items-center gap-ds-sm pt-ds-lg text-foreground after:absolute after:inset-0 group-hover:text-primary t-button" data-oid="aa78a46176">Read the article · <Clock className="h-4 w-4 text-muted-foreground" data-oid="cf9b61587e" />3 min</Link>
              </div>
            </article>
          </Reveal>
          <Reveal delay={0.06}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background transition-colors hover:border-primary" data-oid="9624552808">
              <div className="h-[280px] overflow-hidden bg-muted" data-oid="714d644f1f"><img src={assetPath("mercury-stock/adobe-stock-373396863-4941e6eb5590.jpg")} alt="Abstract blue technology grid" onError={(event) => { event.currentTarget.hidden = true }} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" data-oid="e1c0329d76" /></div>
              <div className="flex flex-1 flex-col p-ds-xl" data-oid="c8c005a939">
                <p className="text-primary t-label" data-oid="d2ae0dba65">AI &amp; AUTOMATION</p>
                <h2 className="mt-ds-sm text-foreground t-h3" data-oid="e05e8cb649">Where can AI help a small business today?</h2>
                <p className="mt-ds-md text-muted-foreground t-body" data-oid="64e974f1e1">Practical AI use cases often begin with customer questions, repetitive data handling and simple internal processes. The useful starting point is a clear problem and a way to assess accuracy and value.</p>
                <Link to="/insights/where-ai-can-help-a-small-business" className="mt-auto inline-flex items-center gap-ds-sm pt-ds-lg text-foreground after:absolute after:inset-0 group-hover:text-primary t-button" data-oid="84198b7ecf">Read the article · <Clock className="h-4 w-4 text-muted-foreground" data-oid="f1a48f8551" />3 min</Link>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-ds-3xl" data-oid="c76f6cad56">
        <div className="mx-auto max-w-[1320px] px-ds-lg" data-oid="a05ee00213">
          <Reveal className="max-w-[760px]">
            <p className="text-primary t-eyebrow" data-oid="5808ff04bc">EXPLORE THE LIBRARY</p>
            <h2 className="mt-ds-md text-foreground t-h2" data-oid="75c7f43a03">Find ideas for your next project.</h2>
          </Reveal>
          <ul className="mt-ds-xl flex flex-wrap gap-ds-sm" data-oid="bd60884c8a">
            <li className="rounded-full border border-border bg-card px-ds-lg py-ds-sm text-foreground transition-colors hover:border-primary hover:text-primary t-body" data-oid="d7bb74f4c8">Web Development</li>
            <li className="rounded-full border border-border bg-card px-ds-lg py-ds-sm text-foreground transition-colors hover:border-primary hover:text-primary t-body" data-oid="cbaa3ef039">Motion &amp; Interaction</li>
            <li className="rounded-full border border-border bg-card px-ds-lg py-ds-sm text-foreground transition-colors hover:border-primary hover:text-primary t-body" data-oid="c5bbeb2954">Web Applications</li>
            <li className="rounded-full border border-border bg-card px-ds-lg py-ds-sm text-foreground transition-colors hover:border-primary hover:text-primary t-body" data-oid="668d50b941">UI/UX</li>
            <li className="rounded-full border border-border bg-card px-ds-lg py-ds-sm text-foreground transition-colors hover:border-primary hover:text-primary t-body" data-oid="8e46e94ec7">AI &amp; Automation</li>
            <li className="rounded-full border border-border bg-card px-ds-lg py-ds-sm text-foreground transition-colors hover:border-primary hover:text-primary t-body" data-oid="1ac0bb7b7d">SEO</li>
            <li className="rounded-full border border-border bg-card px-ds-lg py-ds-sm text-foreground transition-colors hover:border-primary hover:text-primary t-body" data-oid="d07ce004ca">Business Technology</li>
          </ul>
        </div>
      </section>

      <PageCta variant="band"
        title="Let’s talk about what you are building."
        text="If an article raises a question about your own project, we can discuss the requirements and help identify a sensible next step."
        cta="Contact Experibyte"
      />
    </main>
  )
}
