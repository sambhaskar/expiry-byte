import Lenis from "lenis"
import { gsap, ScrollTrigger } from "./gsap"

let instance: Lenis | null = null

export function startSmoothScroll() {
  if (instance) return () => {}
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {}
  instance = new Lenis({ duration: 1.1, smoothWheel: true, wheelMultiplier: 0.95 })
  instance.on("scroll", ScrollTrigger.update)
  const tick = (time: number) => instance?.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    instance?.destroy()
    instance = null
  }
}

export function scrollToTop(immediate = false) {
  if (instance) instance.scrollTo(0, { immediate, force: true })
  else window.scrollTo({ top: 0, behavior: immediate ? "auto" : "smooth" })
}

// Lenis only handles wheel scrolling, so touch scrolling (and reduced-motion visitors, who get no
// Lenis at all) also needs the document itself locked. The scrollbar gap is padded so nothing shifts.
export function lockScroll(locked: boolean) {
  const root = document.documentElement
  if (locked) {
    const gap = window.innerWidth - root.clientWidth
    root.style.overflow = "hidden"
    root.style.paddingRight = gap > 0 ? `${gap}px` : ""
    instance?.stop()
  } else {
    root.style.overflow = ""
    root.style.paddingRight = ""
    instance?.start()
  }
}
