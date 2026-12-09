import { useEffect, useState } from "react"
import catalog from "./template-catalog.json"
export type Template = { hidden?: boolean; id: string; name: string; category: string; framework: string; summary: string; version: string; priceInr: number | null; readyForSale: boolean; poster: string; video: string; videoFallback?: string }
export const templates = (catalog as Template[]).filter(template => !template.hidden)
export const inr = (n: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n)
const KEY = "experibyte-template-cart-v1"
export function useTemplateCart() {
  const [ids, setIds] = useState<string[]>([])
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    try { const data: unknown = JSON.parse(localStorage.getItem(KEY) || "[]"); if (Array.isArray(data)) setIds([...new Set(data.filter((id): id is string => typeof id === "string" && templates.some(t => t.id === id)))]) } catch { /* Blocked storage starts an empty cart. */ }
    setLoaded(true)
  }, [])
  useEffect(() => { if (loaded) { try { localStorage.setItem(KEY, JSON.stringify(ids)) } catch { /* Keep the cart in memory. */ } } }, [ids, loaded])
  return { ids, items: templates.filter(t => ids.includes(t.id)), add: (id: string) => setIds(v => v.includes(id) ? v : [...v, id]), remove: (id: string) => setIds(v => v.filter(x => x !== id)), removeMany: (purchased: string[]) => setIds(v => v.filter(id => !purchased.includes(id))), clear: () => setIds([]) }
}
