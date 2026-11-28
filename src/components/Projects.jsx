import { useEffect, useRef } from 'react'
import { PROJECTS } from '../data/projects'
import './Projects.css'

function FrostedFolderArt({ project, mini = false }) {
  return (
    <div className={`hang-art hang-art--${project.slot}${mini ? ' hang-art--mini' : ''}`} aria-hidden="true">
      <div className={`hang-folder${mini ? ' hang-folder--mini' : ''}`}>
        <div className="hang-folder__back" />

        <div className="hang-folder__papers">
          {/* Left peeking document sheet */}
          <div className="hang-folder__sheet hang-folder__sheet--left">
            <span className="hang-sheet__title-line" />
            <span className="hang-sheet__line" />
            <span className="hang-sheet__line hang-sheet__line--mid" />
            <span className="hang-sheet__line hang-sheet__line--short" />
          </div>

          {/* Center document sheet */}
          <div className="hang-folder__sheet hang-folder__sheet--mid">
            <div className="hang-sheet__top">
              {project.logo ? (
                <img src={project.logo} alt="" className="hang-sheet__logo" />
              ) : (
                <span className="hang-sheet__dot" />
              )}
              <span className="hang-sheet__bar" />
            </div>
            <span className="hang-sheet__line" />
            <span className="hang-sheet__line hang-sheet__line--mid" />
            <span className="hang-sheet__line" />
            <span className="hang-sheet__line hang-sheet__line--short" />
          </div>

          {/* Right peeking document sheet */}
          <div className="hang-folder__sheet hang-folder__sheet--right">
            <span className="hang-sheet__title-line hang-sheet__title-line--short" />
            <span className="hang-sheet__line" />
            <span className="hang-sheet__line hang-sheet__line--short" />
          </div>
        </div>

        {/* Smoked frosted glass pocket with curved center notch */}
        <div className="hang-folder__front">
          <span className="hang-folder__front-sheen" />
        </div>
      </div>
    </div>
  )
}

function MiniQrMatrix() {
  return (
    <svg className="hang-card__qr" width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="2.2" />
      <rect x="5.5" y="5.5" width="3" height="3" fill="currentColor" />
      <rect x="20" y="2" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="2.2" />
      <rect x="23.5" y="5.5" width="3" height="3" fill="currentColor" />
      <rect x="2" y="20" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="2.2" />
      <rect x="5.5" y="23.5" width="3" height="3" fill="currentColor" />
      <rect x="15" y="4" width="2.5" height="2.5" fill="currentColor" />
      <rect x="15" y="10" width="2.5" height="5" fill="currentColor" />
      <rect x="20" y="15" width="5" height="2.5" fill="currentColor" />
      <rect x="26" y="18" width="3.5" height="3.5" fill="currentColor" />
      <rect x="16" y="20" width="6" height="3" fill="currentColor" />
      <rect x="20" y="26" width="4" height="4" fill="currentColor" />
      <rect x="26.5" y="25" width="3.5" height="5" fill="currentColor" />
    </svg>
  )
}

const hangConfig = [
  { cordTop: 26, restTilt: '-1.8deg', swayDelay: '0s' },
  { cordTop: 38, restTilt: '1.2deg', swayDelay: '-1.6s' },
  { cordTop: 26, restTilt: '-1.4deg', swayDelay: '-0.8s' },
]

export default function Projects({ onOpenProject }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.reveal') ?? []
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            obs.unobserve(e.target)
          }
        })
      },
      { threshold: 0.08 }
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="projects" className="my-projects" ref={sectionRef}>
      <svg className="hang-svg-defs" width="0" height="0" aria-hidden="true">
        <defs>
          <clipPath id="hang-folder-flap" clipPathUnits="objectBoundingBox">
            <path d="M 0 0.24 C 0 0.13 0.05 0.06 0.14 0.06 L 0.41 0.06 C 0.48 0.06 0.52 0.12 0.56 0.19 C 0.60 0.26 0.65 0.30 0.72 0.30 L 0.90 0.30 C 0.965 0.30 1 0.35 1 0.44 L 1 0.89 C 1 0.96 0.95 1 0.88 1 L 0.12 1 C 0.05 1 0 0.96 0 0.89 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="container">
        <div className="section-head reveal">
          <div className="section-head__left">
            <h2 className="section-h2">My Projects</h2>
            <span className="section-count">03</span>
          </div>
          <span className="section-sub">
            Hover any card to rotate · Click to open full project case study.
          </span>
        </div>

        {/* Hanging Lanyard Card Stage */}
        <div className="hang-stage reveal" style={{ transitionDelay: '0.08s' }}>
          <svg
            className="hang-stage__wire"
            viewBox="0 0 1200 72"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M -10 14 Q 600 62 1210 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </svg>

          <div className="hang-grid">
            {PROJECTS.map((p, i) => {
              const cfg = hangConfig[i] || hangConfig[0]
              return (
                <button
                  key={p.id}
                  type="button"
                  className={`hang-card__slot hang-card__slot--${p.slot}`}
                  style={{
                    '--cord-top': `${cfg.cordTop}px`,
                    '--rest-tilt': cfg.restTilt,
                    '--sway-delay': cfg.swayDelay,
                  }}
                  data-cursor-view="View Project"
                  aria-label={`View ${p.title} (${p.category}) project`}
                  onClick={() => onOpenProject?.(p.id)}
                >
                  {/* Vertical metal cord + ring clamping to curved wire */}
                  <span className="hang-card__rig" aria-hidden="true">
                    <span className="hang-card__ring" />
                    <span className="hang-card__cord" />
                    <span className="hang-card__clasp" />
                  </span>

                  {/* Swinging pendulum shell wrapping non-shrinking 3D flipper */}
                  <span className="hang-card__swing">
                    <span className="hang-card__inner">
                      {/* ── FRONT FACE (with matching frosted folder graphic) ── */}
                      <span className="hang-card__face hang-card__face--front">
                        <span className="hang-card__punch" aria-hidden="true" />
                        <span className="hang-card__holo" aria-hidden="true" />

                        <span className="hang-card__meta-top">
                          <span className="hang-card__tag-txt">PROJECT · {p.category.toUpperCase()}</span>
                          <span className="hang-card__num">#{p.num}</span>
                        </span>

                        <span className="hang-card__visual">
                          <FrostedFolderArt project={p} />
                        </span>

                        <span className="hang-card__info">
                          <span className="hang-card__title">{p.title}</span>
                          <span className="hang-card__role">{p.subtitle}</span>
                        </span>

                        <span className="hang-card__foot">
                          <span className="hang-card__cta-txt">VIEW PROJECT ↗</span>
                          <span className="hang-card__year-pill">{p.year}</span>
                        </span>
                      </span>

                      {/* ── BACK FACE (revealed when rotated 180deg on hover, with mini folder fan-out) ── */}
                      <span className="hang-card__face hang-card__face--back">
                        <span className="hang-card__punch" aria-hidden="true" />
                        <span className="hang-card__holo" aria-hidden="true" />

                        <span className="hang-card__meta-top">
                          <span className="hang-card__tag-txt">{p.category.toUpperCase()} · #{p.num}</span>
                          <span className="hang-card__num">BACK</span>
                        </span>

                        <span className="hang-back__head">
                          <span className="hang-back__folder-mini" aria-hidden="true">
                            <FrostedFolderArt project={p} mini />
                          </span>
                          <span className="hang-back__titles">
                            <span className="hang-back__title">{p.title}</span>
                            <span className="hang-back__sub">{p.type}</span>
                          </span>
                        </span>

                        <span className="hang-back__divider" />

                        <span className="hang-back__block">
                          <span className="hang-back__label">OUTCOMES</span>
                          <span className="hang-back__list">
                            {p.metrics.slice(0, 2).map((m) => (
                              <span key={m} className="hang-back__item">• {m}</span>
                            ))}
                          </span>
                        </span>

                        <span className="hang-back__block">
                          <span className="hang-back__label">SUMMARY</span>
                          <span className="hang-back__desc">{p.description}</span>
                        </span>

                        <span className="hang-back__bottom">
                          <span className="hang-back__cta">
                            <span className="hang-back__cta-kicker">CASE STUDY</span>
                            <span className="hang-back__cta-main">View Project ↗</span>
                          </span>
                          <MiniQrMatrix />
                        </span>
                      </span>
                    </span>
                  </span>
                </button>
              )
            })}
          </div>

          {/* Quiet architectural footer line matching video */}
          <div className="hang-stage__footer" aria-hidden="true">
            <span>THE CRAFT MAKES THE PRODUCT</span>
            <span>HOVER TO ROTATE · CLICK TO VIEW PROJECT</span>
          </div>
        </div>
      </div>
    </section>
  )
}
