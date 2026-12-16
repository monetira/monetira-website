import TallyEmbed from '../components/TallyEmbed'
import { site } from '../data/site'
import { Link } from 'react-router-dom'

// Contact. Redesign launched Dec 2026: the existing Tally inquiry form on an ivory panel, next steps as a gold timeline.
export default function Contact() {
  return (
    <>
      <section className="phead">
        <div className="wrap">
          <span className="eyebrow rv">Contact</span>
          <h1 className="rv">Start a Conversation</h1>
          <p className="lede rv">
            Tell us about your firm, your project or the support you need. We'll reply by email to discuss fit, scope and
            availability.
          </p>
        </div>
      </section>

      <section style={{ background: 'var(--obs)' }}>
        <div className="wrap cgrid">
          {site.inquiryTallyUrl ? (
            <div className="paper rv">
              <TallyEmbed urlOrId={site.inquiryTallyUrl} title="Monetira inquiry form" loadingLabel="Loading the inquiry form..." />
            </div>
          ) : (
            <div className="paper rv">
              <h3>Email Monetira</h3>
              <p>
                Send a short note about your firm and the support you need to{' '}
                <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
              </p>
            </div>
          )}
          <aside className="next3 rv">
            <h2>What happens next</h2>
            <ol>
              <li>We review your inquiry.</li>
              <li>We reply by email to discuss fit, scope and availability.</li>
              <li>If there's a fit, we agree on scope, timeline and terms before work begins.</li>
            </ol>
            <p className="small">We are open to appropriate confidentiality agreements before sensitive project information is exchanged.</p>
            <h3>Prefer email?</h3>
            <p className="mail"><a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a></p>
            <p className="small">
              Your information is used to respond to your inquiry and provide requested services. Please do not submit
              passwords, account numbers, confidential client or financial information, patient information or protected
              health information (PHI) through our website forms. See our <Link to="/privacy">Privacy Policy</Link>.
            </p>
          </aside>
        </div>
      </section>
    </>
  )
}
