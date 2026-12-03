import type { ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"

const ease = [0.16, 1, 0.3, 1] as const

export function Reveal({
  children,
  delay = 0,
  y = 40,
  className,
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  const reducedMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease }} data-oid="7fcc9af50d" data-oid-component-root="true" data-oid-classname-dynamic="true"
    >
      {children}
    </motion.div>
  )
}
