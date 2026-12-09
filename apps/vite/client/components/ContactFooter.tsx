import { ArrowUp, ArrowUpRight, Mail } from "lucide-react"
import { Logo } from "./Logo"
import { Reveal } from "./Reveal"

export function ContactFooter() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-foreground text-card" data-oid="fa9103fb11" data-oid-component-root="true">
      <div className="pointer-events-none absolute left-1/2 top-[-30%] h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-primary/40 blur-[160px]" data-oid="e6875370c1" />

      <div className="relative mx-auto max-w-[1440px] px-ds-lg pt-ds-3xl md:px-ds-2xl" data-oid="8e948099a3">
        <Reveal className="text-center">
          <p className="type-label text-secondary" data-oid="8764cf298d">Have a project in mind?</p>
          <h2 className="type-display mt-ds-lg text-6xl text-card md:text-8xl xl:text-[9rem]" data-oid="d0d4ee1fdc">Let’s make it <span className="text-secondary" data-oid="c7a4a8d587">happen.</span></h2>
          <p className="type-body mx-auto mt-ds-xl max-w-[640px] text-border" data-oid="4db73223d9">
            Share what you are building, what is not working or what you want to improve. We will discuss your goals, outline possible next steps and provide a written quote based on the agreed scope.
          </p>
          <a href="mailto:hello@experibyte.com" className="ds-button ds-button-secondary group mt-ds-xl h-16 rounded-full border-secondary px-ds-2xl text-base hover:border-card hover:bg-card hover:text-foreground" data-oid="03dd1d41ed">
            Tell Us About Your Project
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" data-oid="26444ec079" />
          </a>
        </Reveal>

        <div className="mt-ds-3xl grid gap-ds-xl border-t border-card/15 py-ds-2xl md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_0.8fr_1.2fr]" data-oid="900bd9b4ed">
          <div data-oid="d95a1baa69">
            <Logo />
            <p className="type-body mt-ds-lg max-w-[340px] text-base text-border" data-oid="15298a71ae">Experibyte builds websites, interactive digital experiences, web applications and practical AI integrations for businesses ready to move forward.</p>
          </div>
          <div data-oid="bb9104949a">
            <h3 className="type-label text-secondary" data-oid="3ed5079a48">Services</h3>
            <ul className="mt-ds-md flex flex-col gap-ds-sm" data-oid="20a699ae1a">
              <li data-oid="5a9e56d754"><a href="#solutions" className="type-body text-base text-border transition-colors hover:text-secondary" data-oid="01bcfcb20e">Website Development</a></li>
              <li data-oid="fd345cc4dd"><a href="#solutions" className="type-body text-base text-border transition-colors hover:text-secondary" data-oid="eaa0cbee70">Animated Websites</a></li>
              <li data-oid="37942e63f4"><a href="#solutions" className="type-body text-base text-border transition-colors hover:text-secondary" data-oid="4ee0ecb7d9">Web Applications</a></li>
              <li data-oid="51c043a324"><a href="#solutions" className="type-body text-base text-border transition-colors hover:text-secondary" data-oid="18dfd188dc">AI Integration</a></li>
              <li data-oid="4cef4467d5"><a href="#services" className="type-body text-base text-border transition-colors hover:text-secondary" data-oid="5e2b5e7ef5">UI/UX Design</a></li>
              <li data-oid="ae8d00004d"><a href="#services" className="type-body text-base text-border transition-colors hover:text-secondary" data-oid="2c9c8ba487">SEO</a></li>
            </ul>
          </div>
          <div data-oid="584141f5c8">
            <h3 className="type-label text-secondary" data-oid="907383c3de">Company</h3>
            <ul className="mt-ds-md flex flex-col gap-ds-sm" data-oid="6711ecb9a1">
              <li data-oid="70cbb907ee"><a href="#approach" className="type-body text-base text-border transition-colors hover:text-secondary" data-oid="3ad7c041af">About</a></li>
              <li data-oid="c8ac48fdce"><a href="#approach" className="type-body text-base text-border transition-colors hover:text-secondary" data-oid="d5ef8c3f7c">Our Process</a></li>
              <li data-oid="20f6b83ab5"><a href="#services" className="type-body text-base text-border transition-colors hover:text-secondary" data-oid="fb1af25a88">Technologies</a></li>
              <li data-oid="87526a0101"><a href="#approach" className="type-body text-base text-border transition-colors hover:text-secondary" data-oid="1822b86b68">Insights</a></li>
              <li data-oid="aa835feb4d"><a href="#contact" className="type-body text-base text-border transition-colors hover:text-secondary" data-oid="06e931bd40">Pricing</a></li>
              <li data-oid="f2417d3c59"><a href="#contact" className="type-body text-base text-border transition-colors hover:text-secondary" data-oid="107739845b">Contact</a></li>
            </ul>
          </div>
          <div data-oid="336e5e418d">
            <h3 className="type-label text-secondary" data-oid="f6191a2e8f">Legal</h3>
            <ul className="mt-ds-md flex flex-col gap-ds-sm" data-oid="7d40de2ef3">
              <li data-oid="e00c06262f"><a href="#contact" className="type-body text-base text-border transition-colors hover:text-secondary" data-oid="dd1569f614">Privacy Policy</a></li>
              <li data-oid="aff2c7f135"><a href="#contact" className="type-body text-base text-border transition-colors hover:text-secondary" data-oid="0af06dd3b7">Terms &amp; Conditions</a></li>
            </ul>
          </div>
          <div data-oid="0d902a65ec">
            <h3 className="type-label text-secondary" data-oid="9f201cdcc4">Contact</h3>
            <a href="mailto:hello@experibyte.com" className="mt-ds-md inline-flex items-center gap-ds-sm font-heading text-xl font-bold text-card transition-colors hover:text-secondary" data-oid="8ce0dc84c1">
              <Mail className="h-5 w-5" data-oid="39fe38ac32" />
              hello@experibyte.com
            </a>
            <p className="mt-ds-sm" data-oid="d63b9e4c12"><a href="https://wa.me/918300587608" target="_blank" rel="noopener noreferrer" className="font-heading text-xl font-bold text-card transition-colors hover:text-secondary" data-oid="e74c0f5d23">WhatsApp +91 83005 87608</a></p>
            <p className="type-body mt-ds-sm text-base text-border" data-oid="0a2a7f873f">Working with clients across India and worldwide.</p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-ds-md border-t border-card/15 py-ds-lg sm:flex-row" data-oid="3195a99cb8">
          <p className="type-caption text-border" data-oid="6a715b1b9c">© 2026 Experibyte. All rights reserved.</p>
          <a href="#top" className="type-label group inline-flex items-center gap-ds-sm text-card transition-colors hover:text-secondary" data-oid="3dd1dca0fa">
            BACK TO TOP
            <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1" data-oid="8c081329d5" />
          </a>
        </div>
      </div>

      <p aria-hidden="true" className="pointer-events-none select-none whitespace-nowrap text-center font-heading text-[18vw] font-extrabold leading-[0.8] tracking-[-0.05em] text-card/[0.06]" data-oid="6670876170">experibyte</p>
    </footer>
  )
}
