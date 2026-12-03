import type { ReactNode } from "react"
import { Eyebrow, Mesh } from "./fx"

export function LegalPage({ title, updated, intro, children }: { title: string; updated: string; intro: string; children: ReactNode }) {
  return (
    <main className="min-h-screen bg-background" data-oid="7d7b6cefa0" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true">
      <section className="relative overflow-hidden pb-10 pt-36 sm:pb-14 sm:pt-44" data-oid="d3644c8bda" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
        <Mesh intensity={0.6} />
        <div className="relative mx-auto max-w-[860px] px-ds-lg" data-oid="42bc2ddf5c" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          <Eyebrow>Experibyte / Legal</Eyebrow>
          <h1 className="mt-ds-xl text-foreground t-h1 t-h1--sentence" data-oid="7559511286" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{title}</h1>
          <p className="mt-ds-md text-muted-foreground t-small" data-oid="707a544262" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{updated}</p>
        </div>
      </section>
      <section className="pb-20 pt-4 sm:pb-28 sm:pt-6" data-oid="41ed10eed8" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
        <div className="mx-auto max-w-[860px] px-ds-lg" data-oid="68caacea74" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          <p className="text-foreground t-lede" data-oid="67a1e3e5df" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{intro}</p>
          <div className="mt-10 flex flex-col gap-9 sm:mt-14 sm:gap-12 [&_h2]:text-balance [&_p]:mt-3 [&_p]:leading-[1.75] [&_a]:break-words" data-oid="e6bca9ee98" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{children}</div>
        </div>
      </section>
    </main>
  )
}
