import { useRef, useState, type FormEvent, type ReactNode } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, Check } from "lucide-react"
import { sendSubmission } from "../lib/backend"

/* Project enquiries are persisted by the backend before success is shown. */
const recipient = "hello@experibyte.com"

const helpOptions = ["Website", "Animated Website", "Web Application", "AI", "UI/UX", "SEO", "Not Sure Yet"]
const budgetOptions = ["Under ₹50,000", "₹50,000 – ₹1,50,000", "₹1,50,000 – ₹5,00,000", "₹5,00,000+", "Not sure yet"]
const timelineOptions = ["As soon as possible", "Within 1 month", "1–3 months", "3+ months", "Flexible"]

type Status = { type: "" | "sending" | "success" | "error"; message: string }

const fieldClass =
  "h-12 w-full rounded-md border border-input bg-background px-ds-md text-foreground outline-none transition-colors focus:border-primary user-invalid:border-destructive t-input"

function Field({ label, htmlFor, className = "", children }: { label: string; htmlFor: string; className?: string; children: ReactNode }) {
  return (
    <div className={`flex flex-col gap-ds-xs ${className}`}>
      <label htmlFor={htmlFor} className="text-foreground t-label">{label}</label>
      {children}
    </div>
  )
}

export function ContactForm({ submitLabel = "Send Project Enquiry" }: { submitLabel?: string }) {
  const formRef = useRef<HTMLFormElement>(null)
  const requestId = useRef<string | null>(null)
  const busy = useRef(false)
  const [status, setStatus] = useState<Status>({ type: "", message: "" })
  const [sending, setSending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = formRef.current
    if (!form?.reportValidity() || busy.current) return
    if (String(new FormData(form).get("_honey") || "").trim()) return
    busy.current = true
    requestId.current ||= crypto.randomUUID()

    setSending(true)
    setStatus({ type: "sending", message: "Sending your enquiry…" })
    try {
      await sendSubmission("contact", Object.fromEntries(new FormData(form)), requestId.current)
      requestId.current = null
      form.reset()
      setStatus({ type: "success", message: "Thanks! Your enquiry has been sent. We will get back to you soon." })
    } catch {
      setStatus({ type: "error", message: `Your enquiry could not be sent. Please email ${recipient} or try again.` })
    } finally {
      busy.current = false
      setSending(false)
    }
  }

  return (
    <form
      ref={formRef}
      id="form"
      method="POST"
      onSubmit={handleSubmit}
      className="grid gap-ds-lg md:grid-cols-2 md:rounded-lg md:border md:border-border md:bg-background md:p-ds-xl"
    >
      <input type="hidden" name="_subject" value="New enquiry from Experibyte website" />
      <input type="hidden" name="_template" value="table" />
      {/* Honeypot: real visitors never see or fill this, bots usually do. */}
      <input type="text" name="_honey" style={{ display: "none" }} tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <Field label="Your name*" htmlFor="name">
        <input id="name" name="name" autoComplete="name" required className={fieldClass} />
      </Field>
      <Field label="Business / organisation" htmlFor="business">
        <input id="business" name="business" autoComplete="organization" className={fieldClass} />
      </Field>
      <Field label="Work email*" htmlFor="email">
        <input id="email" name="email" type="email" autoComplete="email" required className={fieldClass} />
      </Field>
      <Field label="Phone / WhatsApp" htmlFor="phone">
        <input id="phone" name="phone" type="tel" autoComplete="tel" className={fieldClass} />
      </Field>
      <Field label="I need help with" htmlFor="service" className="md:col-span-2">
        <select id="service" name="service" defaultValue="Not Sure Yet" className={fieldClass}>
          {helpOptions.map((o) => <option key={o}>{o}</option>)}
        </select>
      </Field>
      <Field label="Approximate budget (optional)" htmlFor="budget">
        <select id="budget" name="budget" defaultValue="" className={fieldClass}>
          <option value="">Select a range</option>
          {budgetOptions.map((o) => <option key={o}>{o}</option>)}
        </select>
      </Field>
      <Field label="Preferred launch timeline (optional)" htmlFor="timeline">
        <select id="timeline" name="timeline" defaultValue="" className={fieldClass}>
          <option value="">Select a timeline</option>
          {timelineOptions.map((o) => <option key={o}>{o}</option>)}
        </select>
      </Field>
      <Field label="Project description*" htmlFor="message" className="md:col-span-2">
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          placeholder="What you are building, what is not working or what you want to improve."
          className="w-full rounded-md border border-input bg-background px-ds-md py-ds-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary user-invalid:border-destructive t-input"
        />
      </Field>

      <label className="flex items-start gap-ds-sm text-foreground md:col-span-2 t-small">
        <input type="checkbox" name="privacyConsent" value="accepted" required className="mt-[3px] h-4 w-4 shrink-0 accent-primary" />
        <span>
          I have read the{" "}
          <Link to="/privacy-policy" className="text-primary underline underline-offset-2">Privacy Policy</Link>{" "}
          and understand how my enquiry information will be processed.*
        </span>
      </label>

      <div className="flex flex-col items-start gap-ds-md md:col-span-2">
        <button
          type="submit"
          disabled={sending}
          className="group inline-flex items-center gap-ds-sm rounded-full bg-primary px-ds-xl py-ds-md text-primary-foreground transition-colors disabled:cursor-wait disabled:opacity-70 t-button"
        >
          {sending ? "Sending…" : submitLabel}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5 motion-reduce:transition-none" />
        </button>

        <div
          id="msg"
          role="status"
          aria-live="polite"
          className={
            status.type === "success"
              ? "flex items-center gap-[12px] rounded-[14px] border border-[#86dba2] bg-[#e8f8ed] px-[18px] py-[16px] text-[#14532d] t-label"
              : status.type === "error"
                ? "text-destructive t-small"
                : "text-muted-foreground t-small"
          }
        >
          {status.type === "success" && (
            <span aria-hidden="true" className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#16803d] text-white">
              <Check className="h-[17px] w-[17px]" strokeWidth={2.5} />
            </span>
          )}
          <span>{status.message}</span>
        </div>
      </div>
    </form>
  )
}
