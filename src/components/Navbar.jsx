import { useEffect, useRef, useState } from 'react'
import { AVATARS, PROFILE } from '../profile'
import './Navbar.css'

const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'work' },
  { label: 'Projects', id: 'projects' },
  { label: 'Services', id: 'services' },
  { label: 'Contact', id: 'contact' },
]

export default function Navbar({ onNavigate }) {
  const [expanded, setExpanded] = useState(false)
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute('data-theme') || 'light'
  )
  const closeTimer = useRef(null)

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      // ignore storage errors
    }
  }

  const openMenu = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
    setExpanded(true)
  }

  const closeMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setExpanded(false), 120)
  }

  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
  }, [])

  const scrollTo = (id) => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setExpanded(false)
    if (onNavigate) {
      onNavigate(id)
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      closeMenu()
    }
  }

  return (
    <header className="island-header">
      <div
        className={`island${expanded ? ' island--open' : ''}`}
        onMouseEnter={openMenu}
        onMouseLeave={closeMenu}
        onFocus={openMenu}
        onBlur={handleBlur}
      >
        {/* Avatar */}
        <button
          type="button"
          className="island__avatar"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-label="Toggle navigation menu"
        >
          <img
            src={expanded ? AVATARS.launch : PROFILE.avatar}
            alt=""
            className="island__avatar-img"
            aria-hidden="true"
          />
        </button>

        {/* Brand */}
        <span className="island__brand">{PROFILE.name}</span>

        {/* Dots ↔ Nav (both mounted so width & links glide smoothly) */}
        <div className="island__center">
          <div className="island__dots" aria-hidden={expanded}>
            <span className="dot dot--v" />
            <span className="dot dot--y" />
            <span className="dot dot--p" />
            <span className="dot dot--s" />
          </div>

          <nav className="island__nav" aria-label="Site navigation" aria-hidden={!expanded}>
            {navLinks.map((l, idx) => (
              <button
                key={l.id}
                type="button"
                className="island__link"
                style={{ '--i': idx }}
                tabIndex={expanded ? 0 : -1}
                onClick={() => scrollTo(l.id)}
              >
                {l.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Theme toggle */}
        <button
          type="button"
          className="island__theme"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
        >
          {theme === 'dark' ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>

        {/* CTA */}
        <button
          type="button"
          className="island__cta"
          onClick={() => scrollTo('contact')}
          aria-label="Get in touch"
        >
          <span className="island__green" aria-hidden="true" />
          Let's talk
        </button>
      </div>
    </header>
  )
}
