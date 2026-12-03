import { Gauge, Search, Smartphone } from "lucide-react"
import { Reveal } from "./Reveal"

export function HomeStats() {
  return (
    <section id="growth" className="relative overflow-hidden bg-foreground py-ds-3xl" data-oid="964dc632b9" data-oid-component-root="true">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,hsl(0_0%_100%/0.05)_1px,transparent_1px)] bg-[size:12.5%_100%]" data-oid="a4e190e249" />
      <div className="relative mx-auto grid max-w-[1680px] gap-ds-2xl px-ds-lg md:px-ds-2xl lg:grid-cols-[1fr_1.6fr] lg:items-end" data-oid="e1443b04a8">
        <Reveal>
          <p className="type-label text-secondary" data-oid="f24d29b9c9">WEB • MOTION • APPS • AI</p>
          <h2 className="type-display mt-ds-lg text-6xl text-card md:text-7xl" data-oid="df20d3eaf9">Built for every screen. <span className="text-secondary" data-oid="06d710874d">Ready for growth.</span></h2>
        </Reveal>
        <ul className="grid gap-ds-md md:grid-cols-3" data-oid="516f38471d">
          <li data-oid="7a69a36fab">
            <Reveal>
              <div className="group flex h-full min-h-[300px] flex-col justify-between rounded-xl bg-primary p-ds-xl transition-transform duration-500 hover:-translate-y-2" data-oid="37eeb60d29">
                <Smartphone className="h-9 w-9 text-secondary" data-oid="257d13bd04" />
                <div data-oid="9604af6d4e">
                  <p className="font-heading text-7xl font-extrabold tracking-[-0.05em] text-primary-foreground xl:text-8xl" data-oid="7b7d787556">100%</p>
                  <p className="type-body mt-ds-sm text-primary-foreground/85" data-oid="d5528f07aa">pixel-perfect, mobile-first &amp; responsive</p>
                </div>
              </div>
            </Reveal>
          </li>
          <li data-oid="a435f6f429">
            <Reveal delay={0.08}>
              <div className="group flex h-full min-h-[300px] flex-col justify-between rounded-xl bg-secondary p-ds-xl transition-transform duration-500 hover:-translate-y-2 md:translate-y-ds-lg" data-oid="ac09b0c35e">
                <Search className="h-9 w-9 text-foreground" data-oid="0f82af2502" />
                <div data-oid="781629e47e">
                  <p className="font-heading text-7xl font-extrabold tracking-[-0.05em] text-foreground xl:text-8xl" data-oid="19b544c156">Free</p>
                  <p className="type-body mt-ds-sm text-foreground/80" data-oid="abce38b1f0">basic SEO setup with every website</p>
                </div>
              </div>
            </Reveal>
          </li>
          <li data-oid="61953f0fdf">
            <Reveal delay={0.16}>
              <div className="group flex h-full min-h-[300px] flex-col justify-between rounded-xl border border-card/20 bg-card/5 p-ds-xl transition-transform duration-500 hover:-translate-y-2 md:translate-y-ds-2xl" data-oid="85ef588553">
                <Gauge className="h-9 w-9 text-secondary" data-oid="60abb03a1e" />
                <div data-oid="4047523c10">
                  <p className="font-heading text-7xl font-extrabold tracking-[-0.05em] text-card xl:text-8xl" data-oid="c5ce458709">₹0</p>
                  <p className="type-body mt-ds-sm text-border" data-oid="41b7fa0387">hidden costs: price agreed before we start</p>
                </div>
              </div>
            </Reveal>
          </li>
        </ul>
      </div>
    </section>
  )
}
