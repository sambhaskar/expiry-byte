import { Link } from "react-router-dom"
import { ArrowUp, ArrowUpRight } from "lucide-react"
import { Logo } from "./Logo"
import { scrollToTop } from "../lib/smooth"

export function SiteFooter() {
  return (
    <footer className="relative z-10 overflow-hidden bg-[#0A0D1F] text-card" data-oid="f9ccbb8b04" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div aria-hidden="true" className="pointer-events-none absolute -right-[10%] -top-[40%] h-[80vh] w-[80vh] rounded-full bg-[radial-gradient(closest-side,var(--secondary)_25%,transparent_100%)] opacity-30 scale-[1.35]" data-oid="5ea693f27f" />
      <div className="relative mx-auto max-w-[1600px] px-ds-lg pt-ds-3xl" data-oid="ebbf7363d1">
        <p className="text-secondary t-footer-head" data-oid="08b2b53021">Contact</p>
        <a href="mailto:hello@experibyte.com" data-cursor="Write" className="group mt-ds-lg inline-flex flex-wrap items-center gap-ds-md text-card transition-colors hover:text-secondary t-cta" data-oid="b8e3e0a06d">
          hello@experibyte.com
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-transform duration-500 group-hover:rotate-45 md:h-24 md:w-24" data-oid="862cb0cf16">
            <ArrowUpRight className="h-8 w-8" data-oid="346789decb" />
          </span>
        </a>
        <p className="mt-ds-md" data-oid="b41f7c2a90"><a href="https://wa.me/918300587608" target="_blank" rel="noopener noreferrer" className="text-card transition-colors hover:text-secondary t-footer-link" data-oid="c52a8d3b01">WhatsApp +91 83005 87608</a></p>
        <p className="mt-ds-md text-card/60 t-footer-link" data-oid="3ceb8a2111">Working with clients across India and worldwide.</p>

        <div className="mt-ds-3xl grid gap-ds-xl border-t border-card/15 py-ds-2xl md:grid-cols-2 lg:grid-cols-12" data-oid="19805b6ee1">
          <div className="lg:col-span-4" data-oid="472813c3c9">
            <div className="inline-flex" data-oid="5cc1d53833"><Logo placement="footer" /></div>
            <p className="mt-ds-lg max-w-[380px] text-card/65 t-footer-about" data-oid="3451eb2e12">Experibyte builds websites, interactive digital experiences, web applications and practical AI integrations for businesses ready to move forward.</p>
          </div>
          <div className="lg:col-span-3 lg:col-start-6" data-oid="2bca0ac077">
            <h3 className="text-card/50 t-footer-head" data-oid="4142500b4a">Services</h3>
            <ul className="mt-ds-lg flex flex-col gap-ds-sm" data-oid="2e87ba6006">
              <li data-oid="ac00bbba7a"><Link to="/services/website-development" className="text-card transition-colors hover:text-secondary t-footer-link" data-oid="2b02ba3733">Website Development</Link></li>
              <li data-oid="5f48e1e872"><Link to="/services/animated-websites" className="text-card transition-colors hover:text-secondary t-footer-link" data-oid="74e7ba31bc">Animated Websites</Link></li>
              <li data-oid="fb2e6953e6"><Link to="/services/web-applications" className="text-card transition-colors hover:text-secondary t-footer-link" data-oid="2c14e79190">Web Applications</Link></li>
              <li data-oid="0e4ea49376"><Link to="/services/ai-integration" className="text-card transition-colors hover:text-secondary t-footer-link" data-oid="d9c31d7e56">AI Integration</Link></li>
              <li data-oid="c6284c743d"><Link to="/services/ui-ux-design" className="text-card transition-colors hover:text-secondary t-footer-link" data-oid="a4d53920ff">UI/UX Design</Link></li>
              <li data-oid="e7a4b9c0b2"><Link to="/services/seo" className="text-card transition-colors hover:text-secondary t-footer-link" data-oid="310b2d6e29">SEO</Link></li>
            </ul>
          </div>
          <div className="lg:col-span-2" data-oid="cb189f788f">
            <h3 className="text-card/50 t-footer-head" data-oid="96ccc62d8d">Company</h3>
            <ul className="mt-ds-lg flex flex-col gap-ds-sm" data-oid="05e1619018">
              <li data-oid="8f22bf4104"><Link to="/about" className="text-card transition-colors hover:text-secondary t-footer-link" data-oid="1e70c1a742">About</Link></li>
              <li data-oid="4a52d83ef0"><Link to="/process" className="text-card transition-colors hover:text-secondary t-footer-link" data-oid="8ed0a0317b">Our Process</Link></li>
              <li data-oid="473aaed83c"><Link to="/technologies" className="text-card transition-colors hover:text-secondary t-footer-link" data-oid="88d0fd4a72">Technologies</Link></li>
              <li data-oid="739e297e55"><Link to="/insights" className="text-card transition-colors hover:text-secondary t-footer-link" data-oid="d8af290164">Insights</Link></li>
              <li data-oid="6a5b54f324"><Link to="/pricing" className="text-card transition-colors hover:text-secondary t-footer-link" data-oid="696ea682f8">Pricing</Link></li>
              <li data-oid="f50010d86a"><Link to="/contact" className="text-card transition-colors hover:text-secondary t-footer-link" data-oid="3a230fbda1">Contact</Link></li>
            </ul>
          </div>
          <div className="lg:col-span-2" data-oid="6bec163f28">
            <h3 className="text-card/50 t-footer-head" data-oid="8aa96ec599">Legal</h3>
            <ul className="mt-ds-lg flex flex-col gap-ds-sm" data-oid="1e87dcf2eb">
              <li data-oid="a44900ca65"><Link to="/privacy-policy" className="text-card transition-colors hover:text-secondary t-footer-link" data-oid="8d6a50493b">Privacy Policy</Link></li>
              <li data-oid="61435f90af"><Link to="/terms" className="text-card transition-colors hover:text-secondary t-footer-link" data-oid="ece9539849">Terms &amp; Conditions</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-ds-md border-t border-card/15 py-ds-lg sm:flex-row" data-oid="0cf1c4324d">
          <p className="text-card/55 t-footer-legal" data-oid="6facef2e19">© 2026 Experibyte. All rights reserved.</p>
          <button type="button" onClick={() => scrollToTop()} className="group inline-flex items-center gap-ds-sm text-card transition-colors hover:text-secondary t-footer-top" data-oid="e8582e03a2">
            Back to top
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-card/25 transition-colors group-hover:border-secondary group-hover:bg-secondary group-hover:text-secondary-foreground" data-oid="df9cf28c75">
              <ArrowUp className="h-4 w-4" data-oid="0428fb9a0d" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}
