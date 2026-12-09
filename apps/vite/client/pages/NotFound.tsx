import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { usePageMeta } from "../lib/meta"

export default function NotFound() {
  usePageMeta("Page not found | Experibyte", "This page could not be found. Head back to the Experibyte home page.")

  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center bg-background px-ds-lg pb-ds-3xl pt-[9rem] text-center" data-oid="ee9a19527b" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true">
      <p className="text-primary t-label" data-oid="e94a342b4a" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">Error 404</p>
      <h1 className="mt-ds-md text-foreground t-h1 t-h1--sentence" data-oid="a768582dce" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">Page not found</h1>
      <p className="mt-ds-md text-muted-foreground t-body" data-oid="bff6eb77f4" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">This page moved on. Let’s get you somewhere useful.</p>
      <Link to="/" className="group mt-ds-xl inline-flex items-center gap-ds-sm rounded-full bg-primary px-ds-lg py-ds-md text-primary-foreground transition-[background-color,color,box-shadow] duration-300 ease-out t-button" data-oid="f4569f1c5d" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
        Back to Home
        <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5 motion-reduce:transition-none" data-oid="c607a9d5dc" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
      </Link>
    </main>
  )
}
