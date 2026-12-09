import { motion } from "framer-motion"
import { Asterisk } from "lucide-react"

export function Marquee() {
  const row = (
    <div className="flex shrink-0 items-center gap-ds-xl pr-ds-xl" data-oid="3dfe8e0ddf" data-oid-component-root="true">
      <span className="font-label text-3xl font-medium tracking-[0.08em] text-foreground md:text-4xl" data-oid="71441df000">EXPERIBYTE</span>
      <Asterisk className="h-10 w-10 text-primary" data-oid="174d44dcb5" />
      <span className="font-heading text-5xl font-extrabold tracking-[-0.03em] text-foreground md:text-7xl" data-oid="ca3805e5ca">Move people.</span>
      <Asterisk className="h-10 w-10 text-primary" data-oid="eb97f67e66" />
      <span className="font-heading text-5xl font-extrabold italic tracking-[-0.03em] text-primary md:text-7xl" data-oid="036d668c2c">Move business.</span>
      <Asterisk className="h-10 w-10 text-primary" data-oid="58dc3df13d" />
    </div>
  )
  return (
    <div aria-hidden="true" className="relative z-10 -ml-[5%] w-[110%] -rotate-2 overflow-hidden border-y-2 border-foreground bg-secondary py-ds-lg" data-oid="f103a959ba" data-oid-component-root="true">
      <motion.div className="flex w-max" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 24, repeat: Infinity, ease: "linear" }} data-oid="3e51e4b7e8" data-oid-text-editable="false" data-oid-text-source="expression:e8cdc05b346a|expression:e8cdc05b346a|expression:e8cdc05b346a|expression:e8cdc05b346a">
        {row}
        {row}
        {row}
        {row}
      </motion.div>
    </div>
  )
}
