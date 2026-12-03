import { Link } from "react-router-dom"
import { ArrowRight, Gauge, Handshake, Lightbulb, PenTool, Wrench } from "lucide-react"
import { PageHero } from "../components/PageHero"
import { PageCta } from "../components/PageCta"
import { Reveal } from "../components/Reveal"
import { assetPath } from "../lib/assetPath"
import { usePageMeta } from "../lib/meta"

export default function About() {
  usePageMeta("About Experibyte – Design & Web Engineering", "Learn about Experibyte’s approach to design, web engineering, motion and business-focused digital technology.")
  return (
    <main className="min-h-screen bg-background" data-oid="e717e5a4e1" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <PageHero
        eyebrow="ABOUT EXPERIBYTE"
        title="A creative approach."
        accent="An engineering mindset."
        intro="Experibyte brings web design, development, motion and practical AI together to help businesses create better digital experiences. We believe a successful product should look considered, feel intuitive and support a clear business goal."
        image={assetPath("mercury-stock/adobe-stock-627260295-75d1bde1cfc9.jpg")}
        imageAlt="Designers and developers reviewing an interface on a whiteboard"
      >
        <Link to="/contact" className="group inline-flex items-center gap-ds-sm rounded-full bg-primary px-ds-lg py-ds-md text-primary-foreground transition-[background-color,color,box-shadow] duration-300 ease-out t-button" data-oid="faec446c94">
          Work With Us
          <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5 motion-reduce:transition-none" data-oid="fb9ef9ddfa" />
        </Link>
      </PageHero>

      <div aria-hidden="true" className="border-y border-border bg-card py-ds-lg" data-oid="36e169d4a1">
        <p className="text-center text-foreground t-name" data-oid="c838a11d6c">Experi<span className="text-primary" data-oid="f8694388d1">byte</span></p>
      </div>

      <section id="perspective" className="bg-background py-ds-3xl" data-oid="9898fba917">
        <div className="mx-auto grid max-w-[1320px] gap-[20px] px-ds-lg lg:grid-cols-2 lg:gap-ds-2xl" data-oid="1fa26bc0a5">
          <Reveal>
            <p className="text-primary t-eyebrow" data-oid="e796a4bbe6">WHAT DRIVES US</p>
            <h2 className="mt-ds-md text-foreground t-h2" data-oid="decacc36fe">Technology should make good ideas easier to experience.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-muted-foreground t-lede" data-oid="4861081965">The best websites do more than display information. They guide people, explain value and make important tasks feel simple. Our work begins by understanding what the experience needs to achieve—and only then deciding how to build it.</p>
          </Reveal>
        </div>
      </section>

      <section id="principles" className="bg-card py-ds-3xl" data-oid="1db11d5703">
        <div className="mx-auto max-w-[1320px] px-ds-lg" data-oid="b1454a9689">
          <Reveal className="max-w-[760px]">
            <p className="text-primary t-eyebrow" data-oid="64a88b0a16">OUR PRINCIPLES</p>
            <h2 className="mt-ds-md text-foreground t-h2" data-oid="38c6a7b400">Clear thinking, thoughtful execution.</h2>
            <p className="mt-ds-lg text-muted-foreground t-lede" data-oid="9819095b43">We keep the design process collaborative and the technical process transparent, so you always understand what is being built and why.</p>
          </Reveal>
          <ul className="mt-ds-2xl grid gap-ds-md sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5" data-oid="adc1f58af8">
            <li className="rounded-lg border border-border bg-background p-ds-lg" data-oid="af8785173d">
              <Lightbulb className="h-7 w-7 text-primary" data-oid="795600ceb5" />
              <h3 className="mt-ds-lg text-foreground t-title" data-oid="0e1861e706">Clarity</h3>
              <p className="mt-ds-sm text-muted-foreground t-body" data-oid="13012bd124">Straightforward communication and defined scopes.</p>
            </li>
            <li className="rounded-lg border border-border bg-background p-ds-lg" data-oid="e0629c6ea0">
              <PenTool className="h-7 w-7 text-primary" data-oid="b43808f591" />
              <h3 className="mt-ds-lg text-foreground t-title" data-oid="ba3cd720ff">Craft</h3>
              <p className="mt-ds-sm text-muted-foreground t-body" data-oid="bc93b81c24">Attention to design, interaction and implementation.</p>
            </li>
            <li className="rounded-lg border border-border bg-background p-ds-lg" data-oid="8f1ae100e6">
              <Gauge className="h-7 w-7 text-primary" data-oid="3ec027a9f0" />
              <h3 className="mt-ds-lg text-foreground t-title" data-oid="d6e5cf5fce">Performance</h3>
              <p className="mt-ds-sm text-muted-foreground t-body" data-oid="428fcd6417">Fast, usable experiences across relevant devices.</p>
            </li>
            <li className="rounded-lg border border-border bg-background p-ds-lg" data-oid="580f30b42b">
              <Wrench className="h-7 w-7 text-primary" data-oid="286ce50579" />
              <h3 className="mt-ds-lg text-foreground t-title" data-oid="f6a2d364ef">Practicality</h3>
              <p className="mt-ds-sm text-muted-foreground t-body" data-oid="4a837c0b2d">Tools and features that serve a real purpose.</p>
            </li>
            <li className="rounded-lg border border-border bg-background p-ds-lg" data-oid="f7f5c66981">
              <Handshake className="h-7 w-7 text-primary" data-oid="08430ba218" />
              <h3 className="mt-ds-lg text-foreground t-title" data-oid="f010a4b0f2">Collaboration</h3>
              <p className="mt-ds-sm text-muted-foreground t-body" data-oid="17774ba321">Feedback, milestones and mutual understanding.</p>
            </li>
          </ul>
        </div>
      </section>

      <section id="how-we-work" className="bg-background py-ds-3xl" data-oid="3f949f2e45">
        <div className="mx-auto max-w-[1320px] px-ds-lg" data-oid="e01ea67357">
          <div className="grid gap-[20px] lg:grid-cols-2 lg:items-end lg:gap-ds-xl" data-oid="7439e702dc">
            <Reveal>
              <p className="text-primary t-eyebrow" data-oid="91a9293d9c">PARTNERS, NOT JUST PROJECTS</p>
              <h2 className="mt-ds-md text-foreground t-h2" data-oid="dd96c0e22a">A reliable process from conversation to launch.</h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="text-muted-foreground t-lede" data-oid="a32ea96674">Our website and application projects move through discovery, design, development, testing and handover. We define deliverables and revision rounds up front, then communicate progress throughout the build.</p>
            </Reveal>
          </div>
          <ol className="mt-ds-2xl grid gap-ds-md sm:grid-cols-2 lg:grid-cols-5" data-oid="7c5868393d">
            <li className="rounded-lg bg-card p-ds-lg" data-oid="9f30de9383"><span className="text-primary t-label" data-oid="98877c61ac">Step 1</span><p className="mt-ds-sm text-foreground t-title" data-oid="e8f183aaef">Discovery</p></li>
            <li className="rounded-lg bg-card p-ds-lg" data-oid="b0661a316d"><span className="text-primary t-label" data-oid="96f8dbc7e7">Step 2</span><p className="mt-ds-sm text-foreground t-title" data-oid="9d807dbb87">Design</p></li>
            <li className="rounded-lg bg-card p-ds-lg" data-oid="7471c299d8"><span className="text-primary t-label" data-oid="c32ed33886">Step 3</span><p className="mt-ds-sm text-foreground t-title" data-oid="696565ed4a">Development</p></li>
            <li className="rounded-lg bg-card p-ds-lg" data-oid="d3518e1ac3"><span className="text-primary t-label" data-oid="22c53640a2">Step 4</span><p className="mt-ds-sm text-foreground t-title" data-oid="b7387640d4">Testing</p></li>
            <li className="rounded-lg bg-primary p-ds-lg" data-oid="c021002710"><span className="text-primary-foreground/80 t-label" data-oid="efc7fa396d">Step 5</span><p className="mt-ds-sm text-primary-foreground t-title" data-oid="0cd192420f">Handover</p></li>
          </ol>
          <Link to="/process" className="group mt-ds-xl inline-flex items-center gap-ds-sm rounded-full bg-foreground/[0.06] px-ds-lg py-ds-md text-foreground transition-[background-color,color,box-shadow] duration-300 ease-out hover:bg-primary focus-visible:bg-primary hover:text-primary-foreground focus-visible:text-primary-foreground t-button" data-oid="04dbc7c078">
            Explore Our Process
            <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5 motion-reduce:transition-none" data-oid="7f8488ad30" />
          </Link>
        </div>
      </section>

      <section id="what-to-expect" className="bg-card py-ds-3xl" data-oid="51cb42b2bd">
        <div className="mx-auto grid max-w-[1320px] gap-[20px] px-ds-lg lg:grid-cols-2 lg:gap-ds-2xl" data-oid="58853e2ead">
          <Reveal>
            <p className="text-primary t-eyebrow" data-oid="0ea1842af5">NO UNNECESSARY COMPLEXITY</p>
            <h2 className="mt-ds-md text-foreground t-h2" data-oid="7c832ee091">A clear scope. A clear direction.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-muted-foreground t-lede" data-oid="322d082778">We provide a written quote before development, discuss relevant integrations and technical considerations early, and explain what is included in post-launch support. For custom builds, the final scope reflects the project’s requirements.</p>
          </Reveal>
        </div>
      </section>

      <PageCta variant="split"
        eyebrow="LET’S WORK TOGETHER"
        title="Have a digital challenge? We’d like to hear it."
        text="Share what you are creating, improving or trying to solve. A focused first conversation is often the best place to begin."
        cta="Contact Experibyte"
      />
    </main>
  )
}
