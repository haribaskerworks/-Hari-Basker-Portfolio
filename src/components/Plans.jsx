import { useEffect, useRef } from 'react'
import './Plans.css'

function PinkTree() {
  return (
    <svg className="pixel-tree" width="72" height="90" viewBox="0 0 72 90" aria-hidden="true">
      <circle cx="36" cy="22" r="18" fill="#FFB3D1" opacity="0.9"/>
      <circle cx="20" cy="30" r="13" fill="#FFB3D1" opacity="0.85"/>
      <circle cx="52" cy="30" r="13" fill="#FFB3D1" opacity="0.85"/>
      <circle cx="28" cy="38" r="11" fill="#FFD5E6" opacity="0.75"/>
      <circle cx="46" cy="38" r="11" fill="#FFD5E6" opacity="0.75"/>
      <circle cx="30" cy="17" r="7"  fill="#FFD5E6" opacity="0.6"/>
      <circle cx="49" cy="22" r="5"  fill="#FFD5E6" opacity="0.5"/>
      <rect x="32" y="48" width="8"  height="28" fill="#c47b8a" rx="2"/>
      <rect x="24" y="60" width="8"  height="5"  fill="#c47b8a" rx="1" opacity="0.7"/>
      <rect x="40" y="65" width="8"  height="4"  fill="#c47b8a" rx="1" opacity="0.7"/>
    </svg>
  )
}

function YellowTree() {
  return (
    <svg className="pixel-tree" width="72" height="90" viewBox="0 0 72 90" aria-hidden="true">
      <rect x="31" y="4"  width="10" height="8"  fill="#FFE36E" rx="2"/>
      <rect x="25" y="12" width="22" height="8"  fill="#FFE36E" rx="2"/>
      <rect x="17" y="20" width="38" height="9"  fill="#FFE36E" rx="2"/>
      <rect x="9"  y="29" width="54" height="9"  fill="#ECCB34" rx="2"/>
      <rect x="17" y="38" width="38" height="8"  fill="#ECCB34" rx="2"/>
      <rect x="25" y="46" width="22" height="7"  fill="#BD8D0A" rx="2" opacity="0.9"/>
      <rect x="31" y="53" width="10" height="28" fill="#937d2d" rx="2"/>
      <rect x="23" y="64" width="9"  height="5"  fill="#937d2d" rx="2" opacity="0.7"/>
      <rect x="40" y="68" width="9"  height="4"  fill="#937d2d" rx="2" opacity="0.7"/>
    </svg>
  )
}

const plans = [
  {
    id: 'project',
    variant: 'gray',
    tree: <PinkTree />,
    name: 'Project',
    desc: 'One scoped project with a clear end: UI design, UX audit or full product design.',
    price: '₹1,20,000',
    priceNote: 'One invoice at kick-off.',
    features: [
      'Research & Discovery session',
      'UI design — all screens',
      'Interactive prototype',
      'Handoff-ready Figma files',
    ],
    meta: [
      { label: 'Length', val: '4–6 weeks' },
      { label: 'Start', val: 'Next available' },
      { label: 'Revisions', val: 'Two rounds' },
      { label: 'Slots left', val: '2 of 4' },
    ],
    cta: 'Start a project',
    ctaStyle: 'dark',
  },
  {
    id: 'retainer',
    variant: 'yellow',
    tree: <YellowTree />,
    name: 'Retainer',
    desc: 'A dedicated designer on call, one task at a time, every month.',
    price: '₹35,000',
    priceNote: '/month · billed monthly.',
    features: [
      'First draft in 48 hours',
      'UI design & component updates',
      'Monthly strategy review call',
      'Unlimited revision cycles',
    ],
    meta: [
      { label: 'Length', val: 'Ongoing' },
      { label: 'Start', val: 'Next month' },
      { label: 'Tasks', val: 'One at a time' },
      { label: 'Slots left', val: '1 of 3' },
    ],
    cta: 'Book retainer',
    ctaStyle: 'yellow',
  },
]

export default function Plans() {
  const sectionRef = useRef(null)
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

  return (
    <section id="plans" className="plans" ref={sectionRef}>
      <div className="container">
        <div className="section-head reveal">
          <div className="section-head__left">
            <h2 className="section-h2">Plans</h2>
            <span className="section-count">02</span>
          </div>
          <span className="section-sub">Two options. Fixed scope, no hourly surprises.</span>
        </div>

        <div className="plans__grid">
          {plans.map((p, i) => (
            <div
              key={p.id}
              className={`plan-card plan-card--${p.variant} reveal`}
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              {/* Tree decoration */}
              <div className="plan-card__tree">{p.tree}</div>

              <div className="plan-card__name">{p.name}</div>
              <p className="plan-card__desc">{p.desc}</p>

              <div className="plan-card__price">
                {p.price}
                {p.id === 'retainer' && <span className="plan-card__unit">/mo</span>}
              </div>
              <p className="plan-card__price-note">{p.priceNote}</p>

              {/* Feature checklist */}
              <ul className="plan-card__features">
                {p.features.map(f => (
                  <li key={f} className="plan-feature">
                    <span className="plan-feature__check" aria-hidden="true">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              {/* Metadata */}
              <div className="plan-card__meta">
                {p.meta.map(m => (
                  <div key={m.label} className="plan-meta-item">
                    <span className="plan-meta-label">{m.label}</span>
                    <span className="plan-meta-val">{m.val}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <button
                className={`plan-card__cta plan-card__cta--${p.ctaStyle}`}
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                {p.cta}
              </button>
            </div>
          ))}
        </div>

        <p className="plans__note reveal">
          Print runs, additional assets and third-party licences billed at cost. &nbsp;
          <button
            className="plans__note-link"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Not sure which one fits? Ask me →
          </button>
        </p>
      </div>
    </section>
  )
}
