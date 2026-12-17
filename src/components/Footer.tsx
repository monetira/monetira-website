import { Link } from 'react-router-dom'
import { site } from '../data/site'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="ft">
          <div>
            <span className="word">Monetira</span>
            <small>Independent Consulting and Project Support</small>
            <small className="fbrand">Every Dollar Counts.</small>
          </div>
          <nav aria-label="Footer">
            <Link to="/">Home</Link>
            <Link to="/capabilities">Capabilities</Link>
            <Link to="/partners">Partner With Us</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/privacy">Privacy</Link>
          </nav>
        </div>
        <div className="legal">
          <span>
            &copy; {new Date().getFullYear()} Monetira &middot; <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
          </span>
          <span>Monetira is a DBA of Sevenfold, LLC.</span>
        </div>
      </div>
    </footer>
  )
}
