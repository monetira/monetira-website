import { Link } from 'react-router-dom'
import { site } from '../data/site'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap foot">
        <div>
          <span className="word">Monetira</span>
          <small>Independent Consulting and Project Support</small>
          <small className="foot-brand">Every Dollar Counts.</small>
        </div>
        <nav aria-label="Footer">
          <Link to="/capabilities">Capabilities</Link>
          <Link to="/partners">Partner With Us</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/privacy">Privacy</Link>
        </nav>
        <small style={{ width: '100%' }}>
          &copy; {new Date().getFullYear()} Monetira &middot;{' '}
          <a href={`mailto:${site.contactEmail}`} style={{ color: '#E8D3A8' }}>{site.contactEmail}</a>
        </small>
        <small className="foot-legal">Monetira is a DBA of Sevenfold, LLC.</small>
      </div>
    </footer>
  )
}
