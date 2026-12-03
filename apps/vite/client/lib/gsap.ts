import { useLayoutEffect, type DependencyList, type RefObject } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }

export type SceneConditions = { motion: boolean; desktop: boolean }

/**
 * Builds GSAP / ScrollTrigger animations scoped to `scope`.
 * Everything is reverted automatically on unmount and when the
 * reduced-motion or breakpoint conditions change.
 */
export function useScrollScene(
  scope: RefObject<HTMLElement | null>,
  build: (conditions: SceneConditions) => void,
  deps: DependencyList = [],
) {
  useLayoutEffect(() => {
    const el = scope.current
    if (!el) return
    const mm = gsap.matchMedia(el)
    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 1024px)",
      },
      (context) => {
        const c = (context.conditions ?? {}) as Partial<SceneConditions>
        build({ motion: Boolean(c.motion), desktop: Boolean(c.desktop) })
      },
    )
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => {
      cancelAnimationFrame(id)
      mm.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
