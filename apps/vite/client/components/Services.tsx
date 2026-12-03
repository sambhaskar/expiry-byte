import { ArrowUpRight, Bot, Globe, LayoutDashboard, Sparkles } from "lucide-react"
import { Reveal } from "./Reveal"

export function Services() {
  return (
    <section id="services" className="relative scroll-mt-ds-2xl py-ds-3xl" data-oid="7109b7d6c8" data-oid-component-root="true">
      <div className="mx-auto grid max-w-[1440px] gap-ds-2xl px-ds-lg md:px-ds-2xl lg:grid-cols-[0.9fr_1.1fr]" data-oid="acc8a5dcbe">
        <div className="lg:sticky lg:top-[8rem] lg:self-start" data-oid="1f2b6b48a6">
          <Reveal>
            <p className="type-label text-primary" data-oid="a24759e205">DESIGN. DEVELOP. EVOLVE.</p>
            <h2 className="type-heading mt-ds-lg text-5xl text-foreground md:text-7xl" data-oid="f36f4bb7d1">One technology partner. <span className="text-primary" data-oid="c140a15c67">Multiple possibilities.</span></h2>
            <p className="type-body mt-ds-lg max-w-[520px] text-muted-foreground" data-oid="7716a35962">
              A website is only one part of your digital business. Experibyte connects design, development, interaction and automation to create cohesive experiences that are practical to manage and ready to evolve.
            </p>
            <a href="#solutions" className="ds-button ds-button-primary group mt-ds-xl h-12 rounded-full px-ds-xl" data-oid="32e840517b">
              View All Services
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" data-oid="7ce754ca3b" />
            </a>
          </Reveal>
        </div>

        <ul className="flex flex-col gap-ds-md" data-oid="90c0e9e540">
          <li data-oid="8c080eeb30">
            <Reveal>
              <div className="group relative overflow-hidden rounded-xl border border-border bg-card p-ds-xl transition-all duration-500 hover:-translate-y-1 hover:border-primary hover:shadow-[0_30px_60px_-30px_hsl(231_100%_58%/0.5)]" data-oid="d1a2253f93">
                <div className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-primary transition-transform duration-500 ease-out group-hover:scale-y-100" data-oid="2569137ebc" />
                <div className="relative flex items-start justify-between gap-ds-lg" data-oid="defb5a07e6">
                  <span className="type-label text-muted-foreground transition-colors group-hover:text-secondary" data-oid="8aa0cfe174">01</span>
                  <Globe className="h-8 w-8 text-primary transition-colors group-hover:text-secondary" data-oid="c52e077309" />
                </div>
                <h3 className="relative mt-ds-xl font-heading text-5xl font-extrabold tracking-[-0.03em] text-foreground transition-colors group-hover:text-primary-foreground md:text-6xl" data-oid="090c6eabbd">Websites</h3>
                <p className="type-body relative mt-ds-sm max-w-[460px] text-muted-foreground transition-colors group-hover:text-primary-foreground" data-oid="41236ef1c8">Responsive business sites, landing pages and content-led platforms.</p>
              </div>
            </Reveal>
          </li>
          <li className="lg:ml-ds-2xl" data-oid="05fe52a26c">
            <Reveal delay={0.05}>
              <div className="group relative overflow-hidden rounded-xl border border-border bg-card p-ds-xl transition-all duration-500 hover:-translate-y-1 hover:border-primary hover:shadow-[0_30px_60px_-30px_hsl(231_100%_58%/0.5)]" data-oid="e5a0c8e5f5">
                <div className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-primary transition-transform duration-500 ease-out group-hover:scale-y-100" data-oid="1f6e890291" />
                <div className="relative flex items-start justify-between gap-ds-lg" data-oid="ce7970f023">
                  <span className="type-label text-muted-foreground transition-colors group-hover:text-secondary" data-oid="9f1aabf904">02</span>
                  <Sparkles className="h-8 w-8 text-primary transition-colors group-hover:text-secondary" data-oid="6102742cd5" />
                </div>
                <h3 className="relative mt-ds-xl font-heading text-5xl font-extrabold tracking-[-0.03em] text-foreground transition-colors group-hover:text-primary-foreground md:text-6xl" data-oid="ce864aa013">Experiences</h3>
                <p className="type-body relative mt-ds-sm max-w-[460px] text-muted-foreground transition-colors group-hover:text-primary-foreground" data-oid="37e1ab1443">Scroll-driven stories, immersive interfaces and purposeful motion.</p>
              </div>
            </Reveal>
          </li>
          <li data-oid="ebf5ce4c80">
            <Reveal delay={0.1}>
              <div className="group relative overflow-hidden rounded-xl border border-border bg-card p-ds-xl transition-all duration-500 hover:-translate-y-1 hover:border-primary hover:shadow-[0_30px_60px_-30px_hsl(231_100%_58%/0.5)]" data-oid="173a651372">
                <div className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-primary transition-transform duration-500 ease-out group-hover:scale-y-100" data-oid="ed3a3601fe" />
                <div className="relative flex items-start justify-between gap-ds-lg" data-oid="dc933d7c5a">
                  <span className="type-label text-muted-foreground transition-colors group-hover:text-secondary" data-oid="8171d9cfe2">03</span>
                  <LayoutDashboard className="h-8 w-8 text-primary transition-colors group-hover:text-secondary" data-oid="03b71718f5" />
                </div>
                <h3 className="relative mt-ds-xl font-heading text-5xl font-extrabold tracking-[-0.03em] text-foreground transition-colors group-hover:text-primary-foreground md:text-6xl" data-oid="d4076b513d">Applications</h3>
                <p className="type-body relative mt-ds-sm max-w-[460px] text-muted-foreground transition-colors group-hover:text-primary-foreground" data-oid="45407bb8d8">Portals, dashboards, booking systems and custom workflows.</p>
              </div>
            </Reveal>
          </li>
          <li className="lg:ml-ds-2xl" data-oid="a1691d7c1a">
            <Reveal delay={0.15}>
              <div className="group relative overflow-hidden rounded-xl border border-accent bg-accent p-ds-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_hsl(231_51%_8%/0.7)]" data-oid="5086dd68c4">
                <div className="pointer-events-none absolute -right-ds-2xl -top-ds-2xl h-48 w-48 rounded-full bg-secondary/20 blur-3xl transition-transform duration-700 group-hover:scale-150" data-oid="4720f6b67d" />
                <div className="relative flex items-start justify-between gap-ds-lg" data-oid="aedda0c573">
                  <span className="type-label text-secondary" data-oid="93e3fdf744">04</span>
                  <Bot className="h-8 w-8 text-secondary" data-oid="fee6195f4b" />
                </div>
                <h3 className="relative mt-ds-xl font-heading text-5xl font-extrabold tracking-[-0.03em] text-card md:text-6xl" data-oid="1a59cad33d">Intelligence</h3>
                <p className="type-body relative mt-ds-sm max-w-[460px] text-border" data-oid="b041c144a9">AI assistants and automations integrated into existing business processes.</p>
              </div>
            </Reveal>
          </li>
        </ul>
      </div>
    </section>
  )
}
