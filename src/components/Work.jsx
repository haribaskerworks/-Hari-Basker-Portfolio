import { useEffect, useRef, useState } from 'react'
import { AVATARS, PROFILE } from '../profile'
import './Work.css'

const thumbPreviews = [
  {
    id: 'freelance',
    tag: 'Mobile',
    bg: 'radial-gradient(circle at 35% 30%, #facc15 0%, #ca8a04 52%, #422006 100%)',
  },
  {
    id: 'neuronest',
    tag: '4 AI Apps',
    bg: 'radial-gradient(circle at 35% 35%, #38bdf8 0%, #0284c7 55%, #0c4a6e 100%)',
  },
  {
    id: 'kalyani',
    tag: 'Super App',
    bg: 'radial-gradient(circle at 30% 35%, #7f5de8 0%, #4c1d95 55%, #160c2e 100%)',
  },
]

function ToolIcon({ id }) {
  switch (id) {
    case 'figma':
      return (
        <span className="stack-icon stack-icon--light">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M8.5 2h3.5v6.5H8.5a3.25 3.25 0 1 1 0-6.5z" fill="#F24E1E" />
            <path d="M12 2h3.5a3.25 3.25 0 1 1 0 6.5H12V2z" fill="#FF7262" />
            <path d="M12 11.75a3.25 3.25 0 1 1 6.5 0 3.25 3.25 0 0 1-6.5 0z" fill="#1ABCFE" />
            <path d="M5.25 18.25A3.25 3.25 0 0 1 8.5 15H12v3.25a3.25 3.25 0 1 1-6.75 0z" fill="#0ACF83" />
            <path d="M5.25 11.75A3.25 3.25 0 0 1 8.5 8.5H12V15H8.5a3.25 3.25 0 0 1-3.25-3.25z" fill="#A259FF" />
          </svg>
        </span>
      )
    case 'framer':
      return (
        <span className="stack-icon stack-icon--dark">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M4 2h16v7h-8l8 7H4v-7h8L4 2zm0 14h8v6l-8-6z" />
          </svg>
        </span>
      )
    case 'claude':
      return (
        <span className="stack-icon stack-icon--claude">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M12 3v18M4.5 7.5l15 9M19.5 7.5l-15 9" />
          </svg>
        </span>
      )
    case 'chatgpt':
      return (
        <span className="stack-icon stack-icon--chatgpt">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 3a4.5 4.5 0 0 1 4.5 4.5v1.5M20.2 8.5a4.5 4.5 0 0 1-1.7 6.1l-1.3.8M18.5 17.5a4.5 4.5 0 0 1-6.1 1.7l-1.3-.8M12 21a4.5 4.5 0 0 1-4.5-4.5V15M3.8 15.5a4.5 4.5 0 0 1 1.7-6.1l1.3-.8M5.5 6.5a4.5 4.5 0 0 1 6.1-1.7l1.3.8" />
          </svg>
        </span>
      )
    case 'antigravity':
      return (
        <span className="stack-icon stack-icon--antigravity">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3L4.5 20h3.2l1.6-4h5.4l1.6 4h3.2L12 3z" />
            <path d="M10.2 13l1.8-4.6L13.8 13" />
          </svg>
        </span>
      )
    case 'photoshop':
      return <span className="stack-icon stack-icon--photoshop" aria-hidden="true">Ps</span>
    case 'illustrator':
      return <span className="stack-icon stack-icon--illustrator" aria-hidden="true">Ai</span>
    default:
      return null
  }
}

const stackTools = [
  { id: 'figma', name: 'Figma', sub: 'UI/UX & Systems' },
  { id: 'framer', name: 'Framer', sub: 'Interactive Sites' },
  { id: 'photoshop', name: 'Photoshop', sub: 'Visuals & Retouch' },
  { id: 'illustrator', name: 'Illustrator', sub: 'Vectors & Icons' },
  { id: 'claude', name: 'Claude', sub: 'AI Design & Flows' },
  { id: 'chatgpt', name: 'ChatGPT', sub: 'AI Ideation & UX' },
  { id: 'antigravity', name: 'Antigravity', sub: 'Agentic AI Coding' },
]

const experiences = [
  {
    role: 'UI/UX & Product Designer',
    label: 'Company',
    org: 'Kalyani Motors',
    year: 'Dec 2025 – Present',
    logo: '/logos/kalyani-motors.jpg',
  },
  {
    role: 'UX Designer',
    label: 'Type',
    org: 'Freelance',
    year: 'Aug – Nov 2025',
  },
  {
    role: 'UI/UX & Product Designer',
    label: 'Company',
    org: 'Neuronest AI',
    year: 'Jan 2024 – Jun 2025',
    logo: '/logos/neuronest-ai.png',
  },
  {
    role: 'Graphic Designer',
    label: 'Type',
    org: 'Freelance',
    year: 'Sep 2023',
  },
]

function ExperienceCard({ exp, className = '', style }) {
  return (
    <div className={`exp-card${className ? ` ${className}` : ''}`} style={style}>
      <div className="exp-card__top">
        {exp.logo ? (
          <span className="exp-card__logo-wrap">
            <img src={exp.logo} alt={exp.org} className="exp-card__logo" />
          </span>
        ) : (
          <span className="exp-card__logo-wrap exp-card__logo-wrap--freelance" aria-hidden="true">
            <svg viewBox="0 0 18 18" width="14" height="14" fill="none">
              <rect x="2.5" y="5" width="13" height="9.5" rx="2.2" stroke="currentColor" strokeWidth="1.5" />
              <path d="M6.5 5V3.8A1.3 1.3 0 0 1 7.8 2.5h2.4a1.3 1.3 0 0 1 1.3 1.3V5" stroke="currentColor" strokeWidth="1.5" />
              <path d="M2.5 9.2h13" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          </span>
        )}
        <div className="exp-card__org">{exp.org}</div>
      </div>

      <div className="exp-card__bottom">
        <div className="exp-card__role">{exp.role}</div>
        <span className="exp-card__year">{exp.year}</span>
      </div>
    </div>
  )
}

const marqueeItems = [
  'ABOUT HARI BASKER',
  'ABOUT HARI BASKER',
  'ABOUT HARI BASKER',
  'ABOUT HARI BASKER',
]

// character-intro.mp4 (3.92s @ 24fps):
// 0.00–0.72s: calm laptop typing loop; 0.90–2.88s: looks up, waves & says "Hi"
const VIDEO_IDLE_END = 0.72
const VIDEO_WAVE_START = 0.9
const VIDEO_WAVE_END = 2.88

export default function Work() {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const videoModeRef = useRef('idle')
  const hoveredRef = useRef(false)
  const [isIntroHovered, setIsIntroHovered] = useState(false)
  const [expExpanded, setExpExpanded] = useState(false)
  const [expHovered, setExpHovered] = useState(false)
  const expHoverTimerRef = useRef(null)
  const isExpOpen = expExpanded || expHovered

  const openExpHover = () => {
    if (expHoverTimerRef.current) {
      clearTimeout(expHoverTimerRef.current)
      expHoverTimerRef.current = null
    }
    setExpHovered(true)
  }

  const closeExpHover = () => {
    if (expHoverTimerRef.current) clearTimeout(expHoverTimerRef.current)
    expHoverTimerRef.current = setTimeout(() => setExpHovered(false), 120)
  }

  useEffect(() => () => {
    if (expHoverTimerRef.current) clearTimeout(expHoverTimerRef.current)
  }, [])
  const [theme, setTheme] = useState(
    () => (typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme')) || 'light'
  )
  const videoSrc = theme === 'dark' ? '/character-intro-dark.mp4' : '/character-intro.mp4'
  const loadedSrcRef = useRef(videoSrc)

  useEffect(() => {
    const root = document.documentElement
    const syncTheme = () => setTheme(root.getAttribute('data-theme') || 'light')
    syncTheme()
    const obs = new MutationObserver(syncTheme)
    obs.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
    return () => obs.disconnect()
  }, [])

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
      { threshold: 0.1 }
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (loadedSrcRef.current !== videoSrc) {
      loadedSrcRef.current = videoSrc
      videoModeRef.current = 'idle'
      video.muted = true
      video.playbackRate = 0.85
      video.load()
      video.play().catch(() => {})
    }

    let rafId = null

    const tick = () => {
      if (!video.paused && video.readyState >= 2) {
        if (videoModeRef.current === 'idle') {
          if (video.playbackRate !== 0.85) video.playbackRate = 0.85
          if (!video.muted) video.muted = true
          if (video.currentTime >= VIDEO_IDLE_END) {
            video.currentTime = 0
          }
        } else if (videoModeRef.current === 'greeting') {
          if (video.playbackRate !== 1) video.playbackRate = 1
          if (video.currentTime >= VIDEO_WAVE_END) {
            videoModeRef.current = 'idle'
            video.muted = true
            video.playbackRate = 0.85
            video.currentTime = 0
          }
        }
      }
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [videoSrc])

  const startGreeting = (allowSound) => {
    const video = videoRef.current
    if (!video) return
    videoModeRef.current = 'greeting'
    if (allowSound) {
      video.muted = false
    }
    video.playbackRate = 1
    try {
      video.currentTime = VIDEO_WAVE_START
    } catch {
      // Ignore seek before metadata finishes loading
    }
    video.play().catch(() => {
      video.muted = true
      video.play().catch(() => {})
    })
  }

  const handleIntroEnter = () => {
    hoveredRef.current = true
    setIsIntroHovered(true)
    const canPlayAudio =
      typeof navigator !== 'undefined' && Boolean(navigator.userActivation?.hasBeenActive)
    startGreeting(canPlayAudio)
  }

  const handleIntroLeave = () => {
    hoveredRef.current = false
    setIsIntroHovered(false)
    videoModeRef.current = 'idle'
    const video = videoRef.current
    if (!video) return
    video.muted = true
    video.playbackRate = 0.85
    if (video.currentTime > VIDEO_IDLE_END) {
      try {
        video.currentTime = 0
      } catch {
        // Ignore seek before metadata finishes loading
      }
    }
  }

  const handleIntroClick = () => {
    setIsIntroHovered(true)
    startGreeting(true)
  }

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="work" className="work" ref={sectionRef}>
      <div className="container">
        {/* ── Editorial two-tone statement (placed directly above About Hari Basker) ── */}
        <div className="about-statement reveal">
          <div className="about-statement__wrap">
            <p className="about-statement__text">
              <span className="ink">{PROFILE.name}</span>
              <span className="gray"> solves </span>
              <span className="ink">business &amp; UX problems</span>
              <span className="gray"> in {PROFILE.city} with user research, UI craft &amp; </span>
              <span className="ink">AI tools</span>
              <span className="gray">.</span>
            </p>

            {/* Floating Figma-style collaborator cursors positioned clear of key words */}
            <div className="about-statement__cursors" aria-hidden="true">
              <div className="collab-cursor collab-cursor--lavender">
                <svg className="collab-cursor__arrow" width="12" height="14" viewBox="0 0 12 14" fill="none">
                  <path d="M1.2 1L10.8 6.8L5.8 8.1L3.7 12.6L1.2 1Z" fill="currentColor" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
                </svg>
                <span className="collab-cursor__pill">
                  <img src={AVATARS.design} alt="" className="collab-cursor__avatar" />
                  <span>Hari</span>
                </span>
              </div>

              <div className="collab-cursor collab-cursor--yellow">
                <svg className="collab-cursor__arrow" width="12" height="14" viewBox="0 0 12 14" fill="none">
                  <path d="M1.2 1L10.8 6.8L5.8 8.1L3.7 12.6L1.2 1Z" fill="currentColor" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
                </svg>
                <span className="collab-cursor__pill">
                  <span className="collab-cursor__emoji">👩‍🎨</span>
                  <span>Asha</span>
                </span>
              </div>

              <div className="collab-cursor collab-cursor--pink">
                <svg className="collab-cursor__arrow" width="12" height="14" viewBox="0 0 12 14" fill="none">
                  <path d="M1.2 1L10.8 6.8L5.8 8.1L3.7 12.6L1.2 1Z" fill="currentColor" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
                </svg>
                <span className="collab-cursor__pill">
                  <span className="collab-cursor__emoji">🧑‍💻</span>
                  <span>Dev</span>
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="about-statement__btn"
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <img src={AVATARS.idea} alt="" className="about-statement__avatar" aria-hidden="true" />
            Watch my story ↗
          </button>
        </div>

        <div className="work-showcase reveal">
          {/* ── Left Rail: My Experience (Hover-Expand Stacked Card Deck) ── */}
          <aside
            className="work-rail work-rail--left"
            aria-label="My Experience"
            onPointerEnter={(e) => {
              if (e.pointerType !== 'touch') openExpHover()
            }}
            onPointerLeave={(e) => {
              if (e.pointerType !== 'touch') closeExpHover()
            }}
          >
            <div className="work-rail__head work-rail__head--exp">
              <span>My Experience</span>
              <span className="work-rail__count">0{experiences.length}</span>
              <span className="corner-dot corner-dot--bl" aria-hidden="true" />
              <span className="corner-dot corner-dot--br" aria-hidden="true" />
            </div>

            <div className="work-rail__viewport work-rail__viewport--exp">
              <div className={`exp-deck${isExpOpen ? ' is-expanded' : ''}`}>
                <div className="exp-deck__lead">
                  <ExperienceCard exp={experiences[0]} className="exp-card--front" />

                  {/* Stacked paper card edges peeking behind front card when collapsed */}
                  <div className="exp-deck__back-layers" aria-hidden="true">
                    <div className="exp-deck__back exp-deck__back--1" />
                    <div className="exp-deck__back exp-deck__back--2" />
                    <div className="exp-deck__back exp-deck__back--3" />
                  </div>
                </div>

                <div className="exp-deck__extras" aria-hidden={!isExpOpen}>
                  <div className="exp-deck__extras-inner">
                    {experiences.slice(1).map((exp, idx) => (
                      <ExperienceCard
                        key={`${exp.role}-${exp.year}`}
                        exp={exp}
                        className="exp-card--sub"
                        style={{ '--exp-i': idx }}
                      />
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  className="exp-deck__toggle"
                  onClick={() => setExpExpanded((v) => !v)}
                  aria-expanded={isExpOpen}
                >
                  <span>{expExpanded ? 'Show less' : isExpOpen ? 'Pin open' : 'Show all'}</span>
                  <span className="exp-deck__chevron" aria-hidden="true">
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M4 6l4 4 4-4"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>
              </div>
            </div>
          </aside>

          {/* ── Center Stage: About Hari Basker + Whole Character Video ── */}
          <div className="work-center">
            <div className="work-center__top">
              <h2 className="section-h2">About {PROFILE.name}</h2>
              <span className="work-center__sub">
                UX Research · UI Design · Powered by AI Tools
              </span>
            </div>

            <div
              className={`work-intro-stage work-intro-stage--full${isIntroHovered ? ' is-hovered' : ''}`}
              onPointerEnter={(e) => {
                if (e.pointerType !== 'touch') handleIntroEnter()
              }}
              onPointerLeave={(e) => {
                if (e.pointerType !== 'touch') handleIntroLeave()
              }}
            >
              <div className="work-intro-mask">
                <video
                  ref={videoRef}
                  className="work-intro-video"
                  src={videoSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  aria-label="Hari Basker working on laptop and waving hello on hover"
                />
              </div>
              <button
                type="button"
                className="work-intro-trigger"
                aria-label="Say hi and introduce Hari Basker"
                onClick={handleIntroClick}
                onFocus={(e) => {
                  if (!hoveredRef.current && e.currentTarget.matches(':focus-visible')) {
                    handleIntroEnter()
                  }
                }}
                onBlur={() => {
                  if (!hoveredRef.current) handleIntroLeave()
                }}
              />
              <div className="work-intro-bubble" aria-hidden="true">
                Let Me Introduce Myself
              </div>
            </div>
          </div>

          {/* ── Right Rail: My Tools ── */}
          <aside className="work-rail work-rail--right" aria-label="My Tools">
            <div className="work-rail__head">
              <span>My Tools &amp; AI</span>
              <span className="corner-dot corner-dot--bl" aria-hidden="true" />
              <span className="corner-dot corner-dot--br" aria-hidden="true" />
            </div>
            <div className="work-rail__viewport">
              <div className="work-rail__track">
                {[0, 1].map((dup) => (
                  <div className="work-rail__group" key={dup} aria-hidden={dup === 1}>
                    {[0, 1].map((sub) =>
                      stackTools.map((tool) => (
                        <div className="stack-item" key={`${dup}-${sub}-${tool.id}`}>
                          <ToolIcon id={tool.id} />
                          <div className="stack-item__meta">
                            <div className="stack-item__name">{tool.name}</div>
                            <div className="stack-item__sub">{tool.sub}</div>
                          </div>
                          <span className="corner-dot corner-dot--bl" aria-hidden="true" />
                          <span className="corner-dot corner-dot--br" aria-hidden="true" />
                        </div>
                      ))
                    )}
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* ── Bottom Seamless Horizontal Marquee Strip ── */}
        <div className="work-marquee" aria-hidden="true">
          <div className="work-marquee__track">
            {[0, 1].map((dup) => (
              <div className="work-marquee__group" key={dup}>
                {marqueeItems.map((label, idx) => (
                  <div className="work-marquee__unit" key={`${dup}-${idx}`}>
                    <span className="work-marquee__word">{label}</span>
                    <span className="work-marquee__sub">
                      <span>ui/ux &amp;</span>
                      <span>ai design</span>
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ── Expanding All Work Pill ── */}
        <div className="work__all reveal" style={{ transitionDelay: '0.2s' }}>
          <button
            type="button"
            className="work__all-pill"
            onClick={scrollToProjects}
            data-cursor-view="Open"
            data-cursor-variant="open"
          >
            <span className="work__all-label">All work</span>
            <span className="work__all-thumbs" aria-hidden="true">
              {thumbPreviews.map((t, i) => (
                <span
                  key={t.id}
                  className={`work__all-thumb${i === 0 ? ' work__all-thumb--lead' : ''}`}
                  style={{ '--thumb-bg': t.bg, '--i': i }}
                >
                  <span className="work__all-thumb-card" />
                  <span className="work__all-thumb-tag">{t.tag}</span>
                </span>
              ))}
            </span>
            <span className="work__all-count">03</span>
          </button>
        </div>
      </div>
    </section>
  )
}
