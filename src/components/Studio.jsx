import { useEffect, useRef } from 'react'
import { PROFILE } from '../profile'
import './Studio.css'

const bentoCards = [
  {
    slot: 'lavender',
    num: '50+',
    tags: ['Mobile', 'Web', 'SaaS'],
    main: 'Projects delivered',
    sub: '5 years of shipping digital products.',
  },
  {
    slot: 'yellow',
    num: '30+',
    tags: null,
    main: 'Happy clients',
    sub: '20 came back for a second project.',
  },
  {
    slot: 'sky',
    num: '5',
    tags: ['UI', 'UX', 'Research'],
    main: 'Years of practice',
    sub: 'Crafting intuitive digital experiences.',
  },
  {
    slot: 'pink',
    num: '10+',
    tags: ['Figma', 'Protopie', 'Framer'],
    main: 'Design systems built',
    sub: 'Scalable foundations that teams love.',
  },
]

export default function Studio() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.reveal') ?? []
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) }
        })
      },
      { threshold: 0.08 }
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="studio" className="studio" ref={sectionRef}>
      <div className="container">
        {/* ── Bento metrics grid ── */}
        <div className="studio__bento reveal">

          {/* Lavender — projects */}
          <div className="studio__card studio__card--lavender">
            <div className="studio__card-num">{bentoCards[0].num}</div>
            <div className="studio__card-tags">
              {bentoCards[0].tags.map(t => (
                <span key={t} className="studio__tag">{t}</span>
              ))}
            </div>
            <div className="studio__card-label">{bentoCards[0].main}</div>
            <div className="studio__card-sub">{bentoCards[0].sub}</div>
            <div className="studio__card-chart" aria-hidden="true">
              {[3,5,4,6,7,8,9].map((h,i)=>(
                <div key={i} className="chart-bar" style={{'--h': `${h*8}%`}} />
              ))}
            </div>
          </div>

          {/* Yellow — clients */}
          <div className="studio__card studio__card--yellow">
            <div className="studio__card-num">{bentoCards[1].num}</div>
            <div className="studio__card-logo-row" aria-hidden="true">
              {[...Array(5)].map((_,i) => (
                <div key={i} className="studio__logo-ph" />
              ))}
            </div>
            <div className="studio__card-label">{bentoCards[1].main}</div>
            <div className="studio__card-sub">{bentoCards[1].sub}</div>
          </div>

          {/* Dark — bio */}
          <div className="studio__card studio__card--dark">
            <div className="studio__dark-title">One designer,<br/>many solutions.</div>
            <p className="studio__dark-bio">
              Based in {PROFILE.city} since 2020. Developers, AI engineers and
              motion designers join when a project needs them.
            </p>
            <div className="studio__dark-me">
              <img className="studio__dark-avatar" src={PROFILE.avatar} alt="" aria-hidden="true" />
              <div>
                <div className="studio__dark-name">{PROFILE.name}</div>
                <div className="studio__dark-role">{PROFILE.role} &amp; Founder</div>
              </div>
            </div>
            <button
              className="studio__dark-btn"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior:'smooth' })}
            >
              Work with me
            </button>
          </div>

          {/* Sky — years */}
          <div className="studio__card studio__card--sky">
            <div className="studio__card-num">{bentoCards[2].num}+</div>
            <div className="studio__card-tags">
              {bentoCards[2].tags.map(t => (
                <span key={t} className="studio__tag">{t}</span>
              ))}
            </div>
            <div className="studio__card-label">{bentoCards[2].main}</div>
            <div className="studio__card-sub">{bentoCards[2].sub}</div>
          </div>

          {/* Pink — design systems */}
          <div className="studio__card studio__card--pink">
            <div className="studio__card-num">{bentoCards[3].num}</div>
            <div className="studio__card-tags">
              {bentoCards[3].tags.map(t => (
                <span key={t} className="studio__tag">{t}</span>
              ))}
            </div>
            <div className="studio__card-label">{bentoCards[3].main}</div>
            <div className="studio__card-sub">{bentoCards[3].sub}</div>
          </div>

        </div>
      </div>
    </section>
  )
}
