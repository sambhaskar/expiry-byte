import { Link } from "react-router-dom"
import { ArrowRight, Check, Code2, Compass, PenTool, Rocket } from "lucide-react"
import { PageHero } from "../components/PageHero"
import { PageCta } from "../components/PageCta"
import { Reveal } from "../components/Reveal"
import { assetPath } from "../lib/assetPath"
import { usePageMeta } from "../lib/meta"

export default function Process() {
  usePageMeta("Our Process | Experibyte", "How Experibyte projects move from discovery and design to build, launch and ongoing improvement, with a written quote before work begins.")
  return (
    <main className="min-h-screen bg-background" data-oid="1c128547f7" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <PageHero
        eyebrow="HOW WE WORK"
        title="Good outcomes start with a clear process."
        intro="From the first conversation to the final launch, we break a project into understandable stages. You can review the direction, understand the decisions and know what comes next."
        image={assetPath("mercury-stock/adobe-stock-555300648-15be27d29267.jpg")}
        imageAlt="Team planning a project with sticky notes on a glass wall"
      >
        <Link to="/contact" className="group inline-flex items-center gap-ds-sm rounded-full bg-primary px-ds-lg py-ds-md text-primary-foreground transition-[background-color,color,box-shadow] duration-300 ease-out t-button" data-oid="936b13971a">
          Start a Project
          <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5 motion-reduce:transition-none" data-oid="36ff214afc" />
        </Link>
      </PageHero>

      <section className="bg-card py-ds-3xl" data-oid="23fd7e9f76">
        <div className="relative mx-auto max-w-[1100px] px-ds-lg" data-oid="304df352dd">
          <div className="pointer-events-none absolute bottom-0 left-[calc(1.5rem+27px)] top-0 w-[2px] bg-border" data-oid="99ede53051" />
          <ol className="flex flex-col gap-ds-2xl" data-oid="231df2aee2">
            <li id="discover" className="relative grid scroll-mt-[6rem] gap-ds-lg pl-[88px]" data-oid="72c38d4ee3">
              <span className="absolute left-0 top-0 flex h-14 w-14 items-center justify-center rounded-full bg-primary" data-oid="4094143c07"><Compass className="h-6 w-6 text-primary-foreground" data-oid="516c98ea49" /></span>
              <Reveal>
                <p className="text-primary t-eyebrow" data-oid="652b412f8f">01 · UNDERSTAND</p>
                <h2 className="mt-ds-sm text-foreground t-h2" data-oid="a0e1343232">First, we understand the problem.</h2>
                <p className="mt-ds-md text-muted-foreground t-lede" data-oid="c77f0ebb21">We discuss your business, audience, goals, must-have features and available content. We clarify the scope and technical dependencies before preparing a written quote with the agreed deliverables and pricing.</p>
                <ul className="mt-ds-lg grid gap-ds-sm sm:grid-cols-2" data-oid="92a5669ead">
                  <li className="flex items-center gap-ds-sm rounded-md bg-background p-ds-md text-foreground t-body" data-oid="09423d3bd8"><Check className="h-4 w-4 shrink-0 text-primary" data-oid="9020272734" />Business and user goals.</li>
                  <li className="flex items-center gap-ds-sm rounded-md bg-background p-ds-md text-foreground t-body" data-oid="acb04fcf94"><Check className="h-4 w-4 shrink-0 text-primary" data-oid="b2d6dbe914" />Page or feature requirements.</li>
                  <li className="flex items-center gap-ds-sm rounded-md bg-background p-ds-md text-foreground t-body" data-oid="94f0d3c8cd"><Check className="h-4 w-4 shrink-0 text-primary" data-oid="c06bedc9dc" />Design references and content needs.</li>
                  <li className="flex items-center gap-ds-sm rounded-md bg-background p-ds-md text-foreground t-body" data-oid="d7cd0f3bc1"><Check className="h-4 w-4 shrink-0 text-primary" data-oid="9a91aba9f5" />Initial scope, quote and milestones.</li>
                </ul>
              </Reveal>
            </li>
            <li id="design" className="relative grid scroll-mt-[6rem] gap-ds-lg pl-[88px]" data-oid="767eb33541">
              <span className="absolute left-0 top-0 flex h-14 w-14 items-center justify-center rounded-full bg-primary" data-oid="e30be03e8d"><PenTool className="h-6 w-6 text-primary-foreground" data-oid="3fcf2f945d" /></span>
              <Reveal>
                <p className="text-primary t-eyebrow" data-oid="effc839406">02 · VISUALISE</p>
                <h2 className="mt-ds-sm text-foreground t-h2" data-oid="62a780fbe9">Next, we make the idea tangible.</h2>
                <p className="mt-ds-md text-muted-foreground t-lede" data-oid="98e2d51862">We define page hierarchy, user flows and visual direction, then design the key screens and interactions. You review the work and provide consolidated feedback within the agreed revision rounds.</p>
                <ul className="mt-ds-lg grid gap-ds-sm sm:grid-cols-2" data-oid="b1edd00ac9">
                  <li className="flex items-center gap-ds-sm rounded-md bg-background p-ds-md text-foreground t-body" data-oid="4796deecdd"><Check className="h-4 w-4 shrink-0 text-primary" data-oid="daacc7b0f5" />Information architecture and wireframes where required.</li>
                  <li className="flex items-center gap-ds-sm rounded-md bg-background p-ds-md text-foreground t-body" data-oid="ba345e2557"><Check className="h-4 w-4 shrink-0 text-primary" data-oid="e1b076fcdd" />Responsive UI design.</li>
                  <li className="flex items-center gap-ds-sm rounded-md bg-background p-ds-md text-foreground t-body" data-oid="3ae6e39b73"><Check className="h-4 w-4 shrink-0 text-primary" data-oid="986794cb8a" />Animation or interaction planning.</li>
                  <li className="flex items-center gap-ds-sm rounded-md bg-background p-ds-md text-foreground t-body" data-oid="778ec3837f"><Check className="h-4 w-4 shrink-0 text-primary" data-oid="7ef8334a2b" />Review and approval milestones.</li>
                </ul>
              </Reveal>
            </li>
            <li id="build" className="relative grid scroll-mt-[6rem] gap-ds-lg pl-[88px]" data-oid="8d6e78b192">
              <span className="absolute left-0 top-0 flex h-14 w-14 items-center justify-center rounded-full bg-primary" data-oid="8f0bdb07b3"><Code2 className="h-6 w-6 text-primary-foreground" data-oid="a195110df8" /></span>
              <Reveal>
                <p className="text-primary t-eyebrow" data-oid="450159a045">03 · ENGINEER</p>
                <h2 className="mt-ds-sm text-foreground t-h2" data-oid="d057ddedb6">Then, we bring it to life.</h2>
                <p className="mt-ds-md text-muted-foreground t-lede" data-oid="3ecf2f2c5b">Once the direction is approved, we develop the website or application, integrate relevant features and test the experience. We consider responsiveness, accessibility, speed and compatibility throughout implementation.</p>
                <ul className="mt-ds-lg grid gap-ds-sm sm:grid-cols-2" data-oid="92287c908a">
                  <li className="flex items-center gap-ds-sm rounded-md bg-background p-ds-md text-foreground t-body" data-oid="df8d072a19"><Check className="h-4 w-4 shrink-0 text-primary" data-oid="13d6c89d1b" />Front-end and application development.</li>
                  <li className="flex items-center gap-ds-sm rounded-md bg-background p-ds-md text-foreground t-body" data-oid="a5412b7eed"><Check className="h-4 w-4 shrink-0 text-primary" data-oid="263e119822" />Integrations included in scope.</li>
                  <li className="flex items-center gap-ds-sm rounded-md bg-background p-ds-md text-foreground t-body" data-oid="d7beae96f1"><Check className="h-4 w-4 shrink-0 text-primary" data-oid="dee5bece73" />Device and browser testing.</li>
                  <li className="flex items-center gap-ds-sm rounded-md bg-background p-ds-md text-foreground t-body" data-oid="3531833803"><Check className="h-4 w-4 shrink-0 text-primary" data-oid="1e62176af0" />Performance and technical checks.</li>
                </ul>
              </Reveal>
            </li>
            <li id="launch-grow" className="relative grid scroll-mt-[6rem] gap-ds-lg pl-[88px]" data-oid="54dea542ad">
              <span className="absolute left-0 top-0 flex h-14 w-14 items-center justify-center rounded-full bg-foreground/[0.06]" data-oid="295440d1da"><Rocket className="h-6 w-6 text-secondary" data-oid="ccd98cf773" /></span>
              <Reveal>
                <p className="text-primary t-eyebrow" data-oid="7f05d333df">04 · EVOLVE</p>
                <h2 className="mt-ds-sm text-foreground t-h2" data-oid="87841fd769">Finally, we launch—and plan what comes next.</h2>
                <p className="mt-ds-md text-muted-foreground t-lede" data-oid="08e3292f6a">We support deployment and handover, share relevant management guidance and provide post-launch bug-fix support according to the selected package or proposal. Future enhancements can be planned as the business evolves.</p>
                <ul className="mt-ds-lg grid gap-ds-sm sm:grid-cols-2" data-oid="8232c73798">
                  <li className="flex items-center gap-ds-sm rounded-md bg-background p-ds-md text-foreground t-body" data-oid="dc7a323cc3"><Check className="h-4 w-4 shrink-0 text-primary" data-oid="2fd387abab" />Launch and handover.</li>
                  <li className="flex items-center gap-ds-sm rounded-md bg-background p-ds-md text-foreground t-body" data-oid="def71c650b"><Check className="h-4 w-4 shrink-0 text-primary" data-oid="9397898a5e" />Content management guidance where applicable.</li>
                  <li className="flex items-center gap-ds-sm rounded-md bg-background p-ds-md text-foreground t-body" data-oid="af237ccbf6"><Check className="h-4 w-4 shrink-0 text-primary" data-oid="2b55ac8dcb" />Agreed post-launch support.</li>
                  <li className="flex items-center gap-ds-sm rounded-md bg-background p-ds-md text-foreground t-body" data-oid="41fc61a396"><Check className="h-4 w-4 shrink-0 text-primary" data-oid="a38742529a" />Optional maintenance and feature improvements.</li>
                </ul>
              </Reveal>
            </li>
          </ol>
        </div>
      </section>

      <PageCta variant="editorial"
        title="Tell us your goal. We’ll help map the route."
        text="Whether you need a single landing page or a more complex application, we can begin with a discussion of the desired outcome and scope."
        cta="Book a Project Discussion"
      />
    </main>
  )
}
