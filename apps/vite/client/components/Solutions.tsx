import { Link } from "react-router-dom"
import { ArrowUpRight, Bot, Monitor, Orbit, ShieldCheck } from "lucide-react"
import { Reveal } from "./Reveal"

export function Solutions() {
  return (
    <section className="relative overflow-hidden bg-accent py-ds-3xl" data-oid="c24e5f993d" data-oid-component-root="true">
      <div className="pointer-events-none absolute right-[-10%] top-[-20%] h-[700px] w-[700px] rounded-full bg-primary/40 blur-[150px]" data-oid="60bd065f06" />
      <div className="relative mx-auto max-w-[1680px] px-ds-lg md:px-ds-2xl" data-oid="5653077f86">
        <div className="grid gap-ds-xl lg:grid-cols-[1.4fr_1fr] lg:items-end" data-oid="2bd81413ff">
          <Reveal>
            <p className="type-label text-secondary" data-oid="a7b0a6e114">BUILT AROUND YOUR GOALS</p>
            <h2 className="type-display mt-ds-lg text-6xl text-card md:text-8xl" data-oid="f060c8539f">Different challenges. <span className="text-secondary" data-oid="ecbd1d1e19">Thoughtful solutions.</span></h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="type-body text-lg text-border" data-oid="e00f8c3acf">
              Whether you need to launch quickly, improve an existing website or build a custom product, we choose an approach based on what your business needs—not a one-size-fits-all template.
            </p>
            <Link to="/services" className="ds-button group mt-ds-lg h-12 rounded-full border-secondary bg-secondary px-ds-xl text-foreground hover:bg-card" data-oid="b14cbf7ef0">
              See Service Details
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" data-oid="effeba20b0" />
            </Link>
          </Reveal>
        </div>

        {/* Expanding columns — hover to open */}
        <Reveal className="mt-ds-2xl">
          <div className="flex h-auto flex-col gap-ds-sm lg:h-[560px] lg:flex-row" data-oid="0c13def491">
            <article className="group relative flex min-h-[260px] flex-1 flex-col justify-between overflow-hidden rounded-xl bg-primary p-ds-xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hover:flex-[2.4]" data-oid="6aa345b7d5">
              <div className="flex items-center justify-between" data-oid="8b88929be1">
                <span className="type-label text-secondary" data-oid="36d09d1088">01</span>
                <Monitor className="h-9 w-9 text-secondary" data-oid="11b5be4a9c" />
              </div>
              <div data-oid="500d10928f">
                <h3 className="font-heading text-4xl font-extrabold leading-[0.95] tracking-[-0.03em] text-primary-foreground xl:text-5xl" data-oid="ae7fd451cb">Website Development</h3>
                <p className="type-body mt-ds-md max-w-[420px] text-primary-foreground/85 transition-opacity duration-500 lg:opacity-0 lg:group-hover:opacity-100" data-oid="98e77dc8f0">Digital foundations that load quickly and work across devices.</p>
              </div>
            </article>
            <article className="group relative flex min-h-[260px] flex-1 flex-col justify-between overflow-hidden rounded-xl border border-card/15 bg-card/5 p-ds-xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-secondary lg:hover:flex-[2.4]" data-oid="cab6a3463f">
              <div className="flex items-center justify-between" data-oid="12153c72d2">
                <span className="type-label text-secondary" data-oid="f4dce838e7">02</span>
                <Orbit className="h-9 w-9 text-secondary transition-transform duration-1000 group-hover:rotate-180" data-oid="721190d30a" />
              </div>
              <div data-oid="15d22cd0a9">
                <h3 className="font-heading text-4xl font-extrabold leading-[0.95] tracking-[-0.03em] text-card xl:text-5xl" data-oid="fc25d34926">Animated Websites</h3>
                <p className="type-body mt-ds-md max-w-[420px] text-border transition-opacity duration-500 lg:opacity-0 lg:group-hover:opacity-100" data-oid="015c5d4d16">Interactive stories that keep the experience engaging without sacrificing usability.</p>
              </div>
            </article>
            <article className="group relative flex min-h-[260px] flex-1 flex-col justify-between overflow-hidden rounded-xl border border-card/15 bg-card/5 p-ds-xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-secondary lg:hover:flex-[2.4]" data-oid="30fbd385c8">
              <div className="flex items-center justify-between" data-oid="ab150c20af">
                <span className="type-label text-secondary" data-oid="7d16abb2bf">03</span>
                <ShieldCheck className="h-9 w-9 text-secondary" data-oid="0157b4e6c5" />
              </div>
              <div data-oid="2441a653d7">
                <h3 className="font-heading text-4xl font-extrabold leading-[0.95] tracking-[-0.03em] text-card xl:text-5xl" data-oid="f15d742f9a">Web Applications</h3>
                <p className="type-body mt-ds-md max-w-[420px] text-border transition-opacity duration-500 lg:opacity-0 lg:group-hover:opacity-100" data-oid="14f4cc9ba7">Secure, structured tools that simplify how users and teams work.</p>
              </div>
            </article>
            <article className="group relative flex min-h-[260px] flex-1 flex-col justify-between overflow-hidden rounded-xl bg-secondary p-ds-xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hover:flex-[2.4]" data-oid="8bc2497b53">
              <div className="flex items-center justify-between" data-oid="0d43ba1da6">
                <span className="type-label text-foreground" data-oid="ab9a250685">04</span>
                <Bot className="h-9 w-9 text-foreground transition-transform duration-500 group-hover:scale-125" data-oid="db4e01ab9c" />
              </div>
              <div data-oid="f9982dfa68">
                <h3 className="font-heading text-4xl font-extrabold leading-[0.95] tracking-[-0.03em] text-foreground xl:text-5xl" data-oid="007f02d109">AI Integration</h3>
                <p className="type-body mt-ds-md max-w-[420px] text-foreground/80 transition-opacity duration-500 lg:opacity-0 lg:group-hover:opacity-100" data-oid="d9ad3d6bd2">Intelligent support and automation for repetitive tasks.</p>
              </div>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
