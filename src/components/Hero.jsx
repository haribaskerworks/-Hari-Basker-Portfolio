import { useEffect, useRef, useState } from 'react'
import { PROFILE } from '../profile'
import './Hero.css'

const formatTime = () =>
  new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Kolkata',
  })

function LiveTime() {
  const [t, setT] = useState(formatTime)
  useEffect(() => {
    const id = setInterval(() => setT(formatTime()), 1000)
    return () => clearInterval(id)
  }, [])
  return <>{t}</>
}

function magneticMove(e, strength = 6, tilt = 0) {
  const el = e.currentTarget
  const rect = el.getBoundingClientRect()
  const relX = (e.clientX - rect.left) / rect.width - 0.5
  const relY = (e.clientY - rect.top) / rect.height - 0.5
  el.style.setProperty('--mx', `${(relX * strength * 2).toFixed(2)}px`)
  el.style.setProperty('--my', `${(relY * strength * 2).toFixed(2)}px`)
  el.style.setProperty('--px', `${((relX + 0.5) * 100).toFixed(1)}%`)
  el.style.setProperty('--py', `${((relY + 0.5) * 100).toFixed(1)}%`)
  if (tilt) {
    el.style.setProperty('--mr', `${(relX * tilt * 2).toFixed(2)}deg`)
  }
}

function magneticReset(e) {
  const el = e.currentTarget
  el.style.setProperty('--mx', '0px')
  el.style.setProperty('--my', '0px')
  el.style.setProperty('--mr', '0deg')
}

export default function Hero({ onOpenResume }) {
  const heroRef = useRef(null)
  const [avatarWow, setAvatarWow] = useState(false)
  const pointerHoverRef = useRef(false)
  const wowTimerRef = useRef(null)

  useEffect(() => () => {
    if (wowTimerRef.current) clearTimeout(wowTimerRef.current)
  }, [])

  const to = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  const handleHeroMove = (e) => {
    const el = heroRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--hx', `${(e.clientX - rect.left).toFixed(1)}px`)
    el.style.setProperty('--hy', `${(e.clientY - rect.top).toFixed(1)}px`)
    el.style.setProperty('--h-glow', '1')
  }

  const handleHeroLeave = () => {
    heroRef.current?.style.setProperty('--h-glow', '0')
  }

  const handleAvatarEnter = (e) => {
    if (e.pointerType === 'touch') return
    pointerHoverRef.current = true
    setAvatarWow(true)
  }

  const handleAvatarMove = (e) => {
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    const relX = (e.clientX - rect.left) / rect.width - 0.5
    const relY = (e.clientY - rect.top) / rect.height - 0.5
    el.style.setProperty('--mx', `${(relX * 8).toFixed(2)}px`)
    el.style.setProperty('--my', `${(relY * 8).toFixed(2)}px`)
    el.style.setProperty('--rx', `${(-relY * 22).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${(relX * 22).toFixed(2)}deg`)
    el.style.setProperty('--img-x', `${(relX * -7).toFixed(2)}px`)
    el.style.setProperty('--img-y', `${(relY * -7).toFixed(2)}px`)
    el.style.setProperty('--px', `${((relX + 0.5) * 100).toFixed(1)}%`)
    el.style.setProperty('--py', `${((relY + 0.5) * 100).toFixed(1)}%`)
  }

  const handleAvatarLeave = (e) => {
    const el = e.currentTarget
    pointerHoverRef.current = false
    setAvatarWow(false)
    el.style.setProperty('--mx', '0px')
    el.style.setProperty('--my', '0px')
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
    el.style.setProperty('--img-x', '0px')
    el.style.setProperty('--img-y', '0px')
    el.style.setProperty('--px', '32%')
    el.style.setProperty('--py', '24%')
  }

  const handleAvatarClick = () => {
    if (wowTimerRef.current) clearTimeout(wowTimerRef.current)
    setAvatarWow(true)
    wowTimerRef.current = setTimeout(() => {
      if (!pointerHoverRef.current) setAvatarWow(false)
    }, 1300)
  }

  return (
    <section
      id="home"
      className="hero"
      ref={heroRef}
      onMouseMove={handleHeroMove}
      onMouseLeave={handleHeroLeave}
    >
      {/* ── Top bar (flanks the centered notch) ── */}
      <div className="hero__top">
        <span className="hero__hello">
          Hello! <span className="hero__wave" aria-hidden="true">👋</span>
        </span>
        <div className="hero__status">
          <span className="hero__status-dot" aria-hidden="true" />
          Available for new projects
        </div>
      </div>

      {/* ── Word-block headline ── */}
      <div className="hero__words" role="heading" aria-level="1">
        {/* Upper cluster: 3D avatar tile alongside Row 1 + Row 2 */}
        <div className="hero__lead">
          <div className="hero__avatar-stage">
            <button
              type="button"
              className={`hero__avatar-block${avatarWow ? ' is-wow' : ''}`}
              aria-label={`${PROFILE.name} — interactive 3D portrait`}
              onPointerEnter={handleAvatarEnter}
              onPointerMove={handleAvatarMove}
              onPointerLeave={handleAvatarLeave}
              onClick={handleAvatarClick}
              onFocus={(e) => {
                if (e.currentTarget.matches(':focus-visible')) setAvatarWow(true)
              }}
              onBlur={() => {
                if (!pointerHoverRef.current) setAvatarWow(false)
              }}
            >
              <span className="hero__avatar-3d-frame">
                <img
                  className="hero__avatar hero__avatar--idle"
                  src="/hero-avatar-idle.jpg"
                  alt=""
                />
                <img
                  className="hero__avatar hero__avatar--wow"
                  src="/hero-avatar-wow.jpg"
                  alt=""
                />
              </span>
              <span className="hero__avatar-sheen" aria-hidden="true" />
            </button>
          </div>

          <div className="hero__lead-rows">
            {/* Row 1 */}
            <div className="hero__row">
              <div
                className="word-pill word-pill--link wp-anim"
                style={{ '--stagger': '0.06s' }}
                data-cursor-view="View"
                role="button"
                tabIndex={0}
                onClick={() => to('work')}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && to('work')}
                onMouseMove={(e) => magneticMove(e, 6, 1.5)}
                onMouseLeave={magneticReset}
              >
                Design<span className="wp-accent wp-accent--purple">!</span>ng,
              </div>
              {/* <div className="word-pill">interfaces</div> */}
            </div>

            {/* Row 2 */}
            <div className="hero__row">
              <div
                className="word-pill wp-connector wp-connector--lavender wp-anim"
                style={{ '--stagger': '0.12s' }}
                onMouseMove={(e) => magneticMove(e, 7, 4)}
                onMouseLeave={magneticReset}
              >
                &amp;
              </div>
              <div
                className="word-pill word-pill--link wp-anim"
                style={{ '--stagger': '0.17s' }}
                data-cursor-view="View"
                role="button"
                tabIndex={0}
                onClick={() => to('work')}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && to('work')}
                onMouseMove={(e) => magneticMove(e, 6, 1.5)}
                onMouseLeave={magneticReset}
              >
                ex<span className="wp-accent wp-accent--pink">@</span>eriences
              </div>
              <div
                className="word-pill wp-connector wp-connector--pink wp-anim"
                style={{ '--stagger': '0.22s' }}
                onMouseMove={(e) => magneticMove(e, 7, 4)}
                onMouseLeave={magneticReset}
              >
                for
              </div>
              <div
                className="word-pill word-pill--link wp-anim"
                style={{ '--stagger': '0.27s' }}
                data-cursor-view="View"
                role="button"
                tabIndex={0}
                onClick={() => to('work')}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && to('work')}
                onMouseMove={(e) => magneticMove(e, 6, 1.5)}
                onMouseLeave={magneticReset}
              >
                apps,
              </div>
            </div>
          </div>
        </div>

        {/* Row 3 */}
        <div className="hero__row hero__row--bottom">
          <div
            className="word-pill word-pill--link wp-anim"
            style={{ '--stagger': '0.32s' }}
            data-cursor-view="View"
            role="button"
            tabIndex={0}
            onClick={() => to('work')}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && to('work')}
            onMouseMove={(e) => magneticMove(e, 6, 1.5)}
            onMouseLeave={magneticReset}
          >
            brands
          </div>
          <div
            className="word-pill wp-connector wp-connector--yellow wp-anim"
            style={{ '--stagger': '0.37s' }}
            onMouseMove={(e) => magneticMove(e, 7, 4)}
            onMouseLeave={magneticReset}
          >
            and
          </div>
          <div
            className="word-pill word-pill--link wp-anim"
            style={{ '--stagger': '0.42s' }}
            data-cursor-view="View"
            role="button"
            tabIndex={0}
            onClick={() => to('work')}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && to('work')}
            onMouseMove={(e) => magneticMove(e, 6, 1.5)}
            onMouseLeave={magneticReset}
          >
            the web.
          </div>
          <div className="hero__ctas">
            <button
              type="button"
              className="btn-dark hero__cta-btn"
              onClick={() => to('projects')}
              onMouseMove={(e) => magneticMove(e, 5, 0)}
              onMouseLeave={magneticReset}
            >
              View all works
            </button>
            <div className="hero__resume-group">
              <button
                type="button"
                className="btn-light hero__cta-btn"
                onClick={() => onOpenResume?.()}
                onMouseMove={(e) => magneticMove(e, 5, 0)}
                onMouseLeave={magneticReset}
              >
                View Resume
              </button>
              <a
                href="/Hari-Basker-Resume.pdf"
                download="Hari-Basker-Resume.pdf"
                className="btn-light hero__cta-dl"
                aria-label="Download Resume PDF"
                title="Download Resume PDF"
                onMouseMove={(e) => magneticMove(e, 4, 0)}
                onMouseLeave={magneticReset}
              >
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M8 2.5v8m0 0L4.8 7.3M8 10.5l3.2-3.2M3 13.5h10"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Scroll down mouse indicator ── */}
      <div className="hero__scroll-slot">
        <button
          type="button"
          className="hero__scroll-cue is-visible"
          onClick={() => to('work')}
          aria-label="Scroll down to view portfolio"
        >
          <span className="hero__scroll-mouse" aria-hidden="true">
            <span className="hero__scroll-wheel" />
          </span>
          <span className="hero__scroll-label">Scroll down</span>
        </button>
      </div>

      {/* ── Bottom metadata strip ── */}
      <div className="hero__meta" aria-label="Studio details">
        <div className="hero__meta-col">
          <span className="hero__meta-label">Studio</span>
          <span className="hero__meta-val">{PROFILE.location}</span>
        </div>
        <div className="hero__meta-col">
          <span className="hero__meta-label">Local time</span>
          <span className="hero__meta-val">
            <LiveTime />
            <span className="hero__open-dot" aria-hidden="true" />
            <span className="hero__open-txt">Open now</span>
          </span>
        </div>
        <div className="hero__meta-col">
          <span className="hero__meta-label">Call</span>
          <a href={PROFILE.phoneHref} className="hero__meta-val hero__meta-link">
            {PROFILE.phone}
          </a>
        </div>
        <div className="hero__meta-col">
          <span className="hero__meta-label">Links</span>
          <span className="hero__meta-val">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hero__meta-link"
            >
              LinkedIn ↗
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={PROFILE.behance}
              target="_blank"
              rel="noreferrer"
              className="hero__meta-link"
            >
              Behance ↗
            </a>
          </span>
        </div>
        <div className="hero__meta-col">
          <span className="hero__meta-label">Mail</span>
          <a href={`mailto:${PROFILE.email}`} className="hero__meta-val hero__meta-link">
            {PROFILE.email}
          </a>
        </div>
      </div>
    </section>
  )
}
