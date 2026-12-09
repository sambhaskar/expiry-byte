import { LegalPage } from "../components/LegalPage"
import { usePageMeta } from "../lib/meta"

export default function Privacy() {
  usePageMeta("Privacy Policy | Experibyte", "Learn how Experibyte handles information submitted through its website enquiry form.")
  return (
    <LegalPage
      title="Privacy Policy"
      updated="Last updated 3 December 2026"
      intro="This policy explains how Experibyte handles information you submit through the website enquiry form and how we measure visits to this website."
    >
      <div data-oid="e5f55fba28">
        <h2 className="text-foreground t-h3" data-oid="b9cd756ba1">Information you provide</h2>
        <p className="mt-ds-sm text-muted-foreground t-body" data-oid="097880ad6c">Our forms may ask for your name, email address, phone number, business, service of interest, budget, timeline, project requirements and template feedback. Checkout also records your selected templates, order amount and payment status. We do not store your payment card details.</p>
      </div>
      <div data-oid="d29877ecab">
        <h2 className="text-foreground t-h3" data-oid="c6c0a3343b">How it is used</h2>
        <p className="mt-ds-sm text-muted-foreground t-body" data-oid="b25fd4df24">We use these details to respond to your enquiry, discuss your project and communicate about services you requested. Website enquiries and template feedback are stored securely in our database for review by authorised Experibyte administrators.</p>
      </div>
      <div data-oid="65b003b60b">
        <h2 className="text-foreground t-h3" data-oid="b1e7202bfc">Sharing and retention</h2>
        <p className="mt-ds-sm text-muted-foreground t-body" data-oid="a24a6947d2">We do not sell enquiry information. It is available to Experibyte and the service providers needed to deliver and protect the enquiry form and email. Messages and order records may be retained in our database and business email for follow-up, fulfilment and record keeping.</p>
      </div>
      <div data-oid="5e17b53300">
        <h2 className="text-foreground t-h3" data-oid="00a3f3358e">Your choices</h2>
        <p className="mt-ds-sm text-muted-foreground t-body" data-oid="06d5b37e61">You can contact us to ask about, correct or request deletion of information you submitted, subject to records we must retain. You may also contact us at <a href="mailto:hello@experibyte.com" className="text-primary underline underline-offset-4" data-oid="092396d830">hello@experibyte.com</a> with privacy questions.</p>
      </div>
    </LegalPage>
  )
}
