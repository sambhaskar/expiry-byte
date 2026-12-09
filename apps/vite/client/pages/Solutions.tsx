import { useState } from "react"
import { Link } from "react-router-dom"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, Building, Check, GraduationCap, HeartPulse, Palette, Rocket, ShoppingBag, ChevronDown } from "lucide-react"
import { PageHero } from "../components/PageHero"
import { PageCta } from "../components/PageCta"
import { usePageMeta } from "../lib/meta"

const industries = {
  startups: {
    eyebrow: "FROM CONCEPT TO PRODUCT",
    title: "Launch with focus. Grow with a plan.",
    text: "Start with a product landing page, a usable MVP or a dashboard for early customers. We can define essential features, build the initial experience and support later improvements.",
    points: ["Product launch websites.", "MVP web applications.", "Subscription and account experiences.", "Admin dashboards."],
    cta: "Discuss a Startup Project",
    Icon: Rocket,
  },
  ecommerce: {
    eyebrow: "PRODUCTS THAT DESERVE ATTENTION",
    title: "Create shopping journeys that put your products first.",
    text: "We can develop storefront experiences, campaign landing pages and interactive product presentations, with integrations chosen around the way your business sells and operates.",
    points: ["Storefront and product pages.", "Animated product storytelling.", "Checkout and payment integrations.", "Campaign-specific landing pages."],
    cta: "Discuss an E-commerce Project",
    Icon: ShoppingBag,
  },
  healthcare: {
    eyebrow: "CLEAR INFORMATION. EASIER ACCESS.",
    title: "Help patients find answers and take the next step.",
    text: "A healthcare website should make essential information easy to navigate. We can create doctor profiles, service pages and appointment flows, with privacy and regulatory requirements considered in the project scope.",
    points: ["Clinic and hospital websites.", "Doctor and service directories.", "Appointment request interfaces.", "Patient FAQ experiences."],
    cta: "Discuss a Healthcare Website",
    Icon: HeartPulse,
  },
  property: {
    eyebrow: "SHOWCASE SPACES CLEARLY",
    title: "Property discovery without the friction.",
    text: "Organise projects, amenities and property details in an accessible experience with clear enquiry paths and optional richer visual presentations.",
    points: ["Property listings and filters.", "Project presentation pages.", "Virtual-tour or 3D integrations where available.", "Lead forms and enquiry routing."],
    cta: "Discuss a Property Website",
    Icon: Building,
  },
  education: {
    eyebrow: "MAKE LEARNING MORE ACCESSIBLE",
    title: "Digital platforms for educators and learners.",
    text: "From course information pages to membership-based learning applications, we develop experiences that make content, enrolment and learner progress easier to manage.",
    points: ["Course and programme websites.", "Student portals.", "Learning dashboards.", "Subscriptions and enrolment interfaces."],
    cta: "Discuss an Education Platform",
    Icon: GraduationCap,
  },
  agencies: {
    eyebrow: "A DEVELOPMENT PARTNER",
    title: "Your design. Carefully brought to life.",
    text: "For studios that need reliable technical execution, we support responsive development, animation implementation and design-to-code workflows, including white-label arrangements where agreed.",
    points: ["Figma-to-code development.", "Campaign microsites.", "Interactive websites.", "Agency development support."],
    cta: "Explore Agency Partnerships",
    Icon: Palette,
  },
} as const

type Key = keyof typeof industries

function Industries() {
  const [active, setActive] = useState<Key>("startups")
  const current = industries[active]
  const Icon = current.Icon

  return (
    <section id="industries" className="scroll-mt-[6rem] bg-card py-ds-3xl" data-oid="939427d0cb" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-[1320px] px-ds-lg" data-oid="65b8ab359a">
        {/* Phones: a dropdown. Tablets and up keep the pills below. */}
        <div className="relative border-b border-border pb-ds-md md:hidden">
          <label htmlFor="industry-select" className="sr-only">Choose your industry</label>
          <select
            id="industry-select"
            value={active}
            onChange={(event) => setActive(event.target.value as Key)}
            className="h-14 w-full appearance-none rounded-full border border-primary bg-primary pl-ds-lg pr-[3.25rem] text-primary-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 t-button"
          >
            <option value="startups" className="bg-card text-foreground">Startups &amp; SaaS</option>
            <option value="ecommerce" className="bg-card text-foreground">E-commerce &amp; D2C</option>
            <option value="healthcare" className="bg-card text-foreground">Healthcare &amp; Clinics</option>
            <option value="property" className="bg-card text-foreground">Real Estate &amp; Property</option>
            <option value="education" className="bg-card text-foreground">Education &amp; Learning</option>
            <option value="agencies" className="bg-card text-foreground">Agencies &amp; Creative Teams</option>
          </select>
          <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-ds-lg top-[calc(50%-0.5rem)] h-5 w-5 -translate-y-1/2 text-primary-foreground" />
        </div>
        <div role="tablist" aria-label="Industries" className="hidden flex-wrap gap-ds-sm border-b border-border pb-ds-md md:flex" data-oid="9167a6c342">
          <button type="button" role="tab" aria-selected={active === "startups"} onClick={() => setActive("startups")} className="rounded-full border border-border px-ds-md py-ds-sm text-muted-foreground transition-colors hover:text-foreground aria-selected:border-primary aria-selected:bg-primary aria-selected:text-primary-foreground t-button" data-oid="6ca6e56bbb">Startups &amp; SaaS</button>
          <button type="button" role="tab" aria-selected={active === "ecommerce"} onClick={() => setActive("ecommerce")} className="rounded-full border border-border px-ds-md py-ds-sm text-muted-foreground transition-colors hover:text-foreground aria-selected:border-primary aria-selected:bg-primary aria-selected:text-primary-foreground t-button" data-oid="52f3062a18">E-commerce &amp; D2C</button>
          <button type="button" role="tab" aria-selected={active === "healthcare"} onClick={() => setActive("healthcare")} className="rounded-full border border-border px-ds-md py-ds-sm text-muted-foreground transition-colors hover:text-foreground aria-selected:border-primary aria-selected:bg-primary aria-selected:text-primary-foreground t-button" data-oid="892817a75c">Healthcare &amp; Clinics</button>
          <button type="button" role="tab" aria-selected={active === "property"} onClick={() => setActive("property")} className="rounded-full border border-border px-ds-md py-ds-sm text-muted-foreground transition-colors hover:text-foreground aria-selected:border-primary aria-selected:bg-primary aria-selected:text-primary-foreground t-button" data-oid="90bdccecf3">Real Estate &amp; Property</button>
          <button type="button" role="tab" aria-selected={active === "education"} onClick={() => setActive("education")} className="rounded-full border border-border px-ds-md py-ds-sm text-muted-foreground transition-colors hover:text-foreground aria-selected:border-primary aria-selected:bg-primary aria-selected:text-primary-foreground t-button" data-oid="44fe0d75db">Education &amp; Learning</button>
          <button type="button" role="tab" aria-selected={active === "agencies"} onClick={() => setActive("agencies")} className="rounded-full border border-border px-ds-md py-ds-sm text-muted-foreground transition-colors hover:text-foreground aria-selected:border-primary aria-selected:bg-primary aria-selected:text-primary-foreground t-button" data-oid="d4d1ce8311">Agencies &amp; Creative Teams</button>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            role="tabpanel"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="grid gap-ds-2xl pt-ds-2xl lg:grid-cols-[1.2fr_1fr]" data-oid="da4f2bc18a"
          >
            <div data-oid="21fcd0e2a4">
              <span className="flex h-14 w-14 items-center justify-center rounded-md bg-muted" data-oid="a373b0a45a"><Icon className="h-7 w-7 text-primary" /></span>
              <p className="mt-ds-lg text-primary t-eyebrow" data-oid="04f6f4daa9">{current.eyebrow}</p>
              <h2 className="mt-ds-sm text-foreground t-h2" data-oid="2fb79c7340">{current.title}</h2>
              <p className="mt-ds-lg text-muted-foreground t-lede" data-oid="b7165d071d">{current.text}</p>
              <Link to="/contact" className="group mt-ds-xl inline-flex items-center gap-ds-sm rounded-full bg-primary px-ds-lg py-ds-md text-primary-foreground transition-[background-color,color,box-shadow] duration-300 ease-out t-button" data-oid="f85c78e793" data-oid-text-editable="false">
                {current.cta}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5 motion-reduce:transition-none" data-oid="ac434a2193" />
              </Link>
            </div>
            <ul className="flex flex-col gap-ds-sm self-center" data-oid="80dc628845">
              {current.points.map((point, index) => (
                <li key={index} className="flex items-center gap-ds-md rounded-md border border-border bg-background p-ds-lg" data-oid="721f6c5062" data-oid-shared="true" data-oid-instance-targetable="true">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary" data-oid="0369c527a3" data-oid-shared="true" data-oid-instance-targetable="true"><Check className="h-4 w-4 text-primary-foreground" data-oid="bbbc8370ba" data-oid-shared="true" data-oid-instance-targetable="true" /></span>
                  <span className="text-foreground t-body" data-oid="7919acf9d3" data-oid-shared="true" data-oid-instance-targetable="true">{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

export default function Solutions() {
  usePageMeta("Solutions by Business Need | Experibyte", "Digital solutions for startups, e-commerce, healthcare, real estate, education, agencies and other businesses.")
  return (
    <main className="min-h-screen bg-background" data-oid="31cfe66fd4" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <PageHero
        eyebrow="SOLUTIONS BY BUSINESS NEED"
        title="Your industry is different."
        accent="Your digital experience should reflect it."
        intro="We adapt websites, applications and integrations to the people, content and workflows involved. Explore common business needs and the types of digital solutions we can help build."
      >
        <Link to="/contact" className="group inline-flex items-center gap-ds-sm rounded-full bg-primary px-ds-lg py-ds-md text-primary-foreground transition-[background-color,color,box-shadow] duration-300 ease-out t-button" data-oid="e26bd4aa2c">
          Tell Us About Your Business
          <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5 motion-reduce:transition-none" data-oid="2b5a773400" />
        </Link>
      </PageHero>
      <Industries />
      <PageCta variant="steps"
        eyebrow="BUILT AROUND THE BRIEF"
        title="Tell us what your business needs to do."
        text="We also work on use cases relevant to hospitality, manufacturing, professional services, fitness, travel, automobile services, non-profits and more. The best starting point is your actual workflow—not a fixed industry template."
        cta="Start a Conversation"
      />
    </main>
  )
}
