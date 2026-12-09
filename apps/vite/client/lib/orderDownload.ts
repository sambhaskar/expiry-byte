import { backendUrl } from "./backend"

export type DownloadItem = { id: string; version: string }
async function readJson(response: Response) { try { return await response.json() } catch { return {} } }

/** Asks the server for a private, expiring link for one paid file and starts the browser download. */
export async function startDownload(orderId: string, token: string, item: DownloadItem) {
  const headers = { Authorization: `Bearer ${token}` }
  const base = `${backendUrl}/api/store/orders/${orderId}/downloads/${item.id}`
  const response = await fetch(`${base}/link`, { headers, signal: AbortSignal.timeout(30000) })
  const result = await readJson(response)
  const anchor = document.createElement("a")
  if (response.ok && typeof result.url === "string" && result.url.startsWith("https://")) {
    anchor.href = result.url
  } else if (response.status === 404 && result.error === "Endpoint not found.") {
    const legacy = await fetch(base, { headers, signal: AbortSignal.timeout(60000) })
    if (!legacy.ok) throw new Error((await readJson(legacy)).error || "This download is unavailable.")
    anchor.href = URL.createObjectURL(await legacy.blob())
    window.setTimeout(() => URL.revokeObjectURL(anchor.href), 60000)
  } else throw new Error(result.error || "This download is unavailable.")
  anchor.download = `${item.id}-${item.version}.zip`
  document.body.appendChild(anchor); anchor.click(); anchor.remove()
}
