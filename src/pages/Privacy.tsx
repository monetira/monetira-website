import { site } from '../data/site'

// Simplified Privacy Policy (approved Nov 26, 2026; revised Dec 13, 2026).
export default function Privacy() {
  const email = site.contactEmail
  return (
    <>
      <section className="phead">
        <div className="wrap">
          <h1 className="rv">Privacy Policy</h1>
          <p className="lede rv">Last updated: {site.privacyLastUpdated}</p>
        </div>
      </section>

      <section className="priv">
        <div className="wrap"><div className="col">
          <p>
            Monetira.com is operated by Sevenfold, LLC d/b/a Monetira ("Monetira," "we," "us" or "our").
          </p>
          <p>
            Monetira collects contact and business information that you voluntarily provide to respond to inquiries,
            perform consulting and project work and deliver requested services.
          </p>
          <p>
            We use third-party services, including Tally, Gmail and AI-assisted tools such as ChatGPT and Claude, to
            support our work. Findings and recommendations are reviewed by a person before delivery.
          </p>
          <p>
            When working on behalf of a partner firm, applicable data handling, confidentiality and AI-use requirements
            are agreed upon before the engagement begins.
          </p>
          <p>
            We do not sell your information or use it for advertising. Our website does not use advertising or analytics
            trackers. Third-party services may use cookies or collect technical information, including IP addresses,
            under their own privacy policies.
          </p>
          <p>
            Please do not submit passwords, account numbers, confidential client or financial information, patient
            information or protected health information (PHI) through our website forms.
          </p>
          <p>Information is retained as reasonably necessary to provide our services and maintain business records.</p>
          <p>
            For privacy questions or requests to access, correct or delete your information, contact{' '}
            <a href={`mailto:${email}`}>{email}</a>.
          </p>
        </div></div>
      </section>
    </>
  )
}
