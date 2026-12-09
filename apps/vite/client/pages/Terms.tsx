import { LegalPage } from "../components/LegalPage"
import { usePageMeta } from "../lib/meta"

export default function Terms() {
  usePageMeta("Terms & Conditions | Experibyte", "General terms for Experibyte website and application projects.")
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="Last updated 20 October 2026"
      intro="These general terms describe how Experibyte website and application projects are scoped. The written proposal and agreement for a specific project set its binding details."
    >
      <div data-oid="fafc873960">
        <h2 className="text-foreground t-h3" data-oid="389f5220d5">Project scope and pricing</h2>
        <p className="mt-ds-sm text-muted-foreground t-body" data-oid="d217964a12">Features, deliverables, milestones, timeline, support and fees are confirmed in a written proposal before work begins. Prices are in Indian Rupees unless otherwise stated. Hosting, domains, paid software, third-party services, gateway charges and applicable taxes are excluded unless the proposal includes them.</p>
      </div>
      <div data-oid="e5b7179258">
        <h2 className="text-foreground t-h3" data-oid="b794d9c8ef">Changes and approvals</h2>
        <p className="mt-ds-sm text-muted-foreground t-body" data-oid="2344a98997">The proposal states the included review or revision rounds. New features or substantial scope changes may affect fees and timeline and will be agreed before that work begins.</p>
      </div>
      <div data-oid="f2aee41062">
        <h2 className="text-foreground t-h3" data-oid="d386129979">Ownership and third-party materials</h2>
        <p className="mt-ds-sm text-muted-foreground t-body" data-oid="c992aa95ae">After full payment, ownership of original custom deliverables transfers as stated in the project agreement. Third-party fonts, images, plugins, frameworks, software and other licensed materials remain subject to their respective licences.</p>
      </div>
      <div data-oid="54be88f302">
        <h2 className="text-foreground t-h3" data-oid="acc87b4220">Support and outcomes</h2>
        <p className="mt-ds-sm text-muted-foreground t-body" data-oid="06ef5cc83f">Post-launch support is limited to the duration and deliverables stated in the proposal. Search rankings, traffic, leads and sales depend on external factors and are not guaranteed.</p>
      </div>
      <div data-oid="cb0eb9a122">
        <h2 className="text-foreground t-h3" data-oid="e33f8b5dc0">Contact</h2>
        <p className="mt-ds-sm text-muted-foreground t-body" data-oid="c397a0b780">For questions about these terms, contact <a href="mailto:hello@experibyte.com" className="text-primary underline underline-offset-4" data-oid="21f4781be5">hello@experibyte.com</a>.</p>
      </div>
    </LegalPage>
  )
}
