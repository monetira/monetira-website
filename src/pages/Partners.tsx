import { Link } from 'react-router-dom'

// Partner With Us (approved Dec 13, 2026, Section 3). Replaces /bookkeeping-partners,
// which now redirects here. The old page file (BookkeepingPartners.tsx) is kept, unrouted.

const firms = [
  'Recovery audit firms',
  'Revenue cycle and healthcare consulting firms',
  'Procurement and spend management firms',
  'Accounting and advisory firms',
  'Operations and management consulting firms',
]

const support = [
  'Vendor statement review and credit follow-up',
  'Discrepancy research and documentation',
  'Vendor and client communication during recovery efforts',
  'Operational and workflow assessments',
  'Healthcare operations insight for client engagements',
  'Project coordination and progress reporting',
]

const options = [
  ['Project and Subcontract Engagements', 'Scope, timeline and compensation are agreed before work begins.'],
  [
    'White-Label Support',
    "Work delivered under your firm's brand, with flexible arrangements for client communication, relationship management and project delivery.",
  ],
  [
    'Referral and Revenue-Sharing Arrangements',
    "When a client need fits a partner's expertise, we are open to referral and revenue-sharing arrangements in either direction.",
  ],
]

export default function Partners() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <span className="eyebrow">Partner With Us</span>
          <h1>Experienced Support for Firms That Find and Recover Value</h1>
          <p className="lede">
            Monetira works alongside established firms as an independent consultant and project resource, adding
            experienced capacity for recovery, revenue integrity, vendor and operational engagements.
          </p>
          <div className="cta-row">
            <Link className="btn btn-primary" to="/contact">Start a Conversation</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap partner-lists">
          <div className="foundation">
            <h2>Who We Work With</h2>
            <ul>
              {firms.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </div>
          <div className="foundation">
            <h2>How Monetira Can Support Your Team</h2>
            <ul>
              {support.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        </div>
        <div className="wrap">
          <p className="capacity-line">Expand your team's capacity without the overhead of an additional full-time hire.</p>
        </div>
      </section>

      <section className="section section-ivory" aria-labelledby="options-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="options-title">Partnership Options</h2>
          </div>
          <div className="svc-grid">
            {options.map(([t, d]) => (
              <div className="svc" key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
          <p className="work-note">
            Engagements are primarily remote, and we work under your firm's confidentiality requirements.
          </p>
        </div>
      </section>

      <section className="final">
        <div className="wrap">
          <h2>Have a project or partnership in mind?</h2>
          <p>Tell us about your firm and the support you need, and we'll reply to discuss fit.</p>
          <div className="cta-row">
            <Link className="btn btn-white" to="/contact">Start a Conversation</Link>
          </div>
        </div>
      </section>
    </>
  )
}
