import { site } from '../data/site'

export default function BookkeepingPartners() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Client Support for Bookkeeping and Accounting Firms</h1>
          <p className="lede">
            When a small-business client needs help beyond your team’s capacity, Monetira can step in for a defined project.
            We bring experience in healthcare operations, business-to-business account management, and vendor negotiation.
          </p>
          <a className="btn btn-primary partner-email-top" href={`mailto:${site.contactEmail}?subject=Bookkeeping%20partner%20inquiry`}>
            Email Monetira
          </a>
        </div>
      </section>

      <section className="section" aria-label="Services for bookkeeping and accounting firms">
        <div className="wrap svc-grid partner-services">
          <div className="svc">
            <h2>Business Snapshot Reviews</h2>
            <p>
              When a client is unsure where to start, we review how their business handles billing, customer follow-up,
              vendor costs, and everyday operations. They get a short report with prioritized findings and practical next steps.
            </p>
          </div>
          <div className="svc">
            <h2>Project and Overflow Support</h2>
            <p>
              When your team already knows what needs doing, we can help with overdue business invoice follow-up,
              tracking down billing discrepancies, or reviewing upcoming vendor renewals. We agree on the scope,
              hours, and rate before work begins.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-ivory" aria-labelledby="partnership-title">
        <div className="wrap">
          <div className="partner-options">
            <h2 id="partnership-title">Flexible Partnership Options</h2>
            <p>
              Whether you prefer to refer clients directly to Monetira or offer our services under your own firm's brand,
              we provide flexible partnership arrangements, including white-label business reviews and behind-the-scenes
              project support.
            </p>
            <p>We complement your existing services while helping you maintain and strengthen your client relationships.</p>
          </div>
        </div>
      </section>

      <section className="final">
        <div className="wrap">
          <h2>Have a client or project in mind?</h2>
          <p>Tell us what your client needs help with, and we’ll see if it’s a fit.</p>
          <a className="btn btn-white" href={`mailto:${site.contactEmail}?subject=Bookkeeping%20partner%20inquiry`}>
            Email Monetira
          </a>
        </div>
      </section>
    </>
  )
}
