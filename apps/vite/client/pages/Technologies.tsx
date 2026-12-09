import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { AppWindow, ArrowRight, Cloud, CreditCard, Database, FileText, KeyRound, Layers, Plug, Sparkles } from "lucide-react"
import { PageHero } from "../components/PageHero"
import { PageCta } from "../components/PageCta"
import { Reveal } from "../components/Reveal"
import { usePageMeta } from "../lib/meta"

export default function Technologies() {
  usePageMeta("Technologies | Experibyte", "The technology approach behind Experibyte websites and applications: React, Next.js, HTML, CSS and JavaScript, motion, integrations and design-to-code.")
  return (
    <main className="min-h-screen bg-background" data-oid="7bd3a498cc" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <PageHero
        eyebrow="OUR TECHNOLOGY APPROACH"
        title="The right tools for the right experience."
        intro="Great technology choices start with the product, not a trend. We select tools and frameworks based on the required interactions, content workflows, integrations, maintenance needs and long-term direction."
      >
        <Link to="/contact" className="group inline-flex items-center gap-ds-sm rounded-full bg-primary px-ds-lg py-ds-md text-primary-foreground transition-[background-color,color,box-shadow] duration-300 ease-out t-button" data-oid="8973462198">
          Discuss Your Technical Needs
          <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5 motion-reduce:transition-none" data-oid="632787fbed" />
        </Link>
      </PageHero>

      <section className="pb-ds-2xl" data-oid="8065bb7124">
        <ul className="mx-auto grid max-w-[1320px] gap-ds-md px-ds-lg sm:grid-cols-2 lg:grid-cols-4" data-oid="ecef0563e4">
          <li className="rounded-lg border border-border bg-card p-ds-lg" data-oid="77263b70cc"><AppWindow className="h-7 w-7 text-primary" data-oid="00028b693a" /><h2 className="mt-ds-md text-foreground t-title" data-oid="bc2689cfc8">Interface</h2><p className="mt-ds-xs text-muted-foreground t-body" data-oid="889b5096af">React, Next.js, HTML, CSS &amp; JavaScript</p></li>
          <li className="rounded-lg border border-border bg-card p-ds-lg" data-oid="efc0ab6eae"><Sparkles className="h-7 w-7 text-primary" data-oid="8bc2b067d8" /><h2 className="mt-ds-md text-foreground t-title" data-oid="74768aa7af">Motion</h2><p className="mt-ds-xs text-muted-foreground t-body" data-oid="accc1ae8c0">Scroll interactions and transitions</p></li>
          <li className="rounded-lg border border-border bg-card p-ds-lg" data-oid="b44f5b1562"><Database className="h-7 w-7 text-primary" data-oid="59017fbc4d" /><h2 className="mt-ds-md text-foreground t-title" data-oid="145512aa10">Application</h2><p className="mt-ds-xs text-muted-foreground t-body" data-oid="70eaa0de5c">Authentication, databases and APIs</p></li>
          <li className="rounded-lg border border-border bg-card p-ds-lg" data-oid="a50f45b5cf"><Layers className="h-7 w-7 text-primary" data-oid="a61f27553d" /><h2 className="mt-ds-md text-foreground t-title" data-oid="5c94f38540">Platform</h2><p className="mt-ds-xs text-muted-foreground t-body" data-oid="805d0b50f4">Payments, content tools and cloud</p></li>
        </ul>
      </section>

      <section id="front-end" className="bg-card py-ds-3xl" data-oid="49d6de55d3">
        <div className="mx-auto grid max-w-[1320px] gap-ds-2xl px-ds-lg lg:grid-cols-2" data-oid="4a8785f173">
          <Reveal>
            <p className="text-primary t-eyebrow" data-oid="4d33e63076">BUILT FOR THE WEB</p>
            <h2 className="mt-ds-md text-foreground t-h2" data-oid="74ba6b43d3">Fast, flexible interfaces.</h2>
            <p className="mt-ds-lg text-muted-foreground t-lede" data-oid="c7ad44fdff">Our current offering includes websites and templates built with modern web technologies such as React, Next.js and HTML, CSS and JavaScript. These technologies can support everything from focused landing pages to dynamic interfaces.</p>
          </Reveal>
          <ul className="flex flex-col gap-ds-sm" data-oid="09765240fe">
            <li className="flex items-center gap-ds-lg rounded-lg border border-border bg-background p-ds-lg" data-oid="51412f0263"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-primary text-sm text-primary-foreground t-art" data-oid="c1ea88754a">R</span><div data-oid="0bef14ad3a"><h3 className="text-xl text-foreground t-art" data-oid="065aceb003">React</h3><p className="text-[15px] text-muted-foreground t-art" data-oid="98f5aac1fb">Component-based user interfaces.</p></div></li>
            <li className="flex items-center gap-ds-lg rounded-lg border border-border bg-background p-ds-lg" data-oid="81b488bb34"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-background text-sm text-foreground t-art" data-oid="2c63aeb0f9">N</span><div data-oid="786f62ae9a"><h3 className="text-xl text-foreground t-art" data-oid="4f913a868e">Next.js</h3><p className="text-[15px] text-muted-foreground t-art" data-oid="d1f1a70fe6">Application and content-driven website foundations.</p></div></li>
            <li className="flex items-center gap-ds-lg rounded-lg border border-border bg-background p-ds-lg" data-oid="c592925c8b"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-secondary text-sm text-foreground t-art" data-oid="44f1dc0e69">&lt;/&gt;</span><div data-oid="8116d93c75"><h3 className="text-xl text-foreground t-art" data-oid="cf59d02b8f">HTML, CSS &amp; JavaScript</h3><p className="text-[15px] text-muted-foreground t-art" data-oid="6d82e7ad57">Essential technologies for accessible browser experiences.</p></div></li>
          </ul>
        </div>
      </section>

      <section id="motion" className="bg-background py-ds-3xl" data-oid="2565268d3d">
        <div className="mx-auto grid max-w-[1320px] items-center gap-ds-2xl px-ds-lg lg:grid-cols-2" data-oid="d34d5d3fcf">
          <div aria-hidden="true" className="relative h-[320px] overflow-hidden rounded-lg bg-primary" data-oid="c4e90ce5cd">
            <motion.div className="absolute left-[10%] top-[20%] h-24 w-24 rounded-lg bg-primary-foreground/90" animate={{ x: [0, 260, 0], rotate: [0, 90, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} data-oid="a635436c81" />
            <motion.div className="absolute bottom-[18%] left-[30%] h-16 w-16 rounded-full bg-secondary" animate={{ y: [0, -80, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} data-oid="9d9cfe70c0" />
          </div>
          <Reveal>
            <p className="text-primary t-eyebrow" data-oid="f4c505b847">MOVEMENT WITH PURPOSE</p>
            <h2 className="mt-ds-md text-foreground t-h2" data-oid="2447be111c">Bring interfaces to life thoughtfully.</h2>
            <p className="mt-ds-lg text-muted-foreground t-lede" data-oid="3fcc072f88">Animated websites can combine scroll interactions, transitions and media to explain a story or product. We choose an implementation suited to the design while keeping responsiveness and reduced-motion accessibility in view.</p>
          </Reveal>
        </div>
      </section>

      <section id="integrations" className="bg-card py-ds-3xl" data-oid="3ba68071f9">
        <div className="mx-auto grid max-w-[1320px] items-center gap-ds-2xl px-ds-lg lg:grid-cols-2" data-oid="16d2ae5544">
          <Reveal>
            <p className="text-primary t-eyebrow" data-oid="7888f68678">CONNECTED EXPERIENCES</p>
            <h2 className="mt-ds-md text-foreground t-h2" data-oid="89ddd1a47f">Technology that works with your business.</h2>
            <p className="mt-ds-lg text-muted-foreground t-lede" data-oid="226433f70b">Depending on project requirements, applications may involve authentication, databases, APIs, payment systems, content management tools and cloud deployment. We define the architecture and service dependencies during discovery.</p>
          </Reveal>
          <div aria-hidden="true" className="grid grid-cols-3 gap-ds-sm" data-oid="9b85543b4b">
            <div className="flex flex-col items-center gap-ds-sm rounded-md border border-border bg-background p-ds-lg" data-oid="f1f344c76c"><KeyRound className="h-6 w-6 text-primary" data-oid="f0a11d0a08" /><span className="text-foreground t-small" data-oid="2f1b623e6c">Auth</span></div>
            <div className="flex flex-col items-center gap-ds-sm rounded-md border border-border bg-background p-ds-lg" data-oid="29f6f18ff3"><Database className="h-6 w-6 text-primary" data-oid="63f75722da" /><span className="text-foreground t-small" data-oid="06a2676e9c">Database</span></div>
            <div className="flex flex-col items-center gap-ds-sm rounded-md border border-border bg-background p-ds-lg" data-oid="052d3a3f08"><Plug className="h-6 w-6 text-primary" data-oid="3a2562086b" /><span className="text-foreground t-small" data-oid="27ac98e719">APIs</span></div>
            <div className="flex flex-col items-center gap-ds-sm rounded-md border border-border bg-background p-ds-lg" data-oid="87177e668b"><CreditCard className="h-6 w-6 text-primary" data-oid="a06e0f0956" /><span className="text-foreground t-small" data-oid="4ec2e461c7">Payments</span></div>
            <div className="flex flex-col items-center gap-ds-sm rounded-md border border-border bg-background p-ds-lg" data-oid="28eaec31ef"><FileText className="h-6 w-6 text-primary" data-oid="7b20309cee" /><span className="text-foreground t-small" data-oid="d02c591866">CMS</span></div>
            <div className="flex flex-col items-center gap-ds-sm rounded-md bg-primary p-ds-lg" data-oid="4c574d468c"><Cloud className="h-6 w-6 text-primary-foreground" data-oid="506290a8b1" /><span className="text-primary-foreground t-small" data-oid="0cd6710422">Cloud</span></div>
          </div>
        </div>
      </section>

      <section id="design-to-code" className="bg-background py-ds-3xl" data-oid="163f0e8bf2">
        <div className="mx-auto max-w-[1320px] px-ds-lg" data-oid="bb89c56e6d">
          <Reveal className="max-w-[820px]">
            <p className="text-primary t-eyebrow" data-oid="2913dca752">FROM DESIGN TO DEVELOPMENT</p>
            <h2 className="mt-ds-md text-foreground t-h2" data-oid="14a44192cf">Reduce the gap between approved screens and working code.</h2>
            <p className="mt-ds-lg text-muted-foreground t-lede" data-oid="d63f160719">We can work from Figma, Adobe XD or Photoshop designs and translate approved layouts into responsive pages. For ongoing projects, component consistency and maintainability help teams update the product with confidence.</p>
          </Reveal>
          <div className="mt-ds-xl grid items-center gap-ds-md md:grid-cols-[1fr_auto_1fr]" data-oid="c991da24e5">
            <figure className="rounded-lg border-2 border-dashed border-border bg-card p-ds-lg" data-oid="49683d832c">
              <figcaption className="text-muted-foreground t-label" data-oid="02d6f54507">Approved design</figcaption>
              <p className="mt-ds-lg text-4xl text-foreground t-art" data-oid="f19c9a4786">Hello.</p>
              <div className="mt-ds-md h-3 w-2/3 rounded-full bg-muted" data-oid="1b7a51696f" />
            </figure>
            <ArrowRight aria-hidden="true" className="mx-auto h-8 w-8 text-primary" data-oid="e6bd9a6e72" />
            <figure className="rounded-lg bg-primary p-ds-lg" data-oid="287e87d1a4">
              <figcaption className="text-primary-foreground/80 t-label" data-oid="fe31673b15">Responsive page</figcaption>
              <p className="mt-ds-lg text-4xl text-primary-foreground t-art" data-oid="2fe7b8f467">Hello.</p>
              <div className="mt-ds-md h-3 w-2/3 rounded-full bg-primary-foreground/30" data-oid="76ab6dc687" />
            </figure>
          </div>
        </div>
      </section>

      <div aria-hidden="true" className="overflow-hidden border-y border-border bg-card py-ds-lg" data-oid="6feb2c8d06">
        <motion.div className="flex w-max gap-ds-2xl" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} data-oid="b8d92bd019">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="whitespace-nowrap text-foreground/10 t-marquee" data-oid="19299fbcbe" data-oid-shared="true" data-oid-instance-targetable="true">TECHNOLOGY SERVES THE OUTCOME ·</span>
          ))}
        </motion.div>
      </div>

      <PageCta variant="terminal"
        title="Not sure which stack your project needs?"
        text="Describe the functionality, audience and existing systems. We can recommend a practical technical direction as part of the project discussion."
        cta="Talk to Us About Your Project"
      />
    </main>
  )
}
