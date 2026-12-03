// Build-time renderer used by scripts/prerender.mjs (not shipped to the browser).
// It renders a route's page content to HTML so search engines and link previews can read it
// without running JavaScript, the same way the live Experibyte site is prerendered.
// The theme provider is left out: the site is light-only and the browser app applies the theme.
import { renderToString } from "react-dom/server"
import { StaticRouter } from "react-router-dom/server"
import { AppRoutes } from "./App"

export function render(url: string) {
  return renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>,
  )
}
