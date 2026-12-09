import { Hero } from "../components/home/imported/Hero"
import { ServicesSection } from "../components/home/imported/ServicesSection"
import "../components/home/imported/imported-home.css"
import { HomeApproach, HomeAudiences } from "../components/home/HomeSections"
import { PageCta } from "../components/PageCta"
import { usePageMeta } from "../lib/meta"

export default function Index() {
  usePageMeta(
    "Experibyte – Animated Websites, React Templates & Web Apps",
    "Experibyte designs and develops fast websites, animated digital experiences, custom web applications and practical AI integrations.",
  )
  return (
    <main className="relative min-h-screen bg-background" data-oid="a258d16a5f" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="imported-home">
        <Hero />
      </div>
      <div className="imported-home">
        <ServicesSection />
      </div>
      <HomeApproach />
      <HomeAudiences />
      <PageCta
        eyebrow="Have a project in mind?"
        title="Let’s make it happen."
        text="Share what you are building, what is not working or what you want to improve. We will discuss your goals, outline possible next steps and provide a written quote based on the agreed scope."
        cta="Tell Us About Your Project"
      />
    </main>
  )
}
