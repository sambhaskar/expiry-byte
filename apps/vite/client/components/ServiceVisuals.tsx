import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Bot, Calendar, CheckCircle2, ChevronDown, Users, BarChart3 } from "lucide-react"

export function BrowserVisual() {
  return (
    <div className="overflow-hidden rounded-lg border border-foreground/10 bg-card shadow-[0_40px_100px_-40px_hsl(230.9_100%_58.4%/0.35)]" data-oid="5d0274c013" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="flex items-center gap-ds-sm border-b border-foreground/10 bg-foreground/5 px-ds-md py-ds-sm" data-oid="1075520022">
        <span className="h-2.5 w-2.5 rounded-full bg-border" data-oid="5745a2c9e1" /><span className="h-2.5 w-2.5 rounded-full bg-border" data-oid="fcd4d2bf47" /><span className="h-2.5 w-2.5 rounded-full bg-border" data-oid="dd9a98fe73" />
        <span className="ml-ds-sm flex-1 rounded-full bg-card px-ds-md py-ds-xs text-center text-xs text-muted-foreground t-art" data-oid="3bdf4e97b1">yourbusiness.com</span>
      </div>
      <div className="p-ds-lg" data-oid="a9b68b587a">
        <div className="flex items-center justify-between" data-oid="5b1f6da863">
          <span className="text-sm text-foreground t-art" data-oid="b5c8edaf5a">Your business</span>
          <span className="flex gap-ds-md text-xs text-muted-foreground t-art" data-oid="477cbffa5d"><span data-oid="68535536da">Services</span><span data-oid="1f1a11f217">About</span><span data-oid="6478affa81">Contact</span></span>
        </div>
        <p className="mt-ds-xl text-4xl leading-tight tracking-tight text-foreground t-art" data-oid="3728e22856">Clear. Fast.<br data-oid="2cd109143e" /><span className="text-primary" data-oid="af6618f5ea">Ready to act.</span></p>
        <span className="mt-ds-md inline-block rounded-full bg-primary px-ds-md py-ds-xs text-sm text-primary-foreground t-art" data-oid="ea5705e0ce">Book a call</span>
        <div className="mt-ds-lg grid grid-cols-3 gap-ds-sm" data-oid="627297b965">
          <span className="rounded-md bg-foreground/5 p-ds-sm text-xs text-foreground t-art" data-oid="746ee55b9c">Service one</span>
          <span className="rounded-md bg-foreground/5 p-ds-sm text-xs text-foreground t-art" data-oid="0275a753a3">Service two</span>
          <span className="rounded-md bg-foreground/5 p-ds-sm text-xs text-foreground t-art" data-oid="857587a1ca">Service three</span>
        </div>
      </div>
    </div>
  )
}

export function ScrollVisual() {
  return (
    <div className="relative h-[420px] overflow-hidden rounded-lg bg-foreground/10" data-oid="6ff35dcc80" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <motion.div className="flex flex-col gap-ds-md p-ds-lg" animate={{ y: ["0%", "-50%"] }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} data-oid="f2bd6d624a">
        {[0, 1].map((k) => (
          <div key={k} className="flex flex-col gap-ds-md" data-oid="ac1519b112" data-oid-shared="true" data-oid-instance-targetable="true">
            <div className="flex h-40 items-end rounded-md bg-primary p-ds-md" data-oid="d1875b608b" data-oid-shared="true" data-oid-instance-targetable="true"><span className="text-3xl text-primary-foreground t-art" data-oid="f7b7b2055b" data-oid-shared="true" data-oid-instance-targetable="true">Scroll</span></div>
            <div className="flex h-28 items-end rounded-md bg-primary p-ds-md" data-oid="4a80f48727" data-oid-shared="true" data-oid-instance-targetable="true"><span className="text-3xl text-foreground t-art" data-oid="bac364c314" data-oid-shared="true" data-oid-instance-targetable="true">Story</span></div>
            <div className="h-20 rounded-md bg-foreground/10" data-oid="7865121339" data-oid-shared="true" data-oid-instance-targetable="true" />
          </div>
        ))}
      </motion.div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-foreground to-transparent" data-oid="fc9184febf" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-foreground to-transparent" data-oid="f3dd1bedf1" />
    </div>
  )
}

export function AppVisual() {
  return (
    <div className="overflow-hidden rounded-lg border border-foreground/10 bg-card shadow-[0_40px_100px_-40px_hsl(230.9_100%_58.4%/0.35)]" data-oid="0c0ba3b6a1" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="flex" data-oid="b821e9ecc6">
        <div className="hidden w-40 flex-col gap-ds-sm bg-foreground/10 p-ds-md sm:flex" data-oid="3fe897b23c">
          <span className="text-sm text-foreground t-art" data-oid="1e91524568">Web Applications</span>
          <span className="mt-ds-md rounded-md bg-primary px-ds-sm py-ds-xs text-xs text-primary-foreground t-art" data-oid="7a685a5acd">Dashboard</span>
          <span className="px-ds-sm text-xs text-border t-art" data-oid="da85e800df">Bookings</span>
          <span className="px-ds-sm text-xs text-border t-art" data-oid="d67224d5c0">Customers</span>
          <span className="px-ds-sm text-xs text-border t-art" data-oid="9515ce0496">Reports</span>
        </div>
        <div className="flex-1 p-ds-lg" data-oid="1ed8946ea7">
          <div className="grid grid-cols-3 gap-ds-sm" data-oid="85337e55f0">
            <div className="rounded-md bg-foreground/5 p-ds-sm" data-oid="2b46abbac0"><Calendar className="h-4 w-4 text-primary" data-oid="72739017d1" /><div className="mt-ds-sm h-2 w-10 rounded-full bg-border" data-oid="34b19b5f35" /></div>
            <div className="rounded-md bg-foreground/5 p-ds-sm" data-oid="7576cce5a4"><Users className="h-4 w-4 text-primary" data-oid="cfc45dfb19" /><div className="mt-ds-sm h-2 w-12 rounded-full bg-border" data-oid="d89cea6b4b" /></div>
            <div className="rounded-md bg-foreground/5 p-ds-sm" data-oid="671ed9556d"><BarChart3 className="h-4 w-4 text-primary" data-oid="828f60b3e5" /><div className="mt-ds-sm h-2 w-8 rounded-full bg-border" data-oid="a3a9f48b2b" /></div>
          </div>
          <div className="mt-ds-md flex h-40 items-end gap-ds-sm rounded-md bg-foreground/5 p-ds-md" data-oid="1e00709d20">
            {[40, 65, 50, 80, 60, 90, 75].map((h, i) => (
              <motion.div key={i} className="flex-1 rounded-t-sm bg-primary" initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ duration: 0.8, delay: 0.3 + i * 0.08 }} data-oid="17beb6131b" data-oid-shared="true" data-oid-instance-targetable="true" />
            ))}
          </div>
          <div className="mt-ds-md flex flex-col gap-ds-xs" data-oid="afcdb681f7">
            <div className="h-3 rounded-full bg-foreground/5" data-oid="86f927c609" /><div className="h-3 w-4/5 rounded-full bg-foreground/5" data-oid="db3936d0f1" />
          </div>
        </div>
      </div>
    </div>
  )
}

const chat = [
  { q: "Do you build booking systems?", a: "Yes. Booking and scheduling platforms are one of the web applications Experibyte builds.", handoff: false },
  { q: "What does a basic website cost?", a: "Basic websites start at ₹14,999 for up to 5 standard pages. Larger projects get a written quote.", handoff: false },
  { q: "Can you promise I will rank first on Google?", a: "I can’t answer that reliably, so I’m passing you to a person.", handoff: true },
]

export function ChatVisual() {
  const [active, setActive] = useState(0)
  const current = chat[active]
  return (
    <div className="overflow-hidden rounded-lg border border-foreground/10 bg-card shadow-[0_40px_100px_-40px_hsl(230.9_100%_58.4%/0.35)]" data-oid="9132176c20" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="flex items-center justify-between border-b border-foreground/10 px-ds-lg py-ds-md" data-oid="0c98852fa9">
        <span className="flex items-center gap-ds-sm text-sm text-foreground t-art" data-oid="7c44281ed2"><Bot className="h-5 w-5 text-primary" data-oid="a9836e3f41" />Website assistant</span>
        <span className="rounded-full bg-foreground/5 px-ds-sm py-ds-xs text-xs text-primary t-art" data-oid="eb8da2043d">Example</span>
      </div>
      <div className="min-h-[220px] p-ds-lg" aria-live="polite" data-oid="54fb3b13b0">
        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="flex flex-col gap-ds-sm" data-oid="7b0e4a257b" data-oid-text-editable="false" data-oid-text-source="element:p|element:p|expression:1b9e10352561">
            <p className="self-end rounded-lg rounded-br-sm bg-primary px-ds-md py-ds-sm text-[15px] text-primary-foreground t-art" data-oid="e156e43afe">{current.q}</p>
            <p className="max-w-[85%] rounded-lg rounded-bl-sm bg-foreground/5 px-ds-md py-ds-sm text-[15px] text-foreground t-art" data-oid="c74d2d0d46">{current.a}</p>
            {current.handoff && <p className="inline-flex items-center gap-ds-xs self-start text-sm text-success t-art" data-oid="4b01fde0d5"><CheckCircle2 className="h-4 w-4" data-oid="aa6d2ac150" />Connected to the Experibyte team</p>}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex flex-col gap-ds-xs border-t border-foreground/10 p-ds-md" data-oid="fa2d97f466">
        <button type="button" aria-pressed={active === 0} onClick={() => setActive(0)} className="rounded-full border border-foreground/10 px-ds-md py-ds-sm text-left text-sm text-foreground transition-colors hover:border-primary aria-pressed:border-primary aria-pressed:bg-foreground/5 aria-pressed:text-primary t-art" data-oid="a7b307354d">Do you build booking systems?</button>
        <button type="button" aria-pressed={active === 1} onClick={() => setActive(1)} className="rounded-full border border-foreground/10 px-ds-md py-ds-sm text-left text-sm text-foreground transition-colors hover:border-primary aria-pressed:border-primary aria-pressed:bg-foreground/5 aria-pressed:text-primary t-art" data-oid="349447cf5a">What does a basic website cost?</button>
        <button type="button" aria-pressed={active === 2} onClick={() => setActive(2)} className="rounded-full border border-foreground/10 px-ds-md py-ds-sm text-left text-sm text-foreground transition-colors hover:border-primary aria-pressed:border-primary aria-pressed:bg-foreground/5 aria-pressed:text-primary t-art" data-oid="7f8abacab4">Can you promise I will rank first on Google?</button>
      </div>
    </div>
  )
}

export function BookingVisual() {
  const [mode, setMode] = useState<"wireframe" | "interface">("interface")
  return (
    <div className="overflow-hidden rounded-lg border border-foreground/10 bg-card shadow-[0_40px_100px_-40px_hsl(230.9_100%_58.4%/0.35)]" data-oid="b07e21df25" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="flex justify-center gap-ds-xs border-b border-foreground/10 p-ds-sm" data-oid="13579ec912">
        <button type="button" aria-pressed={mode === "wireframe"} onClick={() => setMode("wireframe")} className="rounded-full px-ds-md py-ds-xs text-sm text-muted-foreground aria-pressed:bg-primary aria-pressed:text-primary-foreground t-art" data-oid="4c8fe72c04">Wireframe</button>
        <button type="button" aria-pressed={mode === "interface"} onClick={() => setMode("interface")} className="rounded-full px-ds-md py-ds-xs text-sm text-muted-foreground aria-pressed:bg-primary aria-pressed:text-primary-foreground t-art" data-oid="0cfec573ea">Interface</button>
      </div>
      <div data-mode={mode} className="group p-ds-lg" data-oid="355e657bd1">
        <p className="text-2xl text-foreground group-data-[mode=wireframe]:text-muted-foreground t-art" data-oid="c6768fd109">Book your first session</p>
        <p className="mt-ds-xs text-[15px] text-muted-foreground t-art" data-oid="6e539f16cc">Pick a time that suits you.</p>
        <p className="mt-ds-lg flex items-center justify-between rounded-md border border-foreground/10 px-ds-md py-ds-sm text-sm text-foreground group-data-[mode=wireframe]:border-dashed t-art" data-oid="701a8cc234">Choose a time<ChevronDown className="h-4 w-4" data-oid="135de79778" /></p>
        <div className="mt-ds-md grid grid-cols-3 gap-ds-sm" data-oid="689a9f945a">
          <span className="rounded-md bg-primary px-ds-sm py-ds-sm text-center text-sm text-primary-foreground transition-colors group-data-[mode=wireframe]:border group-data-[mode=wireframe]:border-dashed group-data-[mode=wireframe]:border-foreground/10 group-data-[mode=wireframe]:bg-transparent group-data-[mode=wireframe]:text-muted-foreground t-art" data-oid="2812505077">Mon 10:00</span>
          <span className="rounded-md bg-foreground/5 px-ds-sm py-ds-sm text-center text-sm text-foreground transition-colors group-data-[mode=wireframe]:border group-data-[mode=wireframe]:border-dashed group-data-[mode=wireframe]:border-foreground/10 group-data-[mode=wireframe]:bg-transparent group-data-[mode=wireframe]:text-muted-foreground t-art" data-oid="c295fa1480">Tue 14:30</span>
          <span className="rounded-md bg-foreground/5 px-ds-sm py-ds-sm text-center text-sm text-foreground transition-colors group-data-[mode=wireframe]:border group-data-[mode=wireframe]:border-dashed group-data-[mode=wireframe]:border-foreground/10 group-data-[mode=wireframe]:bg-transparent group-data-[mode=wireframe]:text-muted-foreground t-art" data-oid="dd22a5a8c6">Thu 09:00</span>
        </div>
        <div className="mt-ds-lg h-11 rounded-full bg-foreground/10 transition-colors group-data-[mode=wireframe]:border group-data-[mode=wireframe]:border-dashed group-data-[mode=wireframe]:border-foreground/10 group-data-[mode=wireframe]:bg-transparent" data-oid="6b82a28286" />
      </div>
    </div>
  )
}
