import { useRef, useState, type FormEvent } from "react"
import { Link } from "react-router-dom"
import { ArrowUpRight, Check, MessageSquare } from "lucide-react"
import { templates } from "../../lib/template-store"
import { sendSubmission } from "../../lib/backend"

const recipient = "hello@experibyte.com"
const featureOptions = ["Smooth animations", "3D interactions", "Online store", "Booking system", "Blog / CMS", "Mobile-first design", "SEO setup", "Custom branding"]

export function TemplateFeedback() {
  const busy = useRef(false)
  const requestId = useRef<string | null>(null)
  const [status, setStatus] = useState<{ type: "idle" | "sending" | "success" | "error"; message: string }>({ type: "idle", message: "" })

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (busy.current || !form.reportValidity()) return
    const data = new FormData(form)
    if (String(data.get("_honey") || "").trim()) return
    if (!navigator.onLine) {
      setStatus({ type: "error", message: "You appear to be offline. Reconnect and try again; your answers are still here." })
      return
    }
    const payload = { ...Object.fromEntries(data), requested_features: data.getAll("requested_features").join(", ") || "Not specified", source_page: window.location.href }
    requestId.current ||= crypto.randomUUID()
    busy.current = true
    setStatus({ type: "sending", message: "Sending your feedback…" })
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 20000)
    try {
      await sendSubmission("feedback", payload, requestId.current, controller.signal)
      requestId.current = null
      form.reset()
      setStatus({ type: "success", message: "Thank you! Your feedback has been sent. Your ideas will help shape our next templates." })
    } catch {
      setStatus({ type: "error", message: "Your feedback could not be sent. Your answers are still here—please try again or email hello@experibyte.com." })
    } finally {
      window.clearTimeout(timeout)
      busy.current = false
    }
  }

  return <section id="template-feedback" className="store-feedback store-container" aria-labelledby="feedback-title">
    <div className="feedback-intro">
      <MessageSquare size={24} aria-hidden="true" />
      <h2 id="feedback-title">What would you<br />like to see next?</h2>
      <p>Tell us what caught your eye, what could be better, and what your ideal website would include.</p>
      <p>Your feedback helps us choose the designs, features and experiences to build next.</p>
      <a href={`mailto:${recipient}`}>Prefer email? Write to us <ArrowUpRight size={16} aria-hidden="true" /></a>
    </div>

    <form className="feedback-form" onSubmit={submit} method="POST">
      <input type="hidden" name="_subject" value="Template feedback and suggestions — Experibyte" />
      <input type="hidden" name="_template" value="table" />
      <input name="_honey" type="text" className="feedback-honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <p className="feedback-hint">Fields marked * are required. Project details are optional.</p>
      <fieldset disabled={status.type === "sending"} className="feedback-fields">
        <legend className="sr-only">Your template feedback</legend>
        <div className="feedback-row">
          <div className="feedback-field"><label htmlFor="feedback-name">Your name *</label><input id="feedback-name" name="name" autoComplete="name" required maxLength={100} /></div>
          <div className="feedback-field"><label htmlFor="feedback-email">Email address *</label><input id="feedback-email" name="email" type="email" autoComplete="email" required maxLength={254} /></div>
        </div>
        <div className="feedback-row">
          <div className="feedback-field"><label htmlFor="feedback-template">Which template caught your eye?</label><select id="feedback-template" name="favourite_template" defaultValue=""><option value="">Choose a template</option>{templates.map(template => <option key={template.id} value={template.name}>{template.name}</option>)}<option>No favourite yet</option><option>Something different</option></select></div>
          <div className="feedback-field"><label htmlFor="feedback-rating">How do you rate the collection? *</label><select id="feedback-rating" name="collection_rating" defaultValue="" required><option value="">Choose a rating</option><option value="5 - Love it">5 — Love it</option><option value="4 - Really good">4 — Really good</option><option value="3 - Good starting point">3 — Good starting point</option><option value="2 - Needs improvement">2 — Needs improvement</option><option value="1 - Not for me">1 — Not for me</option></select></div>
        </div>
        <div className="feedback-field"><label htmlFor="feedback-liked">What do you like about the templates? *</label><textarea id="feedback-liked" name="what_you_like" required maxLength={3000} rows={3} placeholder="The layout, colours, animations, a particular section…" /></div>
        <div className="feedback-field"><label htmlFor="feedback-improve">What could we improve or do differently?</label><textarea id="feedback-improve" name="suggestions" maxLength={3000} rows={3} placeholder="Share anything missing, confusing or worth changing." /></div>

        <details className="feedback-project">
          <summary>Tell us about the website you want <span>Optional project details</span></summary>
          <div className="feedback-project-fields">
            <div className="feedback-row">
              <div className="feedback-field"><label htmlFor="feedback-business">Business / organisation</label><input id="feedback-business" name="business" autoComplete="organization" maxLength={120} /></div>
              <div className="feedback-field"><label htmlFor="feedback-phone">Phone / WhatsApp</label><input id="feedback-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} /></div>
            </div>
            <div className="feedback-row">
              <div className="feedback-field"><label htmlFor="feedback-type">Website type</label><select id="feedback-type" name="website_type" defaultValue=""><option value="">Choose a type</option>{["Business / agency", "Portfolio", "Online store", "Product launch", "Hospitality / booking", "Web application", "Something else", "Not sure yet"].map(option => <option key={option}>{option}</option>)}</select></div>
              <div className="feedback-field"><label htmlFor="feedback-stack">Preferred framework</label><select id="feedback-stack" name="preferred_framework" defaultValue=""><option value="">No preference</option><option>React</option><option>Next.js</option><option>Help me choose</option></select></div>
            </div>
            <fieldset className="feedback-features"><legend>Features you would like</legend><div>{featureOptions.map(feature => <label key={feature}><input type="checkbox" name="requested_features" value={feature} /><span>{feature}</span></label>)}</div></fieldset>
            <div className="feedback-row">
              <div className="feedback-field"><label htmlFor="feedback-budget">Budget for your website</label><select id="feedback-budget" name="project_budget" defaultValue=""><option value="">Choose a range (INR)</option>{["Under ₹5,000", "₹5,000–₹15,000", "₹15,000–₹50,000", "₹50,000+", "Not sure yet"].map(option => <option key={option}>{option}</option>)}</select></div>
              <div className="feedback-field"><label htmlFor="feedback-timing">When would you like to launch?</label><select id="feedback-timing" name="launch_timeline" defaultValue=""><option value="">Choose a timeline</option>{["As soon as possible", "Within a month", "1–3 months", "Just exploring"].map(option => <option key={option}>{option}</option>)}</select></div>
            </div>
            <div className="feedback-field"><label htmlFor="feedback-needs">What should your website do?</label><textarea id="feedback-needs" name="website_requirements" maxLength={4000} rows={4} placeholder="Your audience, goals, pages, style, references or anything else you need." /></div>
          </div>
        </details>

        <label className="feedback-check"><input type="checkbox" name="follow_up_permission" value="Yes, contact me about my feedback or project" /><span>You may contact me about my feedback or project.</span></label>
        <p className="feedback-privacy">We use these details to review your feedback and respond if you request it. Read our <Link to="/privacy-policy">privacy policy</Link>.</p>
        <button type="submit" className="feedback-submit">{status.type === "sending" ? "Sending feedback…" : "Send feedback"}<ArrowUpRight size={17} aria-hidden="true" /></button>
      </fieldset>
      <div className={`feedback-status feedback-status-${status.type}`} role="status" aria-live="polite" aria-atomic="true">{status.type === "success" && <Check size={19} aria-hidden="true" />}{status.message}</div>
    </form>
  </section>
}
