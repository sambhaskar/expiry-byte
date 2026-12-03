import { motion } from "framer-motion"
import type { ReactNode } from "react"

const variants = {
  hidden: { opacity: 0, y: 48, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const }} data-oid="dbd8244cd8" data-oid-component-root="true" data-oid-callsite-editable="true" data-oid-classname-dynamic="true"
    >
      {children}
    </motion.div>
  )
}
