// Homepage hero: approved photographic version (Nov 26, 2026), copy updated
// for the Dec 13, 2026 repositioning. Same photo, colors and swoosh.
import { Link } from 'react-router-dom'
import { asset } from '../data/site'

export default function HeroPhoto() {
  return (
    <section className="hero3">
      <img className="hero3-photo" src={asset('images/hero-magnifier.jpg')} alt="" aria-hidden="true" />
      <div className="hero3-shade" aria-hidden="true" />
      <div className="wrap hero3-inner">
        <span className="hero3-eyebrow">Independent Consulting &amp; Project Support</span>
        <h1 className="hero3-h1-v2">
          <span className="line">Uncovering Financial Opportunities.</span>
          <span className="line accent">Improving Business Performance.</span>
        </h1>
        <svg className="hero3-swoosh" viewBox="0 0 500 12" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 9 C 140 1, 360 1, 500 5 C 360 4, 140 6, 0 9 Z" fill="currentColor" />
        </svg>
        <p className="hero3-lede hero3-lede-v2">
          Monetira provides experienced independent consulting and project-based support to established organizations
          and professional service firms, with a focus on financial recovery, vendor optimization, revenue integrity and
          operational performance.
        </p>
        <div className="hero3-ctas">
          <Link className="hero3-btn" to="/partners">Explore a Partnership</Link>
          <Link className="hero3-btn2" to="/capabilities">View Capabilities</Link>
        </div>
      </div>
    </section>
  )
}
