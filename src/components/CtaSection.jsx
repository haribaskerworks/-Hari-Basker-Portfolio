import { useEffect, useRef, useState } from 'react'
import { AVATARS, PROFILE } from '../profile'
import './CtaSection.css'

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

export default function CtaSection() {
  const sectionRef = useRef(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.reveal') ?? []
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) }
      }),
      { threshold: 0.08 }
    )
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    })
  }

  return (
    <section id="contact" className="cta-section" ref={sectionRef}>
      <div className="cta-section__inner container">

        {/* Left — headline + email + direct links */}
        <div className="cta__left reveal">
          <h2 className="cta__headline">
            Let's design something<br />people keep using.
          </h2>
          <button className="cta__email-btn" onClick={copyEmail}>
            {copied ? '✓ Copied!' : `📋 Copy address · ${PROFILE.email}`}
          </button>

          <div className="cta__links">
            <a href={PROFILE.phoneHref} className="cta__link-pill">
              📞 {PROFILE.phone}
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="cta__link-pill">
              LinkedIn ↗
            </a>
            <a href={PROFILE.behance} target="_blank" rel="noreferrer" className="cta__link-pill">
              Behance ↗
            </a>
          </div>
        </div>

        {/* Right — 3 mini widgets */}
        <div className="cta__widgets reveal reveal-delay-2">

          {/* Call widget */}
          <div className="cta-widget cta-widget--dark2">
            <div className="cta-widget__label">💬 Discovery call · AI + UX</div>
            <div className="cta-widget__duration">30 min</div>
            <a
              href={`mailto:${PROFILE.email}?subject=Discovery%20Call%20Request`}
              className="cta-widget__btn"
            >
              Book a call
            </a>
          </div>

          {/* Time/message widget */}
          <div className="cta-widget cta-widget--purple">
            <div className="cta-widget__time">
              ☀️ <LiveTime /> in {PROFILE.city}
            </div>
            <p className="cta-widget__msg">
              Tell me your business goal or UX problem — I use research &amp; <strong>AI tools</strong> to reply within two days.
            </p>
          </div>

          {/* Avatar widget */}
          <div className="cta-widget cta-widget--lavender">
            <div className="cta-widget__avatar-box" aria-hidden="true">
              <img className="cta-widget__avatar cta-widget__avatar--base" src={AVATARS.launch} alt="" />
              <img className="cta-widget__avatar cta-widget__avatar--hover" src={AVATARS.idea} alt="" />
            </div>
            <div>
              <div className="cta-widget__name">{PROFILE.name}</div>
              <div className="cta-widget__role">UX Research · UI &amp; AI Tools</div>
            </div>
            <a
              href={`mailto:${PROFILE.email}`}
              className="cta-widget__arrow"
              aria-label="Send email"
            >↗</a>
          </div>

        </div>
      </div>
    </section>
  )
}
