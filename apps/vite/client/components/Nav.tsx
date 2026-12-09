import { useEffect, useRef, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { Logo } from "./Logo"
import { lockScroll } from "../lib/smooth"

const curtain = [0.76, 0, 0.24, 1] as const

export function Nav() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeMenu = () => setOpen(false)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > 400 && y > last)
      last = y
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => lockScroll(open), [open])

  // Escape closes the menu and returns focus to the toggle; switching to the desktop layout closes it too.
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setOpen(false)
      toggleRef.current?.focus()
    }
    const desktop = window.matchMedia("(min-width: 1024px)")
    const onResize = () => desktop.matches && setOpen(false)
    window.addEventListener("keydown", onKey)
    desktop.addEventListener("change", onResize)
    return () => {
      window.removeEventListener("keydown", onKey)
      desktop.removeEventListener("change", onResize)
    }
  }, [open])

  const isActive = (to: string) => (pathname === to || pathname.startsWith(`${to}/`) ? "page" : undefined)

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50" data-oid="29f0f96462" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <motion.div
        animate={{ y: hidden && !open ? "-120%" : "0%" }}
        transition={{ duration: 0.5, ease: curtain }}
        className="mx-auto flex max-w-[1600px] items-center justify-between gap-ds-md px-ds-lg pt-ds-md" data-oid="cc8eec07a1"
      >
        <div className="pointer-events-auto flex h-14 items-center rounded-full bg-card/80 pl-ds-sm pr-ds-lg shadow-[0_10px_40px_-20px_hsl(231.4_51.2%_8%/0.35)] backdrop-blur-xl" data-oid="55416b357c">
          <Logo />
        </div>

        <nav aria-label="Primary" className="pointer-events-auto hidden h-14 items-center gap-ds-xs rounded-full bg-card/80 px-ds-xs shadow-[0_10px_40px_-20px_hsl(231.4_51.2%_8%/0.35)] backdrop-blur-xl lg:flex" data-oid="9b285e1c14">
          <Link to="/services" aria-current={isActive("/services")} className="group relative rounded-full px-ds-md py-ds-sm text-foreground t-nav" data-oid="4e7bad8ec7" data-oid-text-editable="false" data-oid-text-source="expression:d58b8d0b4fd8|element:span">
            {isActive("/services") && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-foreground" transition={{ type: "spring", stiffness: 380, damping: 32 }} data-oid="58b1370916" />}
            <span className="relative transition-colors group-aria-[current=page]:text-card" data-oid="b1f56794a2">Services</span>
          </Link>
          <Link to="/solutions" aria-current={isActive("/solutions")} className="group relative rounded-full px-ds-md py-ds-sm text-foreground t-nav" data-oid="1aaa2925d3" data-oid-text-editable="false" data-oid-text-source="expression:8b7d9e21c8de|element:span">
            {isActive("/solutions") && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-foreground" transition={{ type: "spring", stiffness: 380, damping: 32 }} data-oid="497210954d" />}
            <span className="relative transition-colors group-aria-[current=page]:text-card" data-oid="7d2f059662">Solutions</span>
          </Link>
          <Link to="/templates" aria-current={isActive("/templates")} className="group relative rounded-full px-ds-md py-ds-sm text-foreground t-nav" data-oid="edff2701b4" data-oid-text-editable="false" data-oid-text-source="expression:56d2cbe61c1b|element:span">
            {isActive("/templates") && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-foreground" transition={{ type: "spring", stiffness: 380, damping: 32 }} data-oid="fec0be72c8" />}
            <span className="relative transition-colors group-aria-[current=page]:text-card" data-oid="04d9bc6803">Templates</span>
          </Link>
          <Link to="/pricing" aria-current={isActive("/pricing")} className="group relative rounded-full px-ds-md py-ds-sm text-foreground t-nav" data-oid="2739f26085" data-oid-text-editable="false" data-oid-text-source="expression:6d84b46e6a46|element:span">
            {isActive("/pricing") && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-foreground" transition={{ type: "spring", stiffness: 380, damping: 32 }} data-oid="6176c560b9" />}
            <span className="relative transition-colors group-aria-[current=page]:text-card" data-oid="147488c079">Pricing</span>
          </Link>
          <Link to="/about" aria-current={isActive("/about")} className="group relative rounded-full px-ds-md py-ds-sm text-foreground t-nav" data-oid="dc32a48f2c" data-oid-text-editable="false" data-oid-text-source="expression:2de32ad2dc75|element:span">
            {isActive("/about") && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-foreground" transition={{ type: "spring", stiffness: 380, damping: 32 }} data-oid="f137e8e22a" />}
            <span className="relative transition-colors group-aria-[current=page]:text-card" data-oid="d68ff0620b">About</span>
          </Link>
          <Link to="/insights" aria-current={isActive("/insights")} className="group relative rounded-full px-ds-md py-ds-sm text-foreground t-nav" data-oid="a1bbe00d52" data-oid-text-editable="false" data-oid-text-source="expression:fe424718be4c|element:span">
            {isActive("/insights") && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-foreground" transition={{ type: "spring", stiffness: 380, damping: 32 }} data-oid="829c8a19ce" />}
            <span className="relative transition-colors group-aria-[current=page]:text-card" data-oid="e5b507623d">Insights</span>
          </Link>
        </nav>

        <div className="pointer-events-auto flex items-center gap-ds-sm" data-oid="3445a94fec">
          <Link to="/contact" data-cursor="Hello" className="group hidden h-14 items-center gap-ds-sm rounded-full bg-primary pl-ds-lg pr-ds-xs text-primary-foreground shadow-[0_10px_40px_-15px_hsl(230.9_100%_58.4%/0.8)] transition-colors hover:bg-foreground sm:inline-flex t-nav-cta" data-oid="a06a067629">
            Start a Project
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-transform duration-500 group-hover:rotate-45" data-oid="2c3d0d9dca">
              <ArrowUpRight className="h-4 w-4" data-oid="fb7815c349" />
            </span>
          </Link>
          <button
            ref={toggleRef}
            type="button"
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="relative z-[60] flex h-14 w-14 flex-col items-center justify-center gap-[6px] rounded-full bg-foreground lg:hidden" data-oid="01408c58f8"
          >
            <span data-open={open} className="h-[2px] w-5 bg-card transition-transform duration-300 data-[open=true]:translate-y-[4px] data-[open=true]:rotate-45" data-oid="a314a39eb0" />
            <span data-open={open} className="h-[2px] w-5 bg-card transition-transform duration-300 data-[open=true]:-translate-y-[4px] data-[open=true]:-rotate-45" data-oid="f55635afee" />
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.7, ease: curtain }}
            className="pointer-events-auto fixed inset-0 z-[55] flex flex-col items-center justify-center bg-primary px-ds-lg lg:hidden" data-oid="3025dfbac6"
          >
            <div className="flex w-full max-w-[320px] flex-col" data-oid="856e5c3f12">
              <Link to="/services" onClick={closeMenu} className="border-b border-primary-foreground/20 py-ds-sm text-center text-primary-foreground t-menu" data-oid="78f17b0b1b">Services</Link>
              <Link to="/solutions" onClick={closeMenu} className="border-b border-primary-foreground/20 py-ds-sm text-center text-primary-foreground t-menu" data-oid="7e260297d7">Solutions</Link>
              <Link to="/templates" onClick={closeMenu} className="border-b border-primary-foreground/20 py-ds-sm text-center text-primary-foreground t-menu" data-oid="908e7f8116">Templates</Link>
              <Link to="/pricing" onClick={closeMenu} className="border-b border-primary-foreground/20 py-ds-sm text-center text-primary-foreground t-menu" data-oid="3a32b0a8bf">Pricing</Link>
              <Link to="/about" onClick={closeMenu} className="border-b border-primary-foreground/20 py-ds-sm text-center text-primary-foreground t-menu" data-oid="0e3353136d">About</Link>
              <Link to="/insights" onClick={closeMenu} className="border-b border-primary-foreground/20 py-ds-sm text-center text-primary-foreground t-menu" data-oid="f803bf7695">Insights</Link>
              <Link to="/contact" onClick={closeMenu} className="py-ds-sm text-center text-secondary t-menu" data-oid="28af758062">Contact</Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
