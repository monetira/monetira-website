import { site } from '../data/site'

// Website Privacy (approved copy, Dec 25, 2026).
export default function Privacy() {
  const email = site.contactEmail
  return (
    <>
      <section className="phead">
        <div className="wrap">
          <h1 className="rv">Website Privacy</h1>
          <p className="lede rv">Last updated: {site.privacyLastUpdated}</p>
        </div>
      </section>

      <section className="priv">
        <div className="wrap"><div className="col">
          <p>
            We use the contact and business details you provide to respond to your inquiry. We do not sell your contact
            information or use it for advertising. Tally processes form submissions, and our website service providers may
            collect technical information under their own privacy policies.
          </p>
          <p>
            Please keep website inquiries general and leave out confidential records, account details, and patient
            information. If we work together, we’ll agree separately on how to exchange and handle project materials.
          </p>
          <p>
            For privacy questions or requests about your information, email <a href={`mailto:${email}`}>{email}</a>.
          </p>
        </div></div>
      </section>
    </>
  )
}
