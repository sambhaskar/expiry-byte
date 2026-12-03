import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { Reveal } from "./Reveal"

export function CtaBand() {
  return (
    <section className="bg-background py-ds-2xl" data-oid="2bb08fd3e4" data-oid-component-root="true">
      <div className="mx-auto max-w-[1320px] px-ds-lg" data-oid="cbc0721a34">
        <Reveal>
          <div className="relative overflow-hidden rounded-lg bg-primary px-ds-xl py-ds-2xl md:px-ds-2xl" data-oid="e351d3236b">
            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary-foreground/10" data-oid="45379ecd25" />
            <div className="pointer-events-none absolute -bottom-32 right-40 h-64 w-64 rounded-full bg-accent/30" data-oid="3dfbaa3b56" />
            <div className="relative grid items-center gap-ds-xl lg:grid-cols-[1.4fr_1fr]" data-oid="877aee334c">
              <h2 className="text-4xl font-bold leading-tight tracking-tight text-primary-foreground md:text-5xl" data-oid="a239a5d3f9">Have a project in mind? Let’s make it happen.</h2>
              <div data-oid="e29fe8c1fa">
                <p className="text-lg leading-relaxed text-primary-foreground/85" data-oid="d57fe0708b">Share what you are building, what is not working or what you want to improve. We will discuss your goals, outline possible next steps and provide a written quote based on the agreed scope.</p>
                <Link to="/contact" className="group mt-ds-lg inline-flex items-center gap-ds-sm rounded-full bg-card px-ds-lg py-ds-md text-base font-semibold text-foreground transition-colors hover:bg-secondary" data-oid="400f6fb58c">
                  Tell Us About Your Project
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" data-oid="ad223c45b4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
