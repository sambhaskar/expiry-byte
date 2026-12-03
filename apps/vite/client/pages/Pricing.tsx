import { useState } from "react"
import { Link } from "react-router-dom"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, Check } from "lucide-react"
import { PageHero } from "../components/PageHero"
import { PageCta } from "../components/PageCta"
import { Reveal } from "../components/Reveal"
import { usePageMeta } from "../lib/meta"

type Plan = { name: string; price: string; features: string[] }
type Pkg = { from: string; eyebrow: string; title: string; text: string; plans: Plan[]; cta: string }

const packages: Record<"websites" | "apps" | "seo", Pkg> = {
  websites: {
    from: "Websites from ₹14,999",
    eyebrow: "WEB DEVELOPMENT",
    title: "Find the right starting point.",
    text: "Our packages are designed for different website needs. Advanced functionality, integrations and custom features are scoped separately where necessary.",
    plans: [
      { name: "Basic Website", price: "Starting at ₹14,999", features: ["Up to 5 standard pages", "Responsive layout", "Subtle animations", "Contact-form setup (subject to hosting)", "Basic on-page SEO", "Two consolidated revision rounds", "Two weeks of post-launch bug-fix support"] },
      { name: "Advanced Website", price: "Custom quote", features: ["Up to 15 pages within the agreed scope", "Custom design", "Content management where specified", "Scroll-reveal animations", "Blog/news section", "SEO and analytics setup", "Three revision rounds", "One month of post-launch bug-fix support"] },
      { name: "Premium Website", price: "Custom quote", features: ["Approved custom page count", "Premium design", "One defined major custom feature", "Payment integration", "Up to two languages", "Advanced interactions where agreed", "Three months of agreed post-launch support"] },
    ],
    cta: "Request Website Pricing",
  },
  apps: {
    from: "Web apps from ₹1,29,999",
    eyebrow: "CUSTOM APPLICATIONS",
    title: "Pricing aligned with product complexity.",
    text: "Software requirements vary with the number of users, workflows, integrations and security needs. The scope determines the final investment.",
    plans: [
      { name: "Starter Web App", price: "Starting at ₹1,29,999", features: ["Responsive UI/UX", "User login", "Role-based access", "Database", "Admin dashboard", "Essential business functionality", "Cloud deployment", "One month of bug-fix support"] },
      { name: "Advanced Web App", price: "Custom quote", features: ["Portals", "Multi-role access", "Workflow automation", "Payments", "Reporting", "Cloud deployment", "Two months of bug-fix support"] },
      { name: "Premium Web App", price: "Custom quote", features: ["Scalable SaaS architecture", "Multi-role access with custom permissions", "Payment gateway integration, subscriptions and invoicing", "Advanced third-party and API integrations", "Real-time functionality", "Workflow automation and email/SMS notifications", "Advanced reporting and analytics dashboards", "Security, audit logs and performance planning", "Staging environment and cloud deployment", "Technical documentation and handover", "Three months of bug-fix support"] },
    ],
    cta: "Request Application Pricing",
  },
  seo: {
    from: "SEO from ₹12,999 per month",
    eyebrow: "ONGOING GROWTH",
    title: "A defined plan for ongoing improvement.",
    text: "SEO plans are scoped around a set of agreed tasks and reporting. Specific search rankings or business results cannot be guaranteed.",
    plans: [
      { name: "Local SEO", price: "Starting at ₹12,999 per month", features: ["Agreed monthly deliverables", "Initial website and Google Business Profile review", "Keyword and local visibility monitoring", "Monthly performance summary"] },
      { name: "Growth SEO", price: "Custom quote", features: ["Agreed technical SEO activities", "Speed checks", "Updates and reporting", "Exact maintenance, edit and campaign inclusions are set out in the proposal"] },
    ],
    cta: "Discuss an SEO Plan",
  },
}

type Key = keyof typeof packages

function Packages() {
  const [active, setActive] = useState<Key>("websites")
  const pkg = packages[active]

  return (
    <section id="packages" className="scroll-mt-[6rem] bg-card py-ds-3xl" data-oid="644f138756" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-[1320px] px-ds-lg" data-oid="e97055ab16">
        <div role="tablist" aria-label="Pricing packages" className="mx-auto flex w-fit gap-ds-xs rounded-full bg-muted p-ds-xs" data-oid="8debd31843">
          <button type="button" role="tab" aria-selected={active === "websites"} onClick={() => setActive("websites")} className="rounded-full px-ds-lg py-ds-sm text-muted-foreground transition-colors hover:text-foreground aria-selected:bg-primary aria-selected:text-primary-foreground aria-selected:shadow-sm t-button" data-oid="9bc42a5406">Websites</button>
          <button type="button" role="tab" aria-selected={active === "apps"} onClick={() => setActive("apps")} className="rounded-full px-ds-lg py-ds-sm text-muted-foreground transition-colors hover:text-foreground aria-selected:bg-primary aria-selected:text-primary-foreground aria-selected:shadow-sm t-button" data-oid="572e1937d6">Web apps</button>
          <button type="button" role="tab" aria-selected={active === "seo"} onClick={() => setActive("seo")} className="rounded-full px-ds-lg py-ds-sm text-muted-foreground transition-colors hover:text-foreground aria-selected:bg-primary aria-selected:text-primary-foreground aria-selected:shadow-sm t-button" data-oid="f6af9ea8f5">SEO</button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={active} role="tabpanel" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }} className="mt-ds-2xl" data-oid="278cf34694">
            <ul data-count={pkg.plans.length} className="mx-auto grid gap-ds-md md:grid-cols-2 data-[count=3]:lg:grid-cols-3 data-[count=2]:max-w-[880px]" data-oid="28db7dbb0f">
              {pkg.plans.map((plan, index) => (
                <li key={plan.name} data-featured={index === 0} className="flex flex-col rounded-lg border border-border bg-background p-ds-xl data-[featured=true]:border-primary data-[featured=true]:bg-primary" data-oid="704a8be9fd" data-oid-shared="true" data-oid-instance-targetable="true">
                  <h3 data-featured={index === 0} className="text-foreground data-[featured=true]:text-primary-foreground t-title" data-oid="5144449de0" data-oid-shared="true" data-oid-instance-targetable="true">{plan.name}</h3>
                  <p data-featured={index === 0} className="mt-ds-sm text-foreground data-[featured=true]:text-primary-foreground t-stat" data-oid="e460bd6160" data-oid-shared="true" data-oid-instance-targetable="true">{plan.price}</p>
                  <p data-featured={index === 0} className="mt-ds-lg border-t border-border pt-ds-lg text-muted-foreground data-[featured=true]:border-primary-foreground/20 data-[featured=true]:text-primary-foreground/70 t-eyebrow-sm" data-oid="bb7c63ef53" data-oid-shared="true" data-oid-instance-targetable="true">What’s included</p>
                  <ul className="mt-ds-md flex flex-col gap-ds-sm" data-oid="2016fd23ef" data-oid-shared="true" data-oid-instance-targetable="true">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-ds-sm" data-oid="e84c31c0cb" data-oid-shared="true" data-oid-instance-targetable="true">
                        <span data-featured={index === 0} className="mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary data-[featured=true]:bg-secondary data-[featured=true]:text-secondary-foreground" data-oid="68d0e167e3" data-oid-shared="true" data-oid-instance-targetable="true"><Check className="h-3 w-3" strokeWidth={3} data-oid="546ccf34cf" data-oid-shared="true" data-oid-instance-targetable="true" /></span>
                        <span data-featured={index === 0} className="text-foreground data-[featured=true]:text-primary-foreground t-body" data-oid="05c16fdee1" data-oid-shared="true" data-oid-instance-targetable="true">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
            <div className="mt-ds-xl text-center" data-oid="807001f525">
              <Link to="/contact" className="group inline-flex items-center gap-ds-sm rounded-full bg-foreground/[0.06] px-ds-lg py-ds-md text-foreground transition-colors duration-300 ease-out hover:bg-primary hover:text-primary-foreground focus-visible:bg-primary focus-visible:text-primary-foreground t-button" data-oid="b177fb1bd5" data-oid-text-editable="false">
                {pkg.cta}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5 motion-reduce:transition-none" data-oid="39b3025645" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

export default function Pricing() {
  usePageMeta("Pricing – Websites, Web Apps & SEO | Experibyte", "Website packages from ₹14,999, web apps from ₹1,29,999 and Local SEO from ₹12,999 a month, with a written quote before work begins.")
  return (
    <main className="min-h-screen bg-background" data-oid="6cf4f9aadb" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <PageHero
        eyebrow="SIMPLE, TRANSPARENT PRICING"
        title="Clear scope. Agreed deliverables."
        accent="No unexpected surprises."
        intro="Every project begins with a conversation about your requirements, content, features and timeline. We provide a written quote before work begins, with the agreed deliverables and revision rounds clearly defined."
      >
        <Link to="/contact" className="group inline-flex items-center gap-ds-sm rounded-full bg-primary px-ds-lg py-ds-md text-primary-foreground transition-[background-color,color,box-shadow] duration-300 ease-out t-button" data-oid="0b1e38bfae">
          Get a Project Quote
          <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5 motion-reduce:transition-none" data-oid="eadb751091" />
        </Link>
      </PageHero>
      <Packages />
      <PageCta variant="lime"
        eyebrow="LET’S DEFINE THE RIGHT SCOPE"
        title="Tell us what you need. We’ll prepare a clear quote."
        text="A short requirements discussion helps us recommend the right package or custom project approach."
        cta="Request a Written Quote"
      />
    </main>
  )
}
