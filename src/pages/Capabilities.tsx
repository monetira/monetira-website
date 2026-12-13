import { Link } from 'react-router-dom'
import { focusAreas } from '../data/focus'

// Capabilities (approved Dec 13, 2026, Section 4). Replaces /services, which now
// redirects here. The old page file (Services.tsx) is kept, unrouted.

const details: Record<string, string[]> = {
  'ap-recovery': [
    'Vendor statement reconciliation support',
    'Duplicate payment and unapplied credit research',
    'Credit and refund follow-up with vendors',
    'Documentation of findings for client review',
  ],
  'billing-discrepancies': [
    'Invoice-to-contract comparisons',
    'Pricing and rate variance research',
    'Rebate and allowance tracking',
    'Discrepancy logs and summary reporting',
  ],
  'revenue-integrity': [
    'Billing and collection workflow reviews',
    'Identification of potential gaps between service delivery, billing and collection',
    'Review of reported denial and underpayment trends',
    'Process recommendations to reduce future revenue loss',
  ],
  'vendor-optimization': [
    'Vendor inventory and spend reviews',
    'Renewal and contract term tracking',
    'Competitive quote comparisons',
    'Negotiation support',
  ],
  'healthcare-operations': [
    'Physician practice and home health agency operations',
    'Intake, scheduling and staffing workflows',
    'Referral relationship management',
    'Billing workflow coordination',
  ],
  'operational-performance': [
    'Process mapping and bottleneck identification',
    'Recurring cost reviews',
    'Accountability and handoff gaps',
    'Prioritized improvement recommendations',
  ],
}

const projectSupport = {
  title: 'Project Support and Coordination',
  items: [
    'Project coordination and progress reporting',
    'Client and vendor communication',
    'Documentation and status tracking',
    'Overflow support during peak workloads',
    'Strategic account development and client engagement',
  ],
}

export default function Capabilities() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <span className="eyebrow">Capabilities</span>
          <h1>Practical Expertise Across Finance, Vendors and Operations</h1>
          <p className="lede">
            Monetira supports established organizations and professional service firms with experienced, hands-on work in
            the areas below. Each engagement is scoped to the needs of the client or partner firm.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="svc-grid cap-grid">
            {focusAreas.map((a, i) => (
              <div className="svc" key={a.id}>
                <span className="cap-num">0{i + 1}</span>
                <h3>{a.title}</h3>
                <p>{a.summary}</p>
                <ul>{details[a.id].map((d) => <li key={d}>{d}</li>)}</ul>
              </div>
            ))}
            <div className="svc">
              <span className="cap-num">07</span>
              <h3>{projectSupport.title}</h3>
              <ul>{projectSupport.items.map((d) => <li key={d}>{d}</li>)}</ul>
            </div>
          </div>
          <p className="note-box">
            Engagements are scoped to our professional capabilities, with opportunities to collaborate with qualified
            specialists when additional technical expertise is required.
          </p>
          <div className="partner-callout cap-callout">
            <div>
              <h2>Working with a firm?</h2>
              <p>Monetira provides project, subcontract and white-label support.</p>
            </div>
            <Link className="btn btn-primary" to="/partners">Explore a Partnership</Link>
          </div>
        </div>
      </section>

      <section className="final">
        <div className="wrap">
          <h2>Need experienced support on a project?</h2>
          <p>Tell us what you're working on, and we'll reply to discuss fit, scope and availability.</p>
          <div className="cta-row">
            <Link className="btn btn-white" to="/partners">Explore a Partnership</Link>
            <Link className="btn btn-outline" to="/contact">Contact Monetira</Link>
          </div>
        </div>
      </section>
    </>
  )
}
