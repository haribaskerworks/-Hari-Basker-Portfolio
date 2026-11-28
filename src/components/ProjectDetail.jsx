import { useEffect } from 'react'
import { AVATARS } from '../profile'
import { PROJECTS } from '../data/projects'
import './ProjectDetail.css'

const STEP_AVATARS = [AVATARS.research, AVATARS.design, AVATARS.launch]

function CaseShowcaseMockup({ project }) {
  if (project.id === 'freelance-mobile') {
    return (
      <div className="case-mock case-mock--mobile" aria-hidden="true">
        <div className="case-phone">
          <div className="case-phone__notch" />
          <div className="case-phone__bar">
            <span>Client App UI</span>
            <span className="case-phone__pill">UX Study</span>
          </div>
          <div className="case-phone__balance">
            <span className="case-phone__lbl">Core Task Completion</span>
            <strong>3-Tap Flow</strong>
          </div>
          <div className="case-phone__quick">
            <span>Flows</span>
            <span>UI Kit</span>
            <span>Brand</span>
          </div>
          <div className="case-phone__row">
            <span>Figma Screens</span>
            <span className="case-phone__pos">Validated</span>
          </div>
          <div className="case-phone__row">
            <span>Poster &amp; Deck Assets</span>
            <span className="case-phone__pos">Delivered</span>
          </div>
        </div>

        <div className="case-phone case-phone--side">
          <div className="case-phone__bar">
            <span>Brand &amp; UI Craft</span>
          </div>
          <div className="case-meter">
            <div className="case-meter__head">
              <span>Mobile UX Flows</span>
              <span>Figma</span>
            </div>
            <div className="case-meter__track">
              <span style={{ width: '92%' }} />
            </div>
          </div>
          <div className="case-meter">
            <div className="case-meter__head">
              <span>Posters &amp; Decks</span>
              <span>Ps / Ai</span>
            </div>
            <div className="case-meter__track case-meter__track--green">
              <span style={{ width: '96%' }} />
            </div>
          </div>
          <div className="case-phone__cta">Clean Client Handoff ✓</div>
        </div>
      </div>
    )
  }

  if (project.id === 'neuronest-research') {
    return (
      <div className="case-mock case-mock--research" aria-hidden="true">
        <div className="case-board">
          <div className="case-board__head">
            <span className="case-board__dot" />
            <span>Neuronest AI · 4 Digital Products &amp; Scalable Design Systems</span>
            <span className="case-board__chip">Jan 2024 – Jun 2025</span>
          </div>

          <div className="case-board__cols">
            <div className="case-board__card">
              <span className="case-board__kicker">Shipped Suite</span>
              <strong>04 Apps</strong>
              <div className="case-bars">
                <span style={{ height: '62%' }} />
                <span style={{ height: '78%' }} />
                <span style={{ height: '86%' }} />
                <span className="is-hi" style={{ height: '96%' }} />
              </div>
            </div>

            <div className="case-board__card">
              <span className="case-board__kicker">Product Ecosystem Coverage</span>
              <ul className="case-notes">
                <li>Legal AI App — streamlined research &amp; case workflows</li>
                <li>Marketing &amp; AI CCTV Apps — intuitive operator interfaces</li>
                <li>Educational Institution Web — responsive UI &amp; design system</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="case-mock case-mock--web" aria-hidden="true">
      <div className="case-browser">
        <div className="case-browser__top">
          <div className="case-browser__dots">
            <span />
            <span />
            <span />
          </div>
          <div className="case-browser__url">kalyani-motors · product-design-research</div>
        </div>

        <div className="case-browser__grid">
          <div className="case-browser__panel">
            <span className="case-browser__tag">Automotive App Ecosystem</span>
            <h4>Kalyani Motors App Suite</h4>
            <div className="case-browser__specs">
              <div>
                <span>Customer</span>
                <strong>Super App</strong>
              </div>
              <div>
                <span>Operations</span>
                <strong>Dealer App</strong>
              </div>
              <div>
                <span>Inspection</span>
                <strong>True Value</strong>
              </div>
            </div>
          </div>

          <div className="case-browser__aside">
            <div className="case-browser__slot is-active">Kalyani Super App · Unified UX</div>
            <div className="case-browser__slot">Dealer App · Ops &amp; Interactions</div>
            <div className="case-browser__slot">True Value · Car Evaluation Flow</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ProjectDetail({ projectId, onBack, onSelectProject }) {
  const index = PROJECTS.findIndex((p) => p.id === projectId)
  const project = PROJECTS[index >= 0 ? index : 0]
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length]

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [projectId])

  return (
    <article className="case-page">
      <div className="case-page__inner container">
        {/* Back link matching reference "← All work" */}
        <button type="button" className="case-page__back" onClick={onBack}>
          <span className="case-page__back-arrow" aria-hidden="true">←</span>
          <span>All work</span>
        </button>

        {/* Reference Hero Title & Subtitle */}
        <header className="case-page__header">
          <div className="case-page__title-row">
            {project.logo && (
              <span className="case-page__logo-wrap">
                <img src={project.logo} alt={project.client} className="case-page__logo" />
              </span>
            )}
            <h1 className="case-page__title">{project.title}</h1>
          </div>

          <p className="case-page__lead">{project.headline}</p>

          {/* 4-Column Top-Ruled Metadata Strip */}
          <div className="case-meta-grid" aria-label="Project metadata">
            <div className="case-meta-item">
              <span className="case-meta-item__label">CLIENT</span>
              <span className="case-meta-item__val">{project.client}</span>
            </div>
            <div className="case-meta-item">
              <span className="case-meta-item__label">ROLE</span>
              <span className="case-meta-item__val">{project.role}</span>
            </div>
            <div className="case-meta-item">
              <span className="case-meta-item__label">YEAR</span>
              <span className="case-meta-item__val">{project.year}</span>
            </div>
            <div className="case-meta-item">
              <span className="case-meta-item__label">TYPE</span>
              <span className="case-meta-item__val">{project.type}</span>
            </div>
          </div>
        </header>

        {/* Large Showcase Stage Preview */}
        <div className="case-hero-stage" style={{ '--proj-bg': project.bg }}>
          <CaseShowcaseMockup project={project} />
        </div>

        {/* Key Impact Metrics Strip */}
        <section className="case-stats" aria-label="Measured outcomes">
          {project.caseStudy.stats.map((s) => (
            <div className="case-stat-card" key={s.label}>
              <strong className="case-stat-card__val">{s.value}</strong>
              <span className="case-stat-card__label">{s.label}</span>
            </div>
          ))}
        </section>

        {/* Narrative Overview + Challenge / Solution */}
        <section className="case-narrative">
          <div className="case-narrative__col">
            <span className="case-kicker">01 · Overview</span>
            <h2 className="case-h2">Turning friction into clarity.</h2>
            <p className="case-body">{project.caseStudy.overview}</p>
          </div>

          <div className="case-narrative__cards">
            <div className="case-note">
              <div className="case-note__head">
                <img src={AVATARS.question} alt="" className="case-badge-avatar" aria-hidden="true" />
                <span className="case-note__tag">The Challenge</span>
              </div>
              <p>{project.caseStudy.challenge}</p>
            </div>
            <div className="case-note">
              <div className="case-note__head">
                <img src={AVATARS.idea} alt="" className="case-badge-avatar" aria-hidden="true" />
                <span className="case-note__tag">The Approach</span>
              </div>
              <p>{project.caseStudy.solution}</p>
            </div>
          </div>
        </section>

        {/* Craft Process Steps + Deliverables */}
        <section className="case-process">
          <div className="case-process__head">
            <span className="case-kicker">02 · Research, UI &amp; AI Process</span>
            <h2 className="case-h2">How it came together</h2>
          </div>

          <div className="case-process__grid">
            {project.caseStudy.process.map((step, idx) => (
              <div className="case-step" key={step.step}>
                <div className="case-step__head">
                  <img
                    src={STEP_AVATARS[idx % STEP_AVATARS.length]}
                    alt=""
                    className="case-badge-avatar"
                    aria-hidden="true"
                  />
                  <h3 className="case-step__title">{step.step}</h3>
                </div>
                <p className="case-step__desc">{step.detail}</p>
              </div>
            ))}
          </div>

          <div className="case-deliverables">
            <span className="case-deliverables__label">Deliverables</span>
            <div className="case-deliverables__list">
              {project.deliverables.map((d) => (
                <span className="case-chip" key={d}>{d}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Next Project Footer Switcher */}
        <footer className="case-next">
          <button type="button" className="case-next__back btn-light" onClick={onBack}>
            ← Back to All work
          </button>

          <button
            type="button"
            className="case-next__card"
            data-cursor-view="View Project"
            onClick={() => onSelectProject(nextProject.id)}
          >
            <div className="case-next__meta">
              <span className="case-next__kicker">Next project · {nextProject.category}</span>
              <strong className="case-next__title">{nextProject.title}</strong>
            </div>
            <span className="case-next__arrow" aria-hidden="true">→</span>
          </button>
        </footer>
      </div>
    </article>
  )
}
