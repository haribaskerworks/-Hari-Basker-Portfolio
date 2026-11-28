import { useEffect, useRef, useState } from 'react'
import { PROFILE } from '../profile'
import './Footer.css'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  const [subEmail, setSubEmail] = useState('')
  const [subDone, setSubDone] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('visible'); obs.disconnect() } },
      { threshold: 0.08 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const handleSub = (e) => {
    e.preventDefault()
    if (subEmail) { setSubDone(true); setSubEmail('') }
  }

  const to = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="footer">

      {/* ── 4-column card row ── */}
      <div className="footer__cards container reveal" ref={ref}>

        {/* Newsletter card (wide yellow) */}
        <div className="footer-card footer-card--yellow footer-card--wide">
          <div className="footer-card__icon">📬</div>
          <div className="footer-card__title">Newsletter</div>
          <p className="footer-card__sub">New projects, process notes and design insights. Four times a year.</p>
          {subDone ? (
            <div className="footer__sub-done">✓ You're in. Talk soon.</div>
          ) : (
            <form className="footer__sub-form" onSubmit={handleSub}>
              <input
                type="email"
                placeholder="you@brand.com"
                value={subEmail}
                onChange={e => setSubEmail(e.target.value)}
                className="footer__sub-input"
                required
                aria-label="Email for newsletter"
              />
              <button type="submit" className="footer__sub-btn">Subscribe</button>
            </form>
          )}
          <p className="footer-card__note">No spam. Leave any time.</p>
          <svg className="footer-card__tree" width="60" height="76" viewBox="0 0 60 76" aria-hidden="true">
            <rect x="26" y="4"  width="8"  height="7"  fill="#eccb34" rx="1" opacity="0.7"/>
            <rect x="20" y="11" width="20" height="7"  fill="#eccb34" rx="1" opacity="0.8"/>
            <rect x="13" y="18" width="34" height="7"  fill="#eccb34" rx="1"/>
            <rect x="6"  y="25" width="48" height="7"  fill="#bd8d0a" rx="1"/>
            <rect x="13" y="32" width="34" height="6"  fill="#bd8d0a" rx="1" opacity="0.8"/>
            <rect x="20" y="38" width="20" height="5"  fill="#937d2d" rx="1" opacity="0.7"/>
            <rect x="26" y="43" width="8"  height="22" fill="#7a6420" rx="1" opacity="0.6"/>
          </svg>
        </div>

        {/* Pages */}
        <div className="footer-card">
          <div className="footer-card__icon">📄</div>
          <div className="footer-card__title">Pages</div>
          <ul className="footer-card__links">
            {[['Home','home'],['About','work'],['My Projects','projects'],['Services','services'],['Contact','contact']].map(([label,id]) => (
              <li key={id}>
                <button className="footer-card__link" onClick={() => to(id)}>{label}</button>
              </li>
            ))}
          </ul>
        </div>

        {/* Follow */}
        <div className="footer-card">
          <div className="footer-card__icon">🌐</div>
          <div className="footer-card__title">Connect</div>
          <ul className="footer-card__links">
            {[
              ['LinkedIn ↗', PROFILE.linkedin, true],
              ['Behance ↗', PROFILE.behance, true],
              ['Email ↗', `mailto:${PROFILE.email}`, false],
              ['Call ↗', PROFILE.phoneHref, false],
            ].map(([label, href, external]) => (
              <li key={label}>
                <a
                  href={href}
                  className="footer-card__link"
                  {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact info */}
        <div className="footer-card">
          <div className="footer-card__icon">📍</div>
          <div className="footer-card__title">{PROFILE.city}</div>
          <ul className="footer-card__links footer-card__links--plain">
            <li>{PROFILE.area} · {PROFILE.postal}</li>
            <li><a href={PROFILE.phoneHref} className="footer-card__link">{PROFILE.phone}</a></li>
            <li><a href={`mailto:${PROFILE.email}`} className="footer-card__link">{PROFILE.email}</a></li>
          </ul>
        </div>

      </div>

      {/* ── Oversized wordmark ── */}
      <div className="footer__wordmark-wrap">
        <div className="footer__wordmark-inner container">
          <div className="footer__wm-left">
            <div className="footer__avail-pill">
              <span className="footer__avail-dot" />
              Available for new projects
            </div>
            <p className="footer__wm-bio">
              {PROFILE.name} is a {PROFILE.role}<br />based in {PROFILE.location}.
            </p>
          </div>
        </div>
        <div className="footer__wordmark" aria-hidden="true">{PROFILE.wordmark}</div>
        <div className="footer__legal container">
          <span>© {CURRENT_YEAR} {PROFILE.name}</span>
          <span>{PROFILE.city}</span>
          <button className="footer__legal-link">Privacy</button>
          <button className="footer__legal-link">Cookies</button>
          <button
            className="footer__legal-link footer__back-top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Back to top ↑
          </button>
        </div>
      </div>

    </footer>
  )
}
