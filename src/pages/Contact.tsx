import TallyEmbed from '../components/TallyEmbed'
import { site } from '../data/site'
import { Link } from 'react-router-dom'

export default function Contact() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <span className="eyebrow">Contact</span>
          <h1>Start a Conversation</h1>
          <p className="lede">
            Tell us about your firm, your project or the support you need. We'll reply by email to discuss fit, scope and
            availability.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap contact-grid">
          {site.inquiryTallyUrl ? (
            <TallyEmbed urlOrId={site.inquiryTallyUrl} title="Monetira inquiry form" loadingLabel="Loading the inquiry form..." />
          ) : (
            <div className="side-box form-pending">
              <h3>Email Monetira</h3>
              <p>
                Send a short note about your firm and the support you need to{' '}
                <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
              </p>
            </div>
          )}
          <aside className="side-box">
            <h3>What happens next</h3>
            <ol>
              <li>We review your inquiry.</li>
              <li>We reply by email to discuss fit, scope and availability.</li>
              <li>If there's a fit, we agree on scope, timeline and terms before work begins.</li>
            </ol>
            <p style={{ fontSize: '.95rem', marginTop: 12 }}>
              We are open to appropriate confidentiality agreements before sensitive project information is exchanged.
            </p>
            <h3 style={{ marginTop: 24 }}>Prefer email?</h3>
            <p><a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a></p>
            <p style={{ fontSize: '.95rem', marginTop: 16 }}>
              Your information is used to respond to your inquiry and provide requested services. Please do not submit
              passwords, account numbers, confidential client or financial information, patient information or protected
              health information (PHI) through our website forms. See our{' '}
              <Link to="/privacy">Privacy Policy</Link>.
            </p>
          </aside>
        </div>
      </section>
    </>
  )
}
