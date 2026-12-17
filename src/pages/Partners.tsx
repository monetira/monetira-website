import { Link } from 'react-router-dom'

// Partner With Us (approved Dec 13, 2026, Section 3). Replaces /bookkeeping-partners,
// which now redirects here. Redesign launched Dec 2026: split stage, pull statement, triptych.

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
  [
    'Project and Subcontract Engagements',
    'Hourly, fixed-fee and retainer arrangements are available, with scope, timelines and compensation agreed upon before work begins.',
  ],
  [
    'White-Label Support',
    "Work delivered under your firm's brand, with flexible arrangements for client communication, relationship management and project delivery.",
  ],
  [
    'Strategic Partnerships and Referrals',
    'Monetira welcomes mutually beneficial referral relationships and collaborative opportunities. Performance-based incentives may also be incorporated into paid project engagements.',
  ],
]

export default function Partners() {
  return (
    <>
      <section className="phead">
        <div className="wrap">
          <span className="eyebrow rv">Partner With Us</span>
          <h1 className="rv">Experienced Support for Firms That Find and Recover Value</h1>
          <p className="lede rv">
            Monetira works alongside established firms as an independent consultant and project resource, adding
            experienced capacity for recovery, revenue integrity, vendor and operational engagements.
          </p>
          <div className="ctas rv"><Link className="btn solid" to="/contact">Start a Conversation</Link></div>
        </div>
        <span className="ghost" aria-hidden="true">&amp;</span>
      </section>

      <section className="stage2" aria-label="Who we work with and how we support them">
        <div className="who">
          <h2 className="rv">Who We Work With</h2>
          <ol>{firms.map((f) => <li className="rv" key={f}>{f}</li>)}</ol>
        </div>
        <div className="how">
          <h2 className="rv">How Monetira Can Support Your Team</h2>
          <ul>{support.map((s) => <li className="rv" key={s}>{s}</li>)}</ul>
        </div>
      </section>

      <section className="pull">
        <div className="wrap">
          <p className="rv">Expand your team's capacity <em>without the overhead</em> of an additional full-time hire.</p>
        </div>
      </section>

      <section className="opts light" aria-labelledby="options-title">
        <div className="wrap">
          <h2 id="options-title" className="rv">Partnership Options</h2>
          <div className="tri">
            {options.map(([t, d], i) => (
              <article className="rv" key={t}><div className="n" aria-hidden="true">0{i + 1}</div><h3>{t}</h3><p>{d}</p></article>
            ))}
          </div>
          <p className="note rv">Engagements are primarily remote, and we work under your firm's confidentiality requirements.</p>
        </div>
      </section>

      <section className="close" aria-labelledby="cl-h">
        <div className="wrap">
          <h2 id="cl-h" className="rv">Have a project or partnership in mind?</h2>
          <p className="rv">Tell us about your firm and the support you need, and we'll reply to discuss fit.</p>
          <div className="ctas rv"><Link className="btn solid" to="/contact">Start a Conversation</Link></div>
        </div>
      </section>
    </>
  )
}
