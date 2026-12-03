import { Link } from "react-router-dom"
import { ArrowUpRight, Compass, PenTool, Code2, Rocket } from "lucide-react"
import { Reveal } from "./Reveal"

export function Approach() {
  return (
    <section className="relative py-ds-3xl" data-oid="0020f7affc" data-oid-component-root="true">
      <div className="mx-auto grid max-w-[1680px] gap-ds-2xl px-ds-lg md:px-ds-2xl lg:grid-cols-[1fr_1.15fr]" data-oid="2579c32c66">
        <div className="lg:sticky lg:top-[9rem] lg:self-start" data-oid="10b55c07c5">
          <Reveal>
            <p className="type-label text-primary" data-oid="1051097aec">HOW WE THINK</p>
            <h2 className="type-display mt-ds-lg text-6xl text-foreground md:text-7xl xl:text-[6.5rem]" data-oid="000c856ea8">Design attracts attention.</h2>
            <h2 className="type-display text-6xl text-primary md:text-7xl xl:text-[6.5rem]" data-oid="37ab958110">Engineering earns trust.</h2>
            <p className="type-body mt-ds-xl max-w-[560px] text-lg text-muted-foreground" data-oid="9939018d26">
              Good digital experiences balance visual impact with clear navigation, accessible interfaces, reliable functionality and performance. We consider the entire journey: what people see, what they do, and what happens after they click.
            </p>
            <Link to="/process" className="ds-button group mt-ds-xl h-12 rounded-full bg-foreground px-ds-xl text-card hover:bg-primary" data-oid="14f91dc950">
              See Our Process
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" data-oid="68d70807df" />
            </Link>
          </Reveal>
        </div>

        {/* Sticky stacking cards */}
        <ol className="flex flex-col gap-ds-lg pb-ds-2xl" data-oid="048c558b49">
          <li className="sticky top-[8rem] flex min-h-[380px] flex-col justify-between rounded-xl border border-border bg-card p-ds-xl shadow-[0_-20px_60px_-40px_hsl(231_51%_8%/0.4)]" data-oid="d7256391d4">
            <div className="flex items-center justify-between" data-oid="52bce41b18">
              <span className="type-label rounded-full bg-muted px-ds-md py-ds-xs text-primary" data-oid="ea1d1d7f9a">STEP 01 — DISCOVER</span>
              <Compass className="h-10 w-10 text-primary" data-oid="f4a414c5ee" />
            </div>
            <p className="font-heading text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-foreground md:text-5xl" data-oid="f5d7db5412">Discover the business problem before choosing technology.</p>
          </li>
          <li className="sticky top-[10rem] flex min-h-[380px] flex-col justify-between rounded-xl bg-primary p-ds-xl shadow-[0_-20px_60px_-40px_hsl(231_51%_8%/0.5)]" data-oid="bfe5320a75">
            <div className="flex items-center justify-between" data-oid="fb127f557e">
              <span className="type-label rounded-full bg-primary-foreground/15 px-ds-md py-ds-xs text-secondary" data-oid="5069bb9af7">STEP 02 — DESIGN</span>
              <PenTool className="h-10 w-10 text-secondary" data-oid="742e0c8ea5" />
            </div>
            <p className="font-heading text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-primary-foreground md:text-5xl" data-oid="73de8101f7">Design for the user, the device and the task.</p>
          </li>
          <li className="sticky top-[12rem] flex min-h-[380px] flex-col justify-between rounded-xl bg-accent p-ds-xl shadow-[0_-20px_60px_-40px_hsl(231_51%_8%/0.5)]" data-oid="aac0dfb161">
            <div className="flex items-center justify-between" data-oid="f6b367cd8b">
              <span className="type-label rounded-full bg-card/10 px-ds-md py-ds-xs text-secondary" data-oid="305b23af29">STEP 03 — BUILD</span>
              <Code2 className="h-10 w-10 text-secondary" data-oid="82ae72a088" />
            </div>
            <p className="font-heading text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-card md:text-5xl" data-oid="f72ba443e3">Build with performance, maintainability and accessibility in mind.</p>
          </li>
          <li className="sticky top-[14rem] flex min-h-[380px] flex-col justify-between rounded-xl bg-secondary p-ds-xl shadow-[0_-20px_60px_-40px_hsl(231_51%_8%/0.5)]" data-oid="b26411e09a">
            <div className="flex items-center justify-between" data-oid="2d4e3cd2dd">
              <span className="type-label rounded-full bg-foreground px-ds-md py-ds-xs text-secondary" data-oid="d5b4367b7b">STEP 04 — LAUNCH</span>
              <Rocket className="h-10 w-10 text-foreground" data-oid="f87b92bca4" />
            </div>
            <p className="font-heading text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-foreground md:text-5xl" data-oid="3f923931d4">Test, launch and keep improving.</p>
          </li>
        </ol>
      </div>
    </section>
  )
}
