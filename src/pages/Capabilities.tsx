import { useEffect, type MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { asset } from '../data/site'
import { focusAreas, focusDetails, focusImages, imageDisclosure } from '../data/focus'

// Capabilities (approved Dec 13, 2026, Section 4). Redesign launched Dec 2026: editorial rows with
// photographs, a sticky index, and Project Support and Coordination leading into Partner With Us.

const projectSupport = {
  title: 'Project Support and Coordination',
  items: [
    'Project coordination and progress reporting',
    'Client and vendor communication',
    'Documentation and status tracking',
    'Overflow support during peak workloads',
    'Strategic account development and client engagement',
  ],
}

export default function Capabilities() {
  // the index follows the section in view
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const idx = [...document.querySelectorAll<HTMLAnchorElement>('.capidx a')]
    const rows = idx.map((a) => document.getElementById(a.hash.slice(1)))
    const list = document.querySelector('.capidx ol') as HTMLElement
    let last = -1
    const spy = () => {
      let cur = 0
      rows.forEach((r, i) => { if (r && r.getBoundingClientRect().top < window.innerHeight * 0.45) cur = i })
      idx.forEach((a, i) => a.classList.toggle('on', i === cur))
      if (cur !== last && list.scrollWidth > list.clientWidth) {
        const li = idx[cur].parentElement!
        const left = cur === 0 ? 0 : Math.max(0, li.getBoundingClientRect().left - list.getBoundingClientRect().left + list.scrollLeft - 40)
        list.scrollTo({ left, behavior: reduce || last < 0 ? 'auto' : 'smooth' })
      }
      last = cur
    }
    const onScroll = () => requestAnimationFrame(spy)
    window.addEventListener('scroll', onScroll, { passive: true })
    spy()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const jump = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById(e.currentTarget.hash.slice(1))
    if (el) {
      e.preventDefault()
      el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
      history.replaceState(null, '', e.currentTarget.hash)
    }
  }

  return (
    <>
      <section className="phead">
        <div className="wrap">
          <span className="eyebrow rv">Capabilities</span>
          <h1 className="rv">Practical Expertise Across Finance, Vendors and Operations</h1>
          <p className="lede rv">
            Monetira supports established organizations and professional service firms with experienced, hands-on work in
            the areas below. Each engagement is scoped to the needs of the client or partner firm.
          </p>
        </div>
        <span className="ghost" aria-hidden="true">07</span>
      </section>

      <nav className="capidx" aria-label="Capabilities on this page">
        <ol>
          {focusAreas.map((a, i) => (
            <li key={a.id}><a href={`#cap-${i + 1}`} onClick={jump}><b>0{i + 1}</b>{a.title}</a></li>
          ))}
          <li><a href="#cap-7" onClick={jump}><b>07</b>{projectSupport.title}</a></li>
        </ol>
      </nav>

      {focusAreas.map((a, i) => (
        <section className="crow" id={`cap-${i + 1}`} key={a.id} aria-labelledby={`ch-${i + 1}`}>
          <div className="wrap g">
            <div className="pic">
              <div className="frame"><img src={asset(focusImages[a.id].src)} alt={focusImages[a.id].alt} loading="lazy" width={512} height={512} /></div>
            </div>
            <div className="ctext">
              <div className="n rv" aria-hidden="true">0{i + 1}</div>
              <h2 id={`ch-${i + 1}`} className="rv">{a.title}</h2>
              <p className="sum rv">{a.summary}</p>
              <ul className="dl">{focusDetails[a.id].map((d) => <li key={d}>{d}</li>)}</ul>
            </div>
          </div>
        </section>
      ))}

      <div className="wrap cnote">
        <p className="disc nb">{imageDisclosure}</p>
        <p className="rv">
          Engagements are scoped to our professional capabilities, with opportunities to collaborate with qualified
          specialists when additional technical expertise is required.
        </p>
      </div>

      <section className="support light" id="cap-7" aria-labelledby="ch-7">
        <div className="wrap">
          <div className="n rv" aria-hidden="true">07</div>
          <h2 id="ch-7" className="rv">{projectSupport.title}</h2>
          <ol className="sflow">{projectSupport.items.map((d) => <li className="rv" key={d}>{d}</li>)}</ol>
        </div>
      </section>

      <section className="handoff" aria-labelledby="ho-h">
        <div className="wrap g">
          <div>
            <h2 id="ho-h" className="rv">Working with a firm?</h2>
            <p className="rv">Monetira provides project, subcontract and white-label support.</p>
          </div>
          <div className="ctas rv"><Link className="btn solid" to="/partners">Explore a Partnership</Link></div>
        </div>
      </section>

      <section className="close" aria-labelledby="cl-h">
        <div className="wrap">
          <h2 id="cl-h" className="rv">Need experienced support on a project?</h2>
          <p className="rv">Tell us what you're working on, and we'll reply to discuss fit, scope and availability.</p>
          <div className="ctas rv">
            <Link className="btn solid" to="/partners">Explore a Partnership</Link>
            <Link className="btn line" to="/contact">Contact Monetira</Link>
          </div>
        </div>
      </section>
    </>
  )
}
