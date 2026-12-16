import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import seo from './data/seo.json'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import Home from './pages/Home'
import Capabilities from './pages/Capabilities'
import Partners from './pages/Partners'
import About from './pages/About'
// Older pages (Services, BookkeepingPartners, Work, WebsiteVision, Audit, Snapshot,
// src/legacy) are kept in the project but are no longer linked or routed.
// Dec 13, 2026 repositioning: the previous small-business site is preserved on
// the branch archive/small-business-site-2026-12. Old addresses are redirected
// in netlify.toml; the Navigate routes below cover the same moves inside the app.
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'
import NotFound from './pages/NotFound'

type PageSeo = { title: string; description?: string; noindex?: boolean }
const pages = seo.pages as Record<string, PageSeo>

function setMeta(selector: string, attr: string, value: string) {
  const el = document.head.querySelector<HTMLMetaElement>(selector)
  if (el) el.setAttribute(attr, value)
}

function PageEffects() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
    const page = pages[path]
    document.title = page?.title ?? 'Page Not Found | Monetira'
    const description = page?.description ?? pages['/'].description!
    setMeta('meta[name="description"]', 'content', description)
    setMeta('meta[property="og:description"]', 'content', description)
    setMeta('meta[property="og:title"]', 'content', document.title)
    setMeta('meta[property="og:url"]', 'content', seo.siteUrl + (path === '/' ? '/' : path))
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  // Scroll reveals for the current page (redesign, Dec 2026). Reduced motion shows everything at once.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const els = document.querySelectorAll('.rv,.pic,.dl,.hl,.pr li')
    if (reduce) {
      els.forEach((e) => e.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
      { threshold: 0.18, rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <PageEffects />
      <Navigation />
      <main id="main">
        <RoutedPages />
      </main>
      <Footer />
    </>
  )
}

function RoutedPages() {
  const { pathname } = useLocation()
  return (
    <div className="page" key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/capabilities" element={<Capabilities />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/services" element={<Navigate to="/capabilities" replace />} />
          <Route path="/bookkeeping-partners" element={<Navigate to="/partners" replace />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
    </div>
  )
}
