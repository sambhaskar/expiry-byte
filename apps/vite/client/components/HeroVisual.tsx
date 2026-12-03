import { motion, useSpring, useTransform, type MotionValue } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

export function HeroVisual({ mx, my }: { mx: MotionValue<number>; my: MotionValue<number> }) {
  const sx = useSpring(mx, { stiffness: 80, damping: 20 })
  const sy = useSpring(my, { stiffness: 80, damping: 20 })
  const rotateY = useTransform(sx, [-0.5, 0.5], [-10, 10])
  const rotateX = useTransform(sy, [-0.5, 0.5], [8, -8])
  const phoneX = useTransform(sx, [-0.5, 0.5], [-24, 24])
  const cardX = useTransform(sx, [-0.5, 0.5], [30, -30])
  const cardY = useTransform(sy, [-0.5, 0.5], [20, -20])

  return (
    <motion.div
      style={{ rotateX, rotateY, transformPerspective: 1400 }}
      className="relative aspect-[5/4] w-full" data-oid="35d24d4a23" data-oid-component-root="true" data-oid-style-dynamic="rotateX,rotateY"
    >
      {/* glow */}
      <div className="pointer-events-none absolute inset-[10%] rounded-full bg-primary/30 blur-[90px]" data-oid="0ac4346e67" />

      {/* Browser */}
      <div className="absolute left-[4%] top-[6%] w-[84%] overflow-hidden rounded-lg border-[6px] border-accent bg-card shadow-[0_40px_80px_-30px_hsl(231_80%_28%/0.55)]" data-oid="aca0b0ae85">
        <div className="flex items-center gap-ds-xs border-b border-border bg-muted px-ds-md py-ds-sm" data-oid="c796b1dd53">
          <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" data-oid="87e1d30e44" />
          <span className="h-2.5 w-2.5 rounded-full bg-warning" data-oid="8f54fdb6f0" />
          <span className="h-2.5 w-2.5 rounded-full bg-success/70" data-oid="97123b0f4f" />
          <span className="type-caption ml-ds-md flex-1 rounded-full bg-card px-ds-md py-[2px] text-center text-muted-foreground" data-oid="71cd0c8f57">experibyte.com</span>
        </div>
        <div className="relative px-ds-xl pb-ds-xl pt-ds-lg" data-oid="207765f8c9">
          <div className="flex items-center justify-between" data-oid="3af3ec0564">
            <span className="font-heading text-sm font-bold text-foreground" data-oid="a7b06c747a">experibyte</span>
            <span className="type-caption text-muted-foreground" data-oid="33a1ad5792">DESIGN / DEVELOPMENT / MOTION</span>
          </div>
          <p className="mt-ds-xl font-heading text-4xl font-extrabold leading-[0.95] tracking-[-0.03em] text-foreground xl:text-5xl" data-oid="068d942a11">MOVE PEOPLE.</p>
          <p className="font-heading text-4xl font-extrabold leading-[0.95] tracking-[-0.03em] text-primary xl:text-5xl" data-oid="3632faa50f">MOVE BUSINESS.</p>
          <p className="type-caption mt-ds-md text-muted-foreground" data-oid="b3016872d2">Websites, motion, apps and AI.</p>
          <span className="type-caption mt-ds-lg inline-flex items-center gap-ds-xs rounded-full bg-foreground px-ds-md py-ds-sm text-card" data-oid="33150949d2">
            Start a Project <ArrowUpRight className="h-3 w-3" data-oid="737393e6a0" />
          </span>
          <div className="pointer-events-none absolute bottom-ds-lg right-[22%] h-24 w-24 rotate-12 rounded-md bg-secondary" data-oid="190a912ae6" />
        </div>
      </div>

      {/* Phone */}
      <motion.div style={{ x: phoneX }} className="absolute bottom-[2%] right-[0%] w-[28%]" data-oid="aea1a23c1d" data-oid-style-dynamic="x">
        <motion.div
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="aspect-[9/18] rotate-[8deg] overflow-hidden rounded-[2rem] border-[6px] border-accent bg-card p-ds-md shadow-[0_30px_60px_-20px_hsl(231_80%_28%/0.6)]" data-oid="68ba7e182e"
        >
          <div className="mx-auto h-1.5 w-12 rounded-full bg-accent" data-oid="3fca447133" />
          <p className="mt-ds-md font-heading text-xs font-bold text-foreground" data-oid="0f031095b4">experibyte</p>
          <p className="mt-ds-sm font-heading text-base font-bold leading-tight text-foreground" data-oid="d43b2072ab">Move people.</p>
          <div className="mt-ds-md rounded-md bg-primary p-ds-sm" data-oid="9c2ee4bf69">
            <p className="font-heading text-sm font-extrabold leading-tight text-primary-foreground" data-oid="106a56f078">Websites</p>
            <p className="font-heading text-sm font-extrabold leading-tight text-primary-foreground" data-oid="66517a91d2">Web Apps</p>
            <p className="font-heading text-sm font-extrabold leading-tight text-secondary" data-oid="b1ceb3cee9">AI</p>
          </div>
          <span className="type-caption mt-ds-md block rounded-full bg-foreground py-ds-xs text-center text-[10px] text-card" data-oid="b114d8e294">Start a Project</span>
        </motion.div>
      </motion.div>

      {/* Chart card */}
      <motion.div style={{ x: cardX, y: cardY }} className="absolute bottom-[4%] left-[-4%] w-[36%]" data-oid="37f3b3fbc5" data-oid-style-dynamic="x,y">
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="rounded-lg border border-border bg-card/90 p-ds-md shadow-[0_30px_60px_-25px_hsl(231_80%_28%/0.45)] backdrop-blur" data-oid="a12627aea9"
        >
          <p className="type-caption text-muted-foreground" data-oid="ce995adb99">From idea to launch</p>
          <p className="mt-ds-xs font-heading text-base font-bold text-foreground" data-oid="e610dd3541">Design. Develop.</p>
          <div className="mt-ds-md flex h-20 items-end gap-ds-xs" data-oid="06ee84a061">
            <span className="h-[30%] flex-1 rounded-sm bg-muted" data-oid="ba0a202681" />
            <span className="h-[45%] flex-1 rounded-sm bg-muted" data-oid="d073ca5d61" />
            <span className="h-[38%] flex-1 rounded-sm bg-muted" data-oid="a085ca6173" />
            <span className="h-[60%] flex-1 rounded-sm bg-muted" data-oid="2366b27d90" />
            <span className="h-[72%] flex-1 rounded-sm bg-muted" data-oid="9bfe3ce5d0" />
            <span className="h-full flex-1 rounded-sm bg-primary" data-oid="341c41fd1f" />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
