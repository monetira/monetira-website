import HeroPhoto from '../components/HeroPhoto'
import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { focusAreas } from '../data/focus'

// Homepage, repositioned Dec 13, 2026 (Sections 1 and 2 approved).
// The demonstration video (components/VideoDemo.tsx) is temporarily off the page,
// not deleted, until we decide whether it can be repurposed.
// The previous small-business homepage is preserved on the branch
// archive/small-business-site-2026-12.

// Approved Nov 26, 2026. Kept for the repositioned site (Dec 13, 2026).
// The website testimonial (C.M.) was removed from the page; it remains on the archive branch.
const testimonials = [
  {
    quote:
      'Monetira helped us take a fresh look at our business, identify areas that deserved more attention, and establish practical priorities. The recommendations were straightforward, thoughtful and relevant to our needs.',
    initials: 'C.P.',
    business: 'Carriage House Door Services',
    service: 'Business Review',
  },
]
const showTestimonials = site.testimonialsApproved || import.meta.env.VITE_PREVIEW_FILE === '1'

const engagement = [
  ['Project-Based Support', 'A defined scope, timeline and deliverable for a specific engagement.'],
  ['Subcontracting', "Working under your firm's direction and brand, alongside your team, on your clients' engagements."],
  ['Overflow Capacity', "Experienced support when the workload exceeds your team's capacity."],
]

export default function Home() {
  return (
    <>
      <HeroPhoto />

      <section className="section" id="focus">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Areas of Focus</span>
            <h2>Where Monetira adds value.</h2>
          </div>
          <div className="cards cards-3">
            {focusAreas.map((a, i) => (
              <div className="card" key={a.id}>
                <div className="k">0{i + 1}</div>
                <h3>{a.title}</h3>
                <p>{a.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-ivory" id="how">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">How We Work With Firms</span>
            <h2>Flexible support that fits your engagement.</h2>
          </div>
          <div className="steps steps-3">
            {engagement.map(([t, d], i) => (
              <div className="step" key={t}>
                <div className="n">{i + 1}</div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
          <p className="work-note">
            Engagements are primarily remote. Limited on-site participation may be considered based on project
            requirements.
          </p>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap two-col">
          <div>
            <span className="eyebrow">About Monetira</span>
            <h2>Built on real operating experience.</h2>
            <p>
              Monetira's founder brings more than two decades of experience in healthcare business operations, national
              client engagement and vendor management, including growing a healthcare practice, negotiating vendor
              agreements and managing national commercial accounts.
            </p>
            <p><Link to="/about">More about Monetira</Link></p>
          </div>
          <ul className="points">
            <li><b>01</b>Independent. Our approach prioritizes client objectives and measurable business value.</li>
            <li><b>02</b>Documented. Findings come with clear support and a realistic next step.</li>
            <li><b>03</b>Discreet. We work under your firm's confidentiality requirements.</li>
            <li><b>04</b>Adaptable. We work within your firm's tools, processes and timelines.</li>
          </ul>
        </div>
      </section>

      {showTestimonials && (
        <section className="section section-ivory" aria-labelledby="testimonials-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="testimonials-title">Client Feedback</h2>
            </div>
            <div className="quotes quotes-single">
              {testimonials.map((t) => (
                <figure className="quote" key={t.initials}>
                  <blockquote>{t.quote}</blockquote>
                  <figcaption>
                    <b>{t.initials}</b>
                    <span>{t.business}</span>
                    <span className="quote-svc">{t.service}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="final">
        <div className="wrap">
          <h2>Have an engagement that needs experienced support?</h2>
          <p>Tell us about the project, and we'll reply to discuss fit, scope and availability.</p>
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
