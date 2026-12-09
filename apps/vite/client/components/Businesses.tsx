import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"
import { Reveal } from "./Reveal"

export function Businesses() {
  return (
    <section className="relative overflow-hidden bg-muted py-ds-3xl" data-oid="93ed5d0722" data-oid-component-root="true">
      <div className="relative mx-auto max-w-[1680px] px-ds-lg md:px-ds-2xl" data-oid="18dab2e006">
        <div className="grid gap-ds-xl lg:grid-cols-[1.4fr_1fr] lg:items-end" data-oid="25367ec30d">
          <Reveal>
            <p className="type-label text-primary" data-oid="9bcc1d5541">SOLUTIONS FOR REAL BUSINESSES</p>
            <h2 className="type-display mt-ds-lg text-6xl text-foreground md:text-8xl" data-oid="33588174a5">Built for where you are. <span className="text-primary" data-oid="d10a38ce56">Ready for what comes next.</span></h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="type-body text-lg text-muted-foreground" data-oid="759dff1249">
              From independent businesses launching their first site to startups building their first application, we shape the scope, features and technical approach to your stage of growth.
            </p>
          </Reveal>
        </div>

        {/* Full-width sweep rows */}
        <ul className="mt-ds-2xl border-t-2 border-foreground" data-oid="fa2276b555">
          <li data-oid="07dd8a59bc">
            <Link to="/solutions" className="group relative grid items-center gap-ds-md overflow-hidden border-b-2 border-foreground py-ds-xl md:grid-cols-[80px_1.2fr_1fr_auto]" data-oid="fe4282c3b0">
              <span className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-secondary transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" data-oid="1a2217b589" />
              <span className="type-label relative text-primary" data-oid="6126a29e8e">01</span>
              <span className="relative font-heading text-4xl font-extrabold tracking-[-0.03em] text-foreground transition-transform duration-500 group-hover:translate-x-ds-md md:text-6xl" data-oid="640706cf89">Founders &amp; startups</span>
              <span className="type-body relative text-lg text-muted-foreground group-hover:text-foreground" data-oid="bc78520928">Product websites, MVPs and customer-facing platforms.</span>
              <ArrowUpRight className="relative h-10 w-10 text-foreground transition-transform duration-500 group-hover:rotate-45" data-oid="ef328cde19" />
            </Link>
          </li>
          <li data-oid="8d91d1009c">
            <Link to="/solutions" className="group relative grid items-center gap-ds-md overflow-hidden border-b-2 border-foreground py-ds-xl md:grid-cols-[80px_1.2fr_1fr_auto]" data-oid="38d9e28737">
              <span className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-primary transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" data-oid="f14a2a8847" />
              <span className="type-label relative text-primary group-hover:text-secondary" data-oid="450cd1ad6a">02</span>
              <span className="relative font-heading text-4xl font-extrabold tracking-[-0.03em] text-foreground transition-transform duration-500 group-hover:translate-x-ds-md group-hover:text-primary-foreground md:text-6xl" data-oid="fcbf2f7bfa">Growing companies</span>
              <span className="type-body relative text-lg text-muted-foreground group-hover:text-primary-foreground" data-oid="6c6ab65a3f">Scalable websites, marketing pages and operational dashboards.</span>
              <ArrowUpRight className="relative h-10 w-10 text-foreground transition-transform duration-500 group-hover:rotate-45 group-hover:text-secondary" data-oid="3cd67a7053" />
            </Link>
          </li>
          <li data-oid="162cc3677f">
            <Link to="/solutions" className="group relative grid items-center gap-ds-md overflow-hidden border-b-2 border-foreground py-ds-xl md:grid-cols-[80px_1.2fr_1fr_auto]" data-oid="e2e71a6c8c">
              <span className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" data-oid="ac76ec87ed" />
              <span className="type-label relative text-primary group-hover:text-secondary" data-oid="86157f5399">03</span>
              <span className="relative font-heading text-4xl font-extrabold tracking-[-0.03em] text-foreground transition-transform duration-500 group-hover:translate-x-ds-md group-hover:text-card md:text-6xl" data-oid="6cc4bde7c7">E-commerce brands</span>
              <span className="type-body relative text-lg text-muted-foreground group-hover:text-border" data-oid="44bfc50689">Storefronts, product storytelling and integrations.</span>
              <ArrowUpRight className="relative h-10 w-10 text-foreground transition-transform duration-500 group-hover:rotate-45 group-hover:text-secondary" data-oid="09c7f68152" />
            </Link>
          </li>
          <li data-oid="bf21e9a28b">
            <Link to="/solutions" className="group relative grid items-center gap-ds-md overflow-hidden border-b-2 border-foreground py-ds-xl md:grid-cols-[80px_1.2fr_1fr_auto]" data-oid="b74dd4843e">
              <span className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-secondary transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" data-oid="0a65c41e55" />
              <span className="type-label relative text-primary" data-oid="409bed43ce">04</span>
              <span className="relative font-heading text-4xl font-extrabold tracking-[-0.03em] text-foreground transition-transform duration-500 group-hover:translate-x-ds-md md:text-6xl" data-oid="9cf27631b8">Creative agencies</span>
              <span className="type-body relative text-lg text-muted-foreground group-hover:text-foreground" data-oid="c607b8aec0">Reliable design-to-code and white-label development.</span>
              <ArrowUpRight className="relative h-10 w-10 text-foreground transition-transform duration-500 group-hover:rotate-45" data-oid="68463148f3" />
            </Link>
          </li>
        </ul>

        <Reveal className="mt-ds-xl">
          <Link to="/solutions" className="ds-button group h-12 rounded-full bg-foreground px-ds-xl text-card hover:bg-primary" data-oid="0ed82734d4">
            Explore Solutions
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" data-oid="f19899be82" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
