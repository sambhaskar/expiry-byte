export const backendUrl = import.meta.env.DEV ? "http://localhost:10000" : (import.meta.env.VITE_API_URL || "https://experibyte-payments.onrender.com").replace(/\/$/, "")
export async function sendSubmission(kind: "feedback" | "contact", payload: Record<string, unknown>, requestId: string, signal?: AbortSignal) {
  if (!backendUrl) throw new Error("The enquiry service is not configured.")
  const response = await fetch(`${backendUrl}/api/forms/${kind}`, { method: "POST", headers: { "Content-Type": "application/json", "Idempotency-Key": requestId }, body: JSON.stringify(payload), signal: signal || AbortSignal.timeout(20000) })
  const result = await response.json()
  if (!response.ok || result.success !== true) throw new Error(result.error || "Your message could not be saved.")
  return result
}
