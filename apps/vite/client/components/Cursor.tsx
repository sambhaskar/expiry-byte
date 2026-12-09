import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

/**
 * Follower ring that keeps the native cursor visible (accessibility) and
 * grows into a labelled disc over elements with `data-cursor="Label"`.
 * Disabled for touch devices and reduced-motion users.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [label, setLabel] = useState("")
  const [hovering, setHovering] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!fine || calm) return
    setEnabled(true)
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    const over = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null
      const labelled = target?.closest<HTMLElement>("[data-cursor]")
      setLabel(labelled?.dataset.cursor ?? "")
      setHovering(Boolean(labelled || target?.closest("a, button, [role=tab]")))
    }
    window.addEventListener("pointermove", move)
    window.addEventListener("pointerover", over)
    return () => {
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerover", over)
    }
  }, [x, y])

  if (!enabled) return null

  return (
    <motion.div aria-hidden="true" style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[80]" data-oid="d5d1179f5d" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-style-dynamic="x,y">
      <motion.div
        data-label={label ? "on" : "off"}
        data-hover={hovering ? "on" : "off"}
        animate={{ width: label ? 96 : hovering ? 56 : 18, height: label ? 96 : hovering ? 56 : 18 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-foreground/50 data-[hover=on]:border-primary data-[label=on]:border-transparent data-[label=on]:bg-secondary" data-oid="220d427c8a"
      >
        {label && <span className="text-xs uppercase tracking-[0.18em] text-secondary-foreground" data-oid="64f04b302f">{label}</span>}
      </motion.div>
    </motion.div>
  )
}
