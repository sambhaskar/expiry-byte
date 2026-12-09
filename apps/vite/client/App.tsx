import { ThemeProvider } from "next-themes"
import { BrowserRouter, Route, Routes } from "./lib/router"
import { SiteLayout } from "./components/SiteLayout"
import Index from "./pages/Index"
import Services from "./pages/Services"
import ServiceDetail from "./pages/ServiceDetail"
import Solutions from "./pages/Solutions"
import Templates from "./pages/Templates"
import TemplateCart from "./pages/TemplateCart"
import Orders from "./pages/Orders"
import About from "./pages/About"
import Process from "./pages/Process"
import Technologies from "./pages/Technologies"
import Insights from "./pages/Insights"
import InsightArticle from "./pages/InsightArticle"
import Pricing from "./pages/Pricing"
import Contact from "./pages/Contact"
import Privacy from "./pages/Privacy"
import Terms from "./pages/Terms"
import NotFound from "./pages/NotFound"
import Admin from "./pages/Admin"

/** Every route on the site. Shared by the browser app and the build-time prerender (entry-server.tsx). */
export function AppRoutes() {
  return (
    <Routes>
      <Route path="/admin" element={<Admin />} />
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Index />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/templates/cart" element={<TemplateCart />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/about" element={<About />} />
        <Route path="/process" element={<Process />} />
        <Route path="/technologies" element={<Technologies />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/insights/:slug" element={<InsightArticle />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/privacy-policy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
      </Route>
      {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <AppRoutes />
      </BrowserRouter>
    </ThemeProvider>
  )
}
