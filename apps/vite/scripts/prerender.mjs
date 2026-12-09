// Post-build step, ported from the live Experibyte site (aerlanding/scripts/prerender.mjs).
//
// For every route it writes dist/<route>/index.html with the page content rendered to HTML plus
// that page's title, description, canonical URL, social tags and structured data, so crawlers and link previews see the right
// metadata and Cloudflare can serve deep links directly. It also writes sitemap.xml, robots.txt,
// llms.txt, a branded 404.html and _redirects for URLs that changed from the old site.
//
// Set SITE_URL to the final HTTPS home page URL when building (default https://experibyte.com/).
import { mkdir, readFile, writeFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"
import { createServer } from "vite"

const seo = JSON.parse(await readFile(new URL("../client/lib/seo-pages.json", import.meta.url), "utf8"))
const EMAIL = "hello@experibyte.com"
const dist = new URL("../dist/", import.meta.url)
const out = (path) => new URL(path, dist)

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")

const html = await readFile(out("index.html"), "utf8")

// Render page content with the app's own components (client/entry-server.tsx).
// The browser mounts the app fresh (createRoot), so React's server-side useLayoutEffect warning does
// not apply here; it is filtered so real errors stay visible in the build log.
const logError = console.error
console.error = (...args) => {
  if (typeof args[0] === "string" && args[0].includes("useLayoutEffect does nothing on the server")) return
  logError(...args)
}
const vite = await createServer({ root: fileURLToPath(new URL("..", import.meta.url)), server: { middlewareMode: true }, appType: "custom", logLevel: "error" })
const { render } = await vite.ssrLoadModule("/client/entry-server.tsx")
const root = '<div id="root"></div>'
if (!html.includes(root)) throw new Error("Could not find the root element in dist/index.html")
// Function replacements throughout: page text and JSON may contain "$", which string replacements would mangle.
const withContent = (doc, url) => doc.replace(root, () => `<div id="root">${render(url)}</div>`)

const siteUrl = process.env.SITE_URL || "https://experibyte.com/"
const parsed = new URL(siteUrl)
if (parsed.protocol !== "https:") throw new Error("SITE_URL must use HTTPS")
const canonical = parsed.href.endsWith("/") ? parsed.href : `${parsed.href}/`
const pageUrl = (path) => new URL(`${path}/`, canonical).href

// Swaps title/description (and their og/twitter twins) in the base index.html.
const replaceOnce = (doc, re, value, label) => {
  if (!re.test(doc)) throw new Error(`index.html is missing ${label}`)
  return doc.replace(re, (_, before, after) => `${before}${esc(value)}${after}`)
}
const withMeta = (doc, { title, description }) => {
  doc = replaceOnce(doc, /(<title>)[^<]*(<\/title>)/, title, "<title>")
  doc = replaceOnce(doc, /(<meta name="description" content=")[^"]*(" \/>)/, description, "meta description")
  doc = replaceOnce(doc, /(<meta property="og:title" content=")[^"]*(" \/>)/, title, "og:title")
  doc = replaceOnce(doc, /(<meta property="og:description" content=")[^"]*(" \/>)/, description, "og:description")
  doc = replaceOnce(doc, /(<meta name="twitter:title" content=")[^"]*(" \/>)/, title, "twitter:title")
  doc = replaceOnce(doc, /(<meta name="twitter:description" content=")[^"]*(" \/>)/, description, "twitter:description")
  return doc
}
const robots = (doc, value) => doc.replace('<meta name="robots" content="index, follow" />', () => `<meta name="robots" content="${value}" />`)
const head = (href, extra = "") => `<link rel="canonical" href="${href}" />\n    <meta property="og:url" content="${href}" />${extra}`
const ldJson = (data) => `\n    <script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`
const insertHead = (doc, markup) => doc.replace("</head>", () => `    ${markup}\n</head>`)

const orgId = `${canonical}#organization`
const structuredData = () => ({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${canonical}#website`, name: "Experibyte", url: canonical, description: seo.home.description, inLanguage: "en", publisher: { "@id": orgId } },
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": orgId,
      name: "Experibyte",
      alternateName: ["Experibyte Technologies", "Experi Byte"],
      url: canonical,
      logo: { "@type": "ImageObject", url: new URL("logo.png", canonical).href },
      image: new URL("share-image.jpg", canonical).href,
      email: EMAIL,
      description: "Experibyte builds websites, interactive digital experiences, web applications and practical AI integrations for businesses ready to move forward.",
      slogan: "Websites that move people. Technology that moves businesses.",
      areaServed: [{ "@type": "Country", name: "India" }, "Worldwide"],
      priceRange: "₹₹",
      contactPoint: [{ "@type": "ContactPoint", contactType: "sales", email: EMAIL }],
      knowsAbout: seo.home.keywords,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Experibyte services",
        itemListElement: Object.entries(seo.pages).filter(([k]) => k.startsWith("services/")).map(([, p]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: p.name } })),
      },
    },
    { "@type": "WebPage", "@id": `${canonical}#webpage`, url: canonical, name: seo.home.title, description: seo.home.description, isPartOf: { "@id": `${canonical}#website` }, about: { "@id": orgId } },
  ],
})

const pageStructuredData = (key, page) => {
  const url = pageUrl(key)
  const types = { about: "AboutPage", contact: "ContactPage", templates: "CollectionPage" }
  const isServiceDetail = key.startsWith("services/")
  const trail = [{ name: "Home", item: canonical }]
  if (isServiceDetail) trail.push({ name: "Services", item: pageUrl("services") })
  if (page.article) trail.push({ name: "Insights", item: pageUrl("insights") })
  trail.push({ name: page.name, item: url })
  const graph = [
    { "@type": types[key] || "WebPage", "@id": `${url}#webpage`, url, name: page.title, description: page.description, isPartOf: { "@id": `${canonical}#website` }, about: { "@id": orgId } },
    { "@type": "BreadcrumbList", itemListElement: trail.map((step, i) => ({ "@type": "ListItem", position: i + 1, ...step })) },
  ]
  if (page.article) {
    const a = page.article
    graph.push({ "@type": "Article", headline: a.title, description: a.description, url, articleSection: a.category, inLanguage: "en", author: { "@id": orgId }, publisher: { "@id": orgId } })
  }
  if (isServiceDetail) {
    graph.push({ "@type": "Service", name: page.name, description: page.description, url, provider: { "@id": orgId }, areaServed: [{ "@type": "Country", name: "India" }, "Worldwide"] })
  }
  return { "@context": "https://schema.org", "@graph": graph }
}

// Home
const homeDoc = robots(withMeta(html, seo.home), "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1")
  .replace("</title>", () => `</title>\n    <meta name="keywords" content="${esc(seo.home.keywords.join(", "))}" />\n    <meta name="author" content="Experibyte" />`)
await writeFile(out("index.html"), insertHead(withContent(homeDoc, "/"), head(canonical, ldJson(structuredData()))))

// Pages
for (const [key, page] of Object.entries(seo.pages)) {
  let doc = withContent(withMeta(html, page), `/${key}`)
  if (page.noindex) doc = robots(doc, "noindex, follow")
  await mkdir(out(`${key}/`), { recursive: true })
  await writeFile(out(`${key}/index.html`), insertHead(doc, head(pageUrl(key), ldJson(pageStructuredData(key, page)))))
}

// Legal pages
for (const { path, title, description } of seo.legal) {
  await mkdir(out(`${path}/`), { recursive: true })
  await writeFile(out(`${path}/index.html`), insertHead(withContent(withMeta(html, { title, description }), `/${path}`), head(pageUrl(path))))
}

// Private admin entry point. Only the sign-in screen is rendered; data requires authentication.
await mkdir(out("admin/"), { recursive: true })
await writeFile(out("admin/index.html"), withContent(robots(withMeta(html, { title:"Admin | Experibyte", description:"Private Experibyte store administration." }), "noindex, nofollow"), "/admin"))
await writeFile(out("_headers"), "/admin\n  X-Robots-Tag: noindex, nofollow\n  X-Frame-Options: DENY\n/admin/*\n  X-Robots-Tag: noindex, nofollow\n  X-Frame-Options: DENY\n")

// Private order downloads page (reached from the emailed link). Not indexed.
await mkdir(out("orders/"), { recursive: true })
await writeFile(out("orders/index.html"), withContent(robots(withMeta(html, { title:"Your downloads | Experibyte", description:"Open your purchased website templates." }), "noindex, nofollow"), "/orders"))

// Branded 404 (Cloudflare serves it for unknown URLs). Not indexed.
await writeFile(
  out("404.html"),
  withContent(robots(withMeta(html, { title: "Page not found | Experibyte", description: "This page could not be found. Head back to the Experibyte home page." }), "noindex, nofollow"), "/404"),
)

// Sitemap, robots.txt, llms.txt
const today = new Date().toISOString().slice(0, 10)
const entries = [
  { loc: canonical, priority: "1.0", changefreq: "weekly" },
  ...Object.entries(seo.pages).filter(([, p]) => !p.noindex).map(([key, { priority }]) => ({ loc: pageUrl(key), priority, changefreq: "monthly" })),
  ...seo.legal.map(({ path }) => ({ loc: pageUrl(path), priority: "0.3", changefreq: "yearly" })),
]
const urls = entries.map((e) => `<url><loc>${e.loc}</loc><lastmod>${today}</lastmod><changefreq>${e.changefreq}</changefreq><priority>${e.priority}</priority></url>`).join("")
await writeFile(out("sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>\n`)

const bots = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot", "Bingbot"]
await writeFile(
  out("robots.txt"),
  `User-agent: *\nAllow: /\nDisallow: /admin\n\n# AI search and answer crawlers are welcome\n${bots.map((b) => `User-agent: ${b}\nAllow: /\nDisallow: /admin`).join("\n")}\n\nSitemap: ${new URL("sitemap.xml", canonical).href}\n`,
)

await writeFile(
  out("llms.txt"),
  `# Experibyte

> Experibyte builds websites, interactive digital experiences, web applications and practical AI integrations for businesses ready to move forward, in India and worldwide.

Experibyte (also written "Experi Byte" or "Experibyte Technologies") works online with startups, growing businesses, e-commerce brands and agencies. Every project starts with a written quote based on the agreed scope.

## Pages
- [Home](${canonical})
${Object.entries(seo.pages).filter(([, p]) => !p.noindex).map(([key, p]) => `- [${p.name}](${pageUrl(key)}): ${p.description}`).join("\n")}
- [Privacy Policy](${pageUrl("privacy-policy")})
- [Terms & Conditions](${pageUrl("terms")})

## Contact
- Email: ${EMAIL}
- Website: ${canonical}
`,
)

// URLs from the previous site that moved, so old links and search results keep working.
await writeFile(
  out("_redirects"),
  [
    "/work /about/ 301",
    "/work/ /about/ 301",
    "/v2 / 301",
    "/v2/ / 301",
    "/privacy /privacy-policy/ 301",
    "/privacy/ /privacy-policy/ 301",
    "/insights/where-ai-helps-small-business /insights/where-ai-can-help-a-small-business/ 301",
    "/insights/where-ai-helps-small-business/ /insights/where-ai-can-help-a-small-business/ 301",
  ].join("\n") + "\n",
)

await vite.close()
console.log(`Prerendered ${Object.keys(seo.pages).length + seo.legal.length + 1} pages for ${canonical}`)
