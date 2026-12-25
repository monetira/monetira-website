import { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { site, asset } from '../data/site'
import { focusAreas, focusDetails, focusImages, imageDisclosure } from '../data/focus'

// Homepage, redesign launched Dec 2026 (charcoal, champagne gold and ivory; animated eyeball hero).
// Copy is the approved homepage copy. The previous homepage is preserved on the branch
// archive/teal-site-pre-redesign-2026-12.

// Approved Nov 26, 2026. Kept for the repositioned site (Dec 13, 2026).
const testimonials = [
  {
    quote:
      'Monetira helped us take a fresh look at our business, identify areas that deserved more attention, and establish practical priorities. The recommendations were straightforward, thoughtful and relevant to our needs.',
    initials: 'C.P.',
    business: 'Carriage House Door Services',
    service: 'Business Review',
  },
]
const showTestimonials = site.testimonialsApproved || import.meta.env.VITE_PREVIEW_FILE === '1'

const engagement = [
  ['Project-Based Support', 'A defined scope, timeline and deliverable for a specific engagement.'],
  ['Subcontracting', "Working under your firm's direction and brand, alongside your team, on your clients' engagements."],
  ['Overflow Capacity', "Experienced support when the workload exceeds your team's capacity."],
]
const principles = [
  ['Independent.', 'Our approach prioritizes client objectives and measurable business value.'],
  ['Documented.', 'Findings come with clear support and a realistic next step.'],
  ['Discreet.', "We work under your firm's confidentiality requirements."],
  ['Adaptable.', "We work within your firm's tools, processes and timelines."],
]

export default function Home() {
  const navigate = useNavigate()
  const nav = useRef(navigate)
  nav.current = navigate
  useEffect(() => startHome((to) => nav.current(to)), [])

  return (
    <>
      <section className="hero" id="top" aria-label="Introduction">
        <div className="spot" id="spot" aria-hidden="true"></div>
        <div className="nums" id="nums" aria-hidden="true"></div>
        <div className="hfloor" aria-hidden="true"></div>
        <div className="wall" id="wall" aria-hidden="true"></div>
        <div className="actor" id="actor" aria-hidden="true"><canvas id="gl"></canvas></div>
        <div className="nums" id="numsFront" aria-hidden="true"></div>
        <div className="hcopy" id="hcopy">
          <h1><span>We see what</span><span className="g">others miss.</span></h1>
          <div className="rule"></div>
          <p className="sub">The Money Is There. We Help Find It.</p>
          <p className="lede">Monetira helps organizations and professional service firms uncover financial discrepancies, identify overlooked revenue and improve operational performance.</p>
          <div className="ctas"><Link className="btn solid" to="/partners">Explore a Partnership</Link><Link className="btn line" to="/capabilities">View Capabilities</Link></div>
        </div>
        <div className="cue" aria-hidden="true"><i></i></div>
      </section>
      <div className="ledger" aria-hidden="true"><div className="row" id="tape1"></div><div className="row r2" id="tape2"></div><small>Illustrative figures</small></div>

      <section className="focus" id="focus" aria-labelledby="focus-h">
        <div className="wrap">
          <div className="chead">
            <div><span className="eyebrow rv">Areas of Focus</span><h2 id="focus-h" className="rv">Where Monetira adds value.</h2></div>
            <div><span className="hint rv" aria-hidden="true"><i></i>Select an image to look closer</span></div>
          </div>
          <div className="gallery">
            {focusAreas.map((a, i) => (
              <button type="button" className="pn rv" data-i={i} key={a.id} style={{ transitionDelay: `${(i % 2) * 0.12}s` }} aria-label={`Look closer: ${a.title}`}>
                <span className="ph"><img src={asset(focusImages[a.id].src)} alt={focusImages[a.id].alt} loading="lazy" width={512} height={512} /></span>
                <span className="cap"><span className="num" aria-hidden="true">0{i + 1}</span><h3>{a.title}</h3><span className="plus" aria-hidden="true">+</span></span>
              </button>
            ))}
          </div>
          <p className="disc">{imageDisclosure}</p>
        </div>
      </section>
      <div className="ov" id="ov" role="dialog" aria-modal="true" aria-labelledby="ov-h" hidden>
        <div className="shade"></div><div className="amb" id="ovAmb" aria-hidden="true"></div><div className="fig" id="ovFig"></div><div className="txt" id="ovTxt"></div>
        <div className="bar"><button type="button" id="ovPrev" aria-label="Previous capability">←</button><button type="button" id="ovNext" aria-label="Next capability">→</button><button type="button" id="ovClose" aria-label="Close">✕</button></div>
      </div>

      <div className="irisWrap" id="how">
        <section className="iris light" id="iris" aria-labelledby="how-h">
          <div className="wrap">
            <span className="eyebrow rv">How We Work With Firms</span>
            <h2 id="how-h" className="rv">Flexible support that fits your engagement.</h2>
            <div className="track" id="track">
              <svg viewBox="0 0 1000 4" preserveAspectRatio="none" aria-hidden="true"><line className="bg" x1="35" y1="2" x2="1000" y2="2" /><line className="ln" id="tline" x1="35" y1="2" x2="1000" y2="2" pathLength={1} strokeDasharray="1" strokeDashoffset="1" /></svg>
              {engagement.map(([t, d], i) => (
                <div className="stn rv" key={t}><div className="dot" aria-hidden="true">{i + 1}</div><h3>{t}</h3><p>{d}</p></div>
              ))}
            </div>
            <p className="note rv">Engagements are primarily remote. Limited on-site participation may be considered based on project requirements.</p>
          </div>
        </section>
      </div>

      <section className="habout" aria-labelledby="about-h">
        <div className="wrap agrid">
          <div>
            <span className="eyebrow rv">About Monetira</span>
            <h2 id="about-h" className="rv">Built on real operating experience.</h2>
            <p className="rv">Monetira's founder brings <span className="hl">more than two decades of experience</span> in healthcare business operations, national client engagement and vendor management, including growing a healthcare practice, negotiating vendor agreements and managing national commercial accounts.</p>
            <p className="rv"><Link className="tlink" to="/about">More about Monetira</Link></p>
          </div>
          <ol className="pr">
            {principles.map(([w, d], i) => (
              <li className="rv" key={w}><b>0{i + 1}</b><div><strong>{w}</strong><span>{d}</span></div></li>
            ))}
          </ol>
        </div>
      </section>

      {showTestimonials && (
        <section className="fb" aria-labelledby="fb-h">
          <div className="wrap">
            <h2 id="fb-h">Client Feedback</h2>
            {testimonials.map((t) => (
              <figure key={t.initials}>
                <blockquote id="quote">{t.quote}</blockquote>
                <figcaption><b>{t.initials}</b><span>{t.business}</span><span className="svc">{t.service}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className="final" aria-labelledby="fin-h">
        <div className="wall2" id="wall2" aria-hidden="true"></div>
        <div className="peek" id="peek" aria-hidden="true"><canvas id="eye2"></canvas></div>
        <div className="wrap" style={{ width: '100%' }}>
          <div className="fin">
            <h2 id="fin-h" className="rv">Have an engagement that needs experienced support?</h2>
            <p className="rv">Tell us about the project, and we'll reply to discuss fit, scope and availability.</p>
            <div className="ctas rv"><Link className="btn solid" to="/partners">Explore a Partnership</Link><Link className="btn line" to="/contact">Contact Monetira</Link></div>
            <p className="brandline rv">Every Dollar Counts.</p>
          </div>
        </div>
      </section>
      <video id="vid" muted playsInline loop preload="auto" style={{ position: 'absolute', width: 1, height: 1, opacity: 0, pointerEvents: 'none' }} aria-hidden="true">
        <source src={asset('media/eye-packed.webm')} type="video/webm" />
        <source src={asset('media/eye-packed.mp4')} type="video/mp4" />
      </video>
    </>
  )
}

// ---------------------------------------------------------------------------------------------
// Imperative animation layer: eyeball (WebGL from a packed colour + transparency video), floating
// figures, ledger strip, expandable capability panels, iris and quote reveals, returning eye.
// Returns a cleanup function so nothing keeps running after leaving the homepage.
function startHome(go: (to: string) => void): () => void {
  const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
  const caps = focusAreas.map((a) => ({ title: a.title, summary: a.summary, details: focusDetails[a.id], img: asset(focusImages[a.id].src) }))
  const timers: number[] = []
  const intervals: number[] = []
  const offs: Array<() => void> = []
  const on = <K extends keyof WindowEventMap>(t: K, f: (e: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => {
    window.addEventListener(t, f, o)
    offs.push(() => window.removeEventListener(t, f))
  }
  let alive = true

  // ledger strip: fictional transactions, one matching pair
  const V = ['Crestfield Logistics', 'Northbridge Supply', 'Atlas Facilities', 'Pinecrest IT Services', 'Seaton Consulting', 'Vale Industrial', 'Lakeside Maintenance', 'Harborview Linen', 'Summit Office Co.', 'Keystone Medical']
  const amt = () => '$' + Math.round(Math.exp(7 + Math.random() * 4.3)).toLocaleString('en-US') + '.00'
  const tape = (el: HTMLElement, dup: boolean) => {
    let h = ''
    for (let i = 0; i < 12; i++) h += dup && (i === 3 || i === 7) ? '<span class="d">INV-78421 · Northbridge Supply<b>$12,480.00</b></span>' : `<span>INV-${(78400 + Math.random() * 900) | 0} · ${V[i % V.length]}<b>${amt()}</b></span>`
    el.innerHTML = h + h
  }
  tape($('tape1'), true)
  tape($('tape2'), false)

  // floating figures around the character
  const FIG: Array<[string, number, number, number, number]> = [['$48,750.00', 0.02, -0.05, 0, 0.5], ['INV-78421', 0.36, -0.09, 1, 0.4], ['$12,480.00', 0.6, 0.03, 0, 0.55], ['$12,480.00', 0.0, 0.71, 0, 0.55], ['$3,215.40', 0.56, 0.95, 1, 0.35], ['$96,300.00', 0.02, 0.4, 0, 0.4], ['INV-78437', 0.7, 0.82, 1, 0.3]]
  const back = $('nums'), front = $('numsFront')
  back.innerHTML = ''
  front.innerHTML = ''
  const els = FIG.map(([t, x, y, far, o], i) => {
    const s = document.createElement('span')
    s.textContent = t
    if (far) s.className = 'far'
    if (y < 0) s.classList.add('top')
    s.style.cssText = `left:${x * 100}%;top:${y * 100}%;--o:${o};--d:${9 + i * 1.7}s;--dl:-${i * 2.3}s;--dx:${(i % 2 ? 1 : -1) * (6 + i * 2)}px;--dy:${((i % 3) - 1) * 14}px`
    ;(i === 4 || i === 6 ? front : back).appendChild(s)
    return s
  })
  const pair = [els[2], els[3]]
  if (!reduce) {
    const blink = () => {
      pair.forEach((e) => e.classList.add('match'))
      timers.push(window.setTimeout(() => pair.forEach((e) => e.classList.remove('match')), 3200))
    }
    timers.push(window.setTimeout(blink, 3000))
    intervals.push(window.setInterval(blink, 8000))
  } else pair.forEach((e) => e.classList.add('match'))

  // layout for hero and returning eye
  const hero = $('top'), actor = $('actor'), wall = $('wall'), spot = $('spot'), hcopy = $('hcopy')
  const cv = $<HTMLCanvasElement>('gl'), vid = $<HTMLVideoElement>('vid')
  const fin = document.querySelector('.final') as HTMLElement, peek = $('peek'), eye2 = $<HTMLCanvasElement>('eye2'), wall2 = $('wall2')
  const EDGE = 529 / 640, BODY_L = 59 / 640, AR = 640 / 780
  let gl: WebGLRenderingContext | null = null
  let tex: WebGLTexture | null = null
  const c2 = eye2.getContext('2d')!
  const fb = new Image(); fb.src = asset('media/eye-still.webp'); fb.alt = ''; fb.className = 'eyestill'; peek.appendChild(fb)
  let finVisible = false, heroVisible = true

  function clearText() {
    const pad = 34
    const keep = [hcopy, document.querySelector('.nav') as HTMLElement].filter(Boolean).map((e) => e.getBoundingClientRect())
    els.forEach((s) => {
      s.style.visibility = ''
      const r = s.getBoundingClientRect()
      const hit = keep.some((k) => r.right + pad > k.left && r.left - pad < k.right && r.bottom + pad > k.top && r.top - pad < k.bottom)
      if (hit) s.style.visibility = 'hidden'
    })
  }
  function layout() {
    const w = window.innerWidth, h = window.innerHeight, mob = w < 760 && h > w
    hero.classList.toggle('mob', mob)
    let wallX: number, ch: number, top: number
    if (mob) { wallX = w * 0.83; ch = Math.min(h * 0.5, (wallX - w * 0.05) / (EDGE - BODY_L) / AR); top = 76 }
    else { wallX = w * 0.76; ch = Math.min(h * 0.84, (wallX - w * 0.47) / (EDGE - BODY_L) / AR); top = h - ch - h * 0.02 }
    const cw = ch * AR, left = wallX - EDGE * cw
    Object.assign(actor.style, { left: left + 'px', top: top + 'px', width: cw + 'px', height: ch + 'px' })
    Object.assign(wall.style, { left: wallX + 'px', right: '0' })
    const sp = ch * 1.25
    Object.assign(spot.style, { width: sp + 'px', height: sp + 'px', left: left + cw * 0.42 - sp / 2 + 'px', top: top + ch * 0.36 - sp / 2 + 'px' })
    for (const n of [back, front]) Object.assign(n.style, { left: left + 'px', top: top + 'px', width: cw + 'px', height: ch + 'px' })
    if (mob) { hcopy.style.top = top + ch + 4 + 'px'; hero.style.height = Math.max(h, top + ch + 4 + hcopy.offsetHeight + 60) + 'px' }
    else { hcopy.style.top = ''; hero.style.height = '' }
    const narrow = w <= 900, w2 = narrow ? w * 0.17 : Math.max(60, w * 0.07)
    const ch2 = narrow ? Math.min(300, h * 0.36, w * 0.85) : Math.min(fin.clientHeight * 0.78, h * 0.72), cw2 = ch2 * AR, edge2 = w2, boxL = edge2 - (1 - EDGE) * cw2, clipL = edge2 - 0.13 * cw2
    Object.assign(wall2.style, { width: w2 + 'px', height: narrow ? ch2 + 30 + 'px' : '' })
    Object.assign(peek.style, narrow ? { left: '0', top: '0', width: '100%', height: ch2 + 30 + 'px', right: '', bottom: '' } : { left: clipL + 'px', right: '0', top: 'auto', bottom: '0', height: ch2 + 20 + 'px', width: '' })
    Object.assign(eye2.style, { left: (narrow ? boxL : boxL - clipL) + 'px', top: (narrow ? 15 : 20) + 'px', width: cw2 + 'px', height: ch2 + 'px' })
    const d = Math.min(window.devicePixelRatio || 1, 2)
    cv.width = Math.round(cw * d); cv.height = Math.round(ch * d)
    if (gl) gl.viewport(0, 0, cv.width, cv.height)
    eye2.width = Math.round(cw2 * d); eye2.height = Math.round(ch2 * d)
    peek.classList.remove('live')
    peek.querySelectorAll('img').forEach((im) => { im.style.cssText = eye2.style.cssText; im.style.display = 'block' })
    requestAnimationFrame(clearText)
  }

  function initGL(): boolean {
    gl = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false })
    if (!gl) return false
    const g = gl
    const vs = 'attribute vec2 p;varying vec2 uv;void main(){uv=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0,1);}'
    const fs = 'precision mediump float;varying vec2 uv;uniform sampler2D t;void main(){vec3 c=texture2D(t,vec2(uv.x,uv.y*.5)).rgb;float a=texture2D(t,vec2(uv.x,.5+uv.y*.5)).g;a=smoothstep(.04,.96,a);gl_FragColor=vec4(c*a,a);}'
    const sh = (ty: number, src: string) => { const s = g.createShader(ty)!; g.shaderSource(s, src); g.compileShader(s); return s }
    const pr = g.createProgram()!
    g.attachShader(pr, sh(g.VERTEX_SHADER, vs)); g.attachShader(pr, sh(g.FRAGMENT_SHADER, fs)); g.linkProgram(pr)
    if (!g.getProgramParameter(pr, g.LINK_STATUS)) return false
    g.useProgram(pr)
    const b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW)
    const loc = g.getAttribLocation(pr, 'p'); g.enableVertexAttribArray(loc); g.vertexAttribPointer(loc, 2, g.FLOAT, false, 0, 0)
    tex = g.createTexture(); g.bindTexture(g.TEXTURE_2D, tex)
    ;[g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T].forEach((k) => g.texParameteri(g.TEXTURE_2D, k, g.CLAMP_TO_EDGE))
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR)
    g.clearColor(0, 0, 0, 0)
    return true
  }
  let rafId = 0
  function draw() {
    if (!alive) return
    if (gl && vid.readyState >= 2 && (heroVisible || finVisible)) {
      try {
        gl.bindTexture(gl.TEXTURE_2D, tex)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, vid)
        gl.clear(gl.COLOR_BUFFER_BIT)
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
        if (finVisible) { c2.clearRect(0, 0, eye2.width, eye2.height); c2.drawImage(cv, 0, 0, eye2.width, eye2.height); peek.classList.add('live') }
      } catch { useStill(); return }
    }
    if ('requestVideoFrameCallback' in vid) (vid as HTMLVideoElement & { requestVideoFrameCallback: (cb: () => void) => number }).requestVideoFrameCallback(draw)
    else rafId = requestAnimationFrame(draw)
  }
  let still = false
  function useStill() {
    if (still) return
    still = true
    cv.style.display = 'none'; eye2.style.display = 'none'
    const a = new Image(); a.src = asset('media/eye-still.webp'); a.alt = ''; actor.appendChild(a)
    peek.classList.remove('live')
    layout()
  }

  // expandable capability panels
  const pns = [...document.querySelectorAll<HTMLButtonElement>('.pn')]
  const ov = $('ov'), fig = $('ovFig'), amb = $('ovAmb'), tx = $('ovTxt')
  let cur = -1, opener: HTMLElement | null = null
  const target = () => {
    const w = window.innerWidth, h = window.innerHeight
    if (w <= 900) { const s = Math.min(w - 44, h * 0.42, 512); return { left: (w - s) / 2, top: Math.max(60, h * 0.04), width: s, height: s } }
    const area = w * 0.6, s = Math.min(512, area - 120, h - 160)
    return { left: (area - s) / 2, top: (h - s) / 2, width: s, height: s }
  }
  const place = (r: { left: number; top: number; width: number; height: number }) => Object.assign(fig.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' })
  function fill(i: number) {
    const c = caps[i]
    fig.innerHTML = `<img src="${c.img}" alt="">`
    amb.innerHTML = `<img src="${c.img}" alt="">`
    tx.innerHTML = `<div class="n">0${i + 1}</div><h3 id="ov-h">${esc(c.title)}</h3><p class="sum">${esc(c.summary)}</p><ul>${c.details.map((d) => `<li>${esc(d)}</li>`).join('')}</ul><a class="tlink" href="${import.meta.env.BASE_URL}capabilities#cap-${i + 1}">View Capabilities</a>`
    tx.querySelector('a')!.addEventListener('click', (e) => { e.preventDefault(); closeNow(); go(`/capabilities#cap-${i + 1}`) })
    if (window.innerWidth <= 900) { const t = target(); tx.style.top = t.top + t.height + 14 + 'px' } else tx.style.top = ''
  }
  function open(i: number, btn: HTMLElement) {
    cur = i; opener = btn; fill(i); ov.hidden = false
    const r = (pns[i].querySelector('.ph') ?? pns[i]).getBoundingClientRect()
    fig.style.transition = 'none'; place(r); void fig.offsetWidth; fig.style.transition = ''
    requestAnimationFrame(() => { ov.classList.add('open'); place(target()) })
    document.body.style.overflow = 'hidden'
    $('ovClose').focus()
  }
  function closeNow() { ov.classList.remove('open'); ov.hidden = true; document.body.style.overflow = '' }
  function close() {
    const r = (pns[cur].querySelector('.ph') ?? pns[cur]).getBoundingClientRect()
    ov.classList.remove('open'); place(r)
    timers.push(window.setTimeout(() => { ov.hidden = true; document.body.style.overflow = ''; opener?.focus() }, reduce ? 0 : 760))
  }
  function step(d: number) {
    cur = (cur + d + caps.length) % caps.length
    tx.style.opacity = '0'
    timers.push(window.setTimeout(() => { fill(cur); tx.style.opacity = ''; place(target()) }, reduce ? 0 : 250))
  }
  const handlers: Array<[HTMLElement, string, EventListener]> = []
  const bind = (el: HTMLElement, ev: string, f: EventListener) => { el.addEventListener(ev, f); handlers.push([el, ev, f]) }
  pns.forEach((p) => bind(p, 'click', () => open(Number(p.dataset.i), p)))
  bind($('ovClose'), 'click', close)
  bind($('ovNext'), 'click', () => step(1))
  bind($('ovPrev'), 'click', () => step(-1))
  bind(ov.querySelector('.shade') as HTMLElement, 'click', close)
  on('keydown', (e) => {
    if (ov.hidden) return
    if (e.key === 'Escape') close()
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
    if (e.key === 'Tab') {
      const f = [...ov.querySelectorAll<HTMLElement>('button,a')]
      const i = f.indexOf(document.activeElement as HTMLElement)
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus() }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus() }
    }
  })

  // scroll-linked: iris, engagement line, quote words
  const io1 = new IntersectionObserver((es) => es.forEach((e) => { finVisible = e.isIntersecting; if (e.isIntersecting) { fin.classList.add('in'); if (vid.paused && !still && !reduce) vid.play().catch(() => {}) } }), { threshold: 0.25 })
  io1.observe(fin)
  const io2 = new IntersectionObserver((es) => es.forEach((e) => (heroVisible = e.isIntersecting)))
  io2.observe(hero)
  const iris = $('iris'), irisWrap = $('how'), tline = document.getElementById('tline')!, stns = [...document.querySelectorAll('.stn')], trk = $('track'), q = document.getElementById('quote')
  let qw: HTMLElement[] = []
  if (q) {
    q.innerHTML = (q.textContent || '').trim().split(/\s+/).map((w) => `<span>${esc(w)}</span>`).join(' ')
    qw = [...q.children] as HTMLElement[]
  }
  const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
  function onScroll() {
    const vh = window.innerHeight
    const r = irisWrap.getBoundingClientRect(), p = reduce ? 1 : clamp((vh - r.top) / (vh * 0.85), 0, 1)
    iris.style.setProperty('--r', (6 + p * p * 110).toFixed(1) + '%')
    const tr = trk.getBoundingClientRect(), lp = reduce ? 1 : clamp((vh * 0.8 - tr.top) / (tr.height + vh * 0.15), 0, 1)
    tline.setAttribute('stroke-dashoffset', (1 - lp).toFixed(3))
    trk.style.setProperty('--p', (lp * 100).toFixed(1) + '%')
    stns.forEach((s, i) => s.classList.toggle('on', lp >= i / 3 + 0.02))
    if (q) {
      const qr = q.getBoundingClientRect(), qp = reduce ? 1 : clamp((vh * 0.85 - qr.top) / (qr.height + vh * 0.35), 0, 1)
      const k = Math.round(qp * qw.length)
      qw.forEach((s, i) => s.classList.toggle('on', i < k))
    }
  }
  on('scroll', () => requestAnimationFrame(onScroll), { passive: true })
  on('resize', () => { layout(); onScroll(); if (!ov.hidden) { place(target()); fill(cur) } })
  layout()
  onScroll()

  // start the character: video into WebGL, or the still image (reduced motion, no WebGL, autoplay blocked)
  vid.muted = true
  if (reduce) { vid.pause(); useStill() }
  else if (initGL()) {
    vid.play().then(() => {}, () => useStill())
    draw()
    timers.push(window.setTimeout(() => { if (vid.readyState < 2 || (vid.paused && !document.hidden)) useStill() }, 6000))
  } else useStill()

  return () => {
    alive = false
    cancelAnimationFrame(rafId)
    timers.forEach((t) => window.clearTimeout(t))
    intervals.forEach((t) => window.clearInterval(t))
    offs.forEach((f) => f())
    handlers.forEach(([el, ev, f]) => el.removeEventListener(ev, f))
    io1.disconnect(); io2.disconnect()
    try { vid.pause() } catch { /* ignore */ }
    document.body.style.overflow = ''
  }
}
