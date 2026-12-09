import { Mail, MessageCircle, MapPin } from "lucide-react"
import { ContactForm } from "../components/ContactForm"
import { PageHero } from "../components/PageHero"
import { Reveal } from "../components/Reveal"
import { assetPath } from "../lib/assetPath"
import { usePageMeta } from "../lib/meta"

export default function Contact() {
  usePageMeta("Contact Experibyte", "Contact Experibyte to discuss a website, interactive experience, application or AI integration project.")

  return (
    <main className="min-h-screen bg-background" data-oid="980322cd71" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <PageHero
        eyebrow="Have a project in mind?"
        title="Let’s make it happen."
        intro="Share what you are building, what is not working or what you want to improve. We will discuss your goals, outline possible next steps and provide a written quote based on the agreed scope."
      />
      <section className="bg-card py-ds-3xl" data-oid="dc2a451bc0">
        <div className="mx-auto grid max-w-[1320px] gap-ds-xl px-ds-lg lg:grid-cols-[1fr_1.5fr]" data-oid="96ac7fc97b">
          <Reveal>
            <div className="flex h-full flex-col gap-ds-md" data-oid="a2717d6fd4">
              <div className="h-[300px] overflow-hidden rounded-lg bg-muted" data-oid="c12123a5a7">
                <img src={assetPath("mercury-stock/adobe-stock-226799632-f93bff516104.jpg")} alt="Colleagues discussing ideas over laptops in a café" onError={(event) => { event.currentTarget.hidden = true }} className="h-full w-full object-cover" data-oid="d31ca6e8ce" />
              </div>
              <div className="rounded-lg bg-background p-ds-xl" data-oid="089677a3d7">
                <p className="text-muted-foreground t-term" data-oid="9fe731bdf4">Email</p>
                <a href="mailto:hello@experibyte.com" className="mt-ds-xs inline-flex items-center gap-ds-sm text-foreground transition-colors hover:text-primary t-strong" data-oid="13691606cf"><Mail className="h-5 w-5 text-primary" data-oid="90046ae471" />hello@experibyte.com</a>
                <p className="mt-ds-lg text-muted-foreground t-term" data-oid="f85d1a6e34">WhatsApp</p>
                <a href="https://wa.me/918300587608" target="_blank" rel="noopener noreferrer" className="mt-ds-xs inline-flex items-center gap-ds-sm text-foreground transition-colors hover:text-primary t-strong" data-oid="a96e2b7f45"><MessageCircle className="h-5 w-5 text-primary" data-oid="b07f3c8056" />+91 83005 87608</a>
                <p className="mt-ds-lg text-muted-foreground t-term" data-oid="a55d8b1e33">Location</p>
                <p className="mt-ds-xs inline-flex items-center gap-ds-sm text-foreground t-body" data-oid="0047a5dbd4"><MapPin className="h-4 w-4 text-primary" data-oid="482325ee1d" />Working with clients across India and worldwide.</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </main>
  )
}
