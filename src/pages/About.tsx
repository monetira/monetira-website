import { Link } from 'react-router-dom'

// About Us page: approved copy (Nov 26, 2026), revised for the Dec 13, 2026 repositioning.
// Business voice ("we", "our").
// No personal name, photo, or employer names at this time.
const foundation = [
  "Bachelor's degree in Organizational Leadership, Texas A&M University",
  'Business operations and healthcare management',
  'National client engagement and customer success',
  'Sales and business development',
  'Vendor management, negotiation and cost efficiency',
  'Strategic planning and operational improvement',
]

// Approved Nov 29, 2026 (third-person revision). Examples from the founder's career before Monetira,
// not Monetira client engagements. No employer names or financial results.
const experience = [
  [
    'Turning a Customer Complaint Into Revenue',
    "While managing national client accounts, Monetira's founder identified a recurring problem involving damage to high-end chandeliers during routine cleaning. After researching specialty vendors, the founder negotiated a partnership and introduced a new service that addressed the client's needs while creating an additional revenue stream.",
  ],
  [
    'Recognizing an Untapped Business Opportunity',
    "While managing a healthcare practice, Monetira's founder recognized an unmet need for medical equipment patients could use at home. Through supplier research and business development, the founder established an independent medical equipment business that expanded from an initial product offering into multiple product categories.",
  ],
  [
    'Managing Change Without Losing Customers',
    "When a healthcare operation with more than 100 employees faced a required relocation, Monetira's founder helped manage the transition by addressing employee concerns, coordinating operational changes and maintaining communication to protect staff retention, patient relationships and referral continuity.",
  ],
  // Added Dec 13, 2026. No exact financial figures at this time.
  [
    'Rebuilding a Practice Around a Changing Reimbursement Landscape',
    "When reimbursement changes threatened the sustainability of a single-provider practice, Monetira's founder helped lead its transformation into a multidisciplinary medical practice with a physician medical director and specialized care programs, achieving substantial revenue growth and expanding its patient base.",
  ],
]

export default function About() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <span className="eyebrow">About Us</span>
          <h1>About Monetira</h1>
          <p className="about-sub">Real Business Experience. Practical Solutions.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap about-grid">
          <div className="about-copy">
            <p>
              Monetira was founded to provide established organizations and professional service firms with
              experienced, independent support in financial recovery, vendor optimization, revenue integrity and
              operational performance.
            </p>
            <p>
              Our foundation is built on years of professional experience in business operations, healthcare
              management, national client engagement, vendor management and organizational leadership.
            </p>
            <p>
              We understand how money is lost in day-to-day operations, through overlooked vendor charges, billing gaps
              and processes no one has had time to review.
            </p>
          </div>
          <aside className="foundation" aria-labelledby="foundation-title">
            <h2 id="foundation-title">Professional Foundation</h2>
            <p className="foundation-note">More than two decades of professional business experience.</p>
            <ul>
              {foundation.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="section experience" aria-labelledby="experience-title">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Professional Experience</span>
            <h2 id="experience-title">Experience That Makes a Difference</h2>
            <p className="lede">
              Monetira brings decades of hands-on business experience in identifying opportunities, improving operations
              and solving complex business challenges. The following examples highlight experience gained prior to
              founding Monetira.
            </p>
          </div>
          <div className="exp-grid exp-grid-2">
            {experience.map(([title, story]) => (
              <article className="exp-card" key={title}>
                <span className="exp-label">Professional Experience</span>
                <h3>{title}</h3>
                <p>{story}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="wrap about-pair">
          <div>
            <h2>An Independent Perspective</h2>
            <p>
              Organizations and their advisors are often too close to daily operations to see where money is slipping
              away. Monetira provides an independent perspective, helping identify overlooked opportunities and document
              what deserves attention first. Our approach is straightforward, collaborative and focused on practical
              results.
            </p>
          </div>
          <div>
            <h2>Working Alongside Established Firms</h2>
            <p>
              Monetira works with recovery, consulting, procurement and advisory firms on a project, subcontract or
              white-label basis, adding experienced capacity when it is needed.
            </p>
            <p><Link to="/partners">Explore a Partnership</Link></p>
          </div>
        </div>
      </section>

      <section className="final">
        <div className="wrap">
          <h2>Looking for experienced project support?</h2>
          <p>Tell us about your firm or project, and we'll reply to discuss fit.</p>
          <div className="cta-row">
            <Link className="btn btn-white" to="/partners">Explore a Partnership</Link>
            <Link className="btn btn-outline" to="/contact">Contact Monetira</Link>
          </div>
          <p className="brand-line">Every Dollar Counts.</p>
        </div>
      </section>
    </>
  )
}
