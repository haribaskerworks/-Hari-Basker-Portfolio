import { useEffect } from 'react'
import { AVATARS, PROFILE, RESUME } from '../profile'
import './ResumeModal.css'

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="resume-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="resume-modal">
        {/* Top Action Bar */}
        <header className="resume-modal__bar">
          <div className="resume-modal__bar-left">
            <img src={AVATARS.launch} alt="" className="resume-modal__thumb" aria-hidden="true" />
            <div>
              <h2 id="resume-modal-title" className="resume-modal__bar-title">
                {PROFILE.fullName} — ATS Resume
              </h2>
              <span className="resume-modal__bar-sub">{PROFILE.role}</span>
            </div>
          </div>

          <div className="resume-modal__actions">
            <a
              href="/Hari-Basker-Resume.pdf"
              download="Hari-Basker-Resume.pdf"
              className="btn-dark resume-modal__dl"
            >
              Download PDF ↓
            </a>
            <button
              type="button"
              className="btn-light resume-modal__print"
              onClick={() => window.print()}
            >
              Print
            </button>
            <button
              type="button"
              className="resume-modal__close"
              onClick={onClose}
              aria-label="Close resume"
            >
              ✕
            </button>
          </div>
        </header>

        {/* Single-Column ATS-Friendly Resume Paper */}
        <div className="resume-sheet">
          <div className="resume-ats-head">
            <h3 className="resume-ats-name">{PROFILE.fullName}</h3>
            <p className="resume-ats-role">{PROFILE.role}</p>
            <div className="resume-ats-links">
              <span>{PROFILE.location}</span>
              <span aria-hidden="true">|</span>
              <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
              <span aria-hidden="true">|</span>
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            </div>
            <div className="resume-ats-links">
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                LinkedIn: {PROFILE.linkedinLabel}
              </a>
              <span aria-hidden="true">|</span>
              <a href={PROFILE.behance} target="_blank" rel="noreferrer">
                Behance: {PROFILE.behanceLabel}
              </a>
            </div>
          </div>

          <section className="resume-ats-sec">
            <h4 className="resume-ats-h4">PROFESSIONAL SUMMARY</h4>
            <p className="resume-ats-p">{RESUME.summary}</p>
          </section>

          <section className="resume-ats-sec">
            <h4 className="resume-ats-h4">PROFESSIONAL EXPERIENCE</h4>
            <div className="resume-ats-jobs">
              {RESUME.experience.map((job) => (
                <article className="resume-ats-job" key={job.company}>
                  <div className="resume-ats-job__top">
                    <strong>{job.company}</strong>
                    <span>{job.period}</span>
                  </div>
                  <div className="resume-ats-job__role">{job.role}</div>
                  <ul className="resume-ats-list">
                    {job.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="resume-ats-sec">
            <h4 className="resume-ats-h4">EDUCATION</h4>
            <div className="resume-ats-edu">
              {RESUME.education.map((item) => (
                <div className="resume-ats-edu__row" key={`${item.org}-${item.year}`}>
                  <span>
                    <strong>{item.title}</strong> — {item.org}
                  </span>
                  <span className="resume-ats-edu__yr">{item.year}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="resume-ats-sec">
            <h4 className="resume-ats-h4">TECHNICAL SKILLS</h4>
            <div className="resume-ats-skills">
              {RESUME.skills.map((row) => (
                <div className="resume-ats-skill" key={row.group}>
                  <strong>{row.group}:</strong> <span>{row.items}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
