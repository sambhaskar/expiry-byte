import { useEffect } from "react"
import seo from "./seo-pages.json"

type SeoEntry = { title: string; description: string }

// Titles and descriptions match the live Experibyte site (seo-pages.json). The build step
// (scripts/prerender.mjs) writes the same values into each page's static HTML.
function seoFor(pathname: string): SeoEntry | undefined {
  const key = pathname.replace(/^\/+|\/+$/g, "")
  if (!key) return seo.home
  if (key === "privacy") return seo.legal.find((p) => p.path === "privacy-policy")
  return (seo.pages as Record<string, SeoEntry>)[key] ?? seo.legal.find((p) => p.path === key)
}

function setMeta(selector: string, attr: "name" | "property", key: string, value: string) {
  let meta = document.querySelector<HTMLMetaElement>(selector)
  if (!meta) {
    meta = document.createElement("meta")
    meta.setAttribute(attr, key)
    document.head.appendChild(meta)
  }
  meta.content = value
}

/** Sets the page title and description. Known routes use the site's SEO copy; others use the values passed in. */
export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    const entry = seoFor(window.location.pathname)
    const t = entry?.title ?? title
    const d = entry?.description ?? description
    document.title = t
    setMeta('meta[name="description"]', "name", "description", d)
    setMeta('meta[property="og:title"]', "property", "og:title", t)
    setMeta('meta[property="og:description"]', "property", "og:description", d)
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", t)
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", d)
  }, [title, description])
}
