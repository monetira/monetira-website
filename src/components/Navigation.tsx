import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { asset, site } from '../data/site'

// Redesign (Dec 2026): transparent over the homepage hero, solid elsewhere and once scrolled.
// Phones get a full-screen menu that traps focus and closes with Escape.
const links = [
  { to: '/capabilities', label: 'Capabilities' },
  { to: '/partners', label: 'Partner With Us' },
  { to: '/about', label: 'About Us' },
]

export default function Navigation() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname, hash } = useLocation()
  const menuRef = useRef<HTMLDivElement>(null)
  const openBtn = useRef<HTMLButtonElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const wasOpen = useRef(false)

  useEffect(() => setOpen(false), [pathname, hash])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) {
      wasOpen.current = true
      const t = window.setTimeout(() => closeBtn.current?.focus(), 60)
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setOpen(false)
        if (e.key === 'Tab' && menuRef.current) {
          const f = [...menuRef.current.querySelectorAll<HTMLElement>('a,button')]
          const i = f.indexOf(document.activeElement as HTMLElement)
          if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus() }
          else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus() }
        }
      }
      const onResize = () => { if (window.innerWidth > 900) setOpen(false) }
      window.addEventListener('keydown', onKey)
      window.addEventListener('resize', onResize)
      return () => { window.clearTimeout(t); window.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize) }
    }
    if (wasOpen.current) { wasOpen.current = false; openBtn.current?.focus() }
  }, [open])

  const solid = scrolled || pathname !== '/'
  const cls = ({ isActive }: { isActive: boolean }) => (isActive ? 'active' : undefined)

  return (
    <>
      <header className={`nav${solid ? ' solid' : ''}`}>
        <Link className="brand" to="/" aria-label="Monetira home">
          <img src={asset('images/monetira-logo.png')} alt="" width={40} height={40} />
          <span>MONETIRA</span>
        </Link>
        <ul className="links">
          <li><NavLink to="/" end className={cls}>Home</NavLink></li>
          {links.map((l) => (
            <li key={l.to}><NavLink to={l.to} className={cls}>{l.label}</NavLink></li>
          ))}
          <li><NavLink to="/contact" className={({ isActive }) => 'contact' + (isActive ? ' active' : '')}>Contact</NavLink></li>
        </ul>
        <button ref={openBtn} className="menu-btn" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}>
          <i aria-hidden="true"></i>Menu
        </button>
      </header>
      <div ref={menuRef} id="menu" className={`menu${open ? ' open' : ''}`} role="dialog" aria-modal="true" aria-label="Site menu" aria-hidden={!open} inert={!open}>
        <div className="top">
          <Link className="brand" to="/" aria-label="Monetira home">
            <img src={asset('images/monetira-logo.png')} alt="" width={40} height={40} />
            <span>MONETIRA</span>
          </Link>
          <button ref={closeBtn} className="x" type="button" aria-label="Close menu" onClick={() => setOpen(false)}>✕</button>
        </div>
        <ul>
          <li><NavLink to="/" end className={cls}>Home</NavLink></li>
          {links.map((l) => (
            <li key={l.to}><NavLink to={l.to} className={cls}>{l.label}</NavLink></li>
          ))}
          <li><NavLink to="/contact" className={cls}>Contact</NavLink></li>
        </ul>
        <p className="mail"><a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a></p>
      </div>
    </>
  )
}
