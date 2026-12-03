import { motion } from "framer-motion"
import { Asterisk } from "lucide-react"

/** Decorative scrolling text band. */
export function TextMarquee({ text, tone = "lime" }: { text: string; tone?: "lime" | "blue" | "ink" }) {
  const row = (
    <div className="flex shrink-0 items-center gap-ds-xl pr-ds-xl" data-oid="575bcf6621" data-oid-component-root="true">
      <span data-tone={tone} className="font-heading text-5xl font-extrabold tracking-[-0.03em] text-foreground data-[tone=blue]:text-primary-foreground data-[tone=ink]:text-card md:text-7xl" data-oid="a7f2aedcfa">{text}</span>
      <Asterisk data-tone={tone} className="h-10 w-10 text-primary data-[tone=blue]:text-secondary data-[tone=ink]:text-secondary" data-oid="fa7e27ac8a" />
      <span data-tone={tone} className="font-heading text-5xl font-extrabold italic tracking-[-0.03em] text-primary data-[tone=blue]:text-secondary data-[tone=ink]:text-secondary md:text-7xl" data-oid="26336ae58f">{text}</span>
      <Asterisk data-tone={tone} className="h-10 w-10 text-primary data-[tone=blue]:text-secondary data-[tone=ink]:text-secondary" data-oid="37ce2b3dd8" />
    </div>
  )
  return (
    <div aria-hidden="true" data-tone={tone} className="relative z-10 -ml-[5%] w-[110%] rotate-[-1.5deg] overflow-hidden border-y-2 border-foreground bg-secondary py-ds-lg data-[tone=blue]:bg-primary data-[tone=ink]:bg-foreground" data-oid="9c9aa262bc" data-oid-component-root="true">
      <motion.div className="flex w-max" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} data-oid="352badcb12" data-oid-text-editable="false" data-oid-text-source="expression:e8cdc05b346a|expression:e8cdc05b346a|expression:e8cdc05b346a|expression:e8cdc05b346a">
        {row}
        {row}
        {row}
        {row}
      </motion.div>
    </div>
  )
}
