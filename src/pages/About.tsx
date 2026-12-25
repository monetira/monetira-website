import { useEffect } from 'react'
import { Link } from 'react-router-dom'

// About Us page: approved copy (Nov 26, 2026), revised for the Dec 13, 2026 repositioning.
// Business voice ("we", "our"). Redesign launched Dec 2026: experience stories as a gold timeline.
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
  // gold line grows down the experience timeline as you scroll
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const chap = document.querySelector('.chap') as HTMLElement
    const prog = document.querySelector('.chap .prog') as HTMLElement
    if (!chap || !prog) return
    const grow = () => {
      const r = chap.getBoundingClientRect()
      const p = reduce ? 1 : Math.max(0, Math.min(1, (window.innerHeight * 0.6 - r.top) / r.height))
      prog.style.height = p * (r.height - 20) + 'px'
    }
    const onScroll = () => requestAnimationFrame(grow)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    grow()
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [])

  return (
    <>
      <section className="phead ahead">
        <div className="wrap">
          <span className="eyebrow rv">About Us</span>
          <h1 className="rv">About Monetira</h1>
          <p className="about-sub rv">Real Business Experience. Practical Solutions.</p>
        </div>
        <span className="ghost" aria-hidden="true">M</span>
      </section>

      <section className="intro2">
        <div className="wrap g">
          <div>
            <p className="lead rv">
              Monetira was founded to provide established organizations and professional service firms with
              experienced, independent support in financial recovery, vendor optimization, revenue integrity and
              operational performance.
            </p>
            <p className="rv">
              Our foundation is built on years of professional experience in business operations, healthcare
              management, national client engagement, vendor management and organizational leadership.
            </p>
            <p className="rv">
              We understand how money is lost in day-to-day operations, through overlooked vendor charges, billing gaps
              and processes no one has had time to review.
            </p>
          </div>
          <aside className="fnd rv" aria-labelledby="foundation-title">
            <h2 id="foundation-title">Professional Foundation</h2>
            <p className="fn">More than two decades of professional business experience.</p>
            <ul>{foundation.map((f) => <li key={f}>{f}</li>)}</ul>
          </aside>
        </div>
      </section>

      <section className="exp" aria-labelledby="experience-title">
        <div className="wrap">
          <div className="head">
            <span className="eyebrow rv">Professional Experience</span>
            <h2 id="experience-title" className="rv">Experience That Makes a Difference</h2>
            <p className="lede rv">
              Monetira brings decades of hands-on business experience in identifying opportunities, improving operations
              and solving complex business challenges. The following examples highlight experience gained prior to
              founding Monetira.
            </p>
          </div>
          <div className="chap">
            <span className="prog" aria-hidden="true"></span>
            {experience.map(([title, story], i) => (
              <article className="rv" data-n={`0${i + 1}`} key={title}>
                <span className="lbl">Professional Experience</span>
                <h3>{title}</h3>
                <p>{story}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pair light">
        <div className="wrap g">
          <div className="rv">
            <h2>An Independent Perspective</h2>
            <p>
              Organizations and their advisors are often too close to daily operations to see where money is slipping
              away. Monetira provides an independent perspective, helping identify overlooked opportunities and document
              what deserves attention first. Our approach is straightforward, collaborative and focused on practical
              results.
            </p>
          </div>
          <div className="rv">
            <h2>Working Alongside Established Firms</h2>
            <p>
              Monetira works with recovery, consulting, procurement and advisory firms on a project, subcontract or
              white-label basis, adding experienced capacity when it is needed.
            </p>
            <p><Link className="tlink" to="/partners">Explore a Partnership</Link></p>
          </div>
        </div>
      </section>

      <section className="close" aria-labelledby="cl-h">
        <div className="wrap">
          <h2 id="cl-h" className="rv">Looking for experienced project support?</h2>
          <p className="rv">Tell us about your firm or project, and we'll reply to discuss fit.</p>
          <div className="ctas rv">
            <Link className="btn solid" to="/partners">Explore a Partnership</Link>
            <Link className="btn line" to="/contact">Contact Monetira</Link>
          </div>
          <p className="brandline rv">Every Dollar Counts.</p>
        </div>
      </section>
    </>
  )
}
