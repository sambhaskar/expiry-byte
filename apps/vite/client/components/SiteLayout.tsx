import { useEffect } from "react"
import { Outlet, useLocation } from "react-router-dom"
import { MotionConfig, motion } from "framer-motion"
import { Nav } from "./Nav"
import { SiteFooter } from "./SiteFooter"
import { Cursor } from "./Cursor"
import { WhatsAppButton } from "./WhatsAppButton"
import { scrollToTop, startSmoothScroll } from "../lib/smooth"
import { ScrollTrigger } from "../lib/gsap"

const grain =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

export function SiteLayout() {
  const { pathname } = useLocation()

  useEffect(() => startSmoothScroll(), [])

  useEffect(() => {
    scrollToTop(true)
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 500)
    return () => window.clearTimeout(id)
  }, [pathname])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-background text-foreground antialiased selection:bg-secondary selection:text-secondary-foreground" data-oid="b53eff3fad">
        <Cursor />
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[3] opacity-[0.04] mix-blend-multiply" style={{ backgroundImage: grain }} data-oid="08e35b1e6c" data-oid-style-dynamic="backgroundImage" />
        <Nav />
        {/* Opacity only — transforms here would break ScrollTrigger pinning */}
        <motion.div key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="relative" data-oid="ff3456592b">
          <Outlet />
        </motion.div>
        <SiteFooter />
        <WhatsAppButton />
      </div>
    </MotionConfig>
  )
}
