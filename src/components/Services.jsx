import { useCallback, useEffect, useRef, useState } from 'react'
import { AVATARS } from '../profile'
import './Services.css'

const MOVIE_SCENES = [
  {
    id: 'problem',
    num: '01',
    time: '00:10',
    label: 'Problem',
    tag: 'SCENE 01 · BUSINESS & USER PROBLEM',
    mood: 'pink',
    avatar: AVATARS.question,
    quote: '"Sales dropped 40% — why are users leaving halfway?"',
    narration: 'Every project starts with a real business gap and users feeling confused on screen.',
  },
  {
    id: 'listen',
    num: '02',
    time: '00:20',
    label: 'Listen',
    tag: 'SCENE 02 · TALK TO REAL USERS',
    mood: 'yellow',
    avatar: AVATARS.listen,
    quote: '"Before guessing any fix, I listen closely to real customers."',
    narration: '1-on-1 conversations show me what people expect and where they get stuck.',
  },
  {
    id: 'research',
    num: '03',
    time: '00:30',
    label: 'UX + AI',
    tag: 'SCENE 03 · UX RESEARCH & AI TOOLS',
    mood: 'sky',
    avatar: AVATARS.research,
    quote: '"With UX research & AI tools, I scan user notes to find the root blocker."',
    narration: 'I test user flows and use AI tools (ChatGPT & Claude) to spot patterns 3x faster.',
  },
  {
    id: 'idea',
    num: '04',
    time: '00:40',
    label: 'AI Idea',
    tag: 'SCENE 04 · STRATEGY & AI SOLUTION',
    mood: 'lavender',
    avatar: AVATARS.idea,
    quote: '"Aha! AI auto-fills details so 6 slow screens become 3 easy steps."',
    narration: 'I simplify the business flow first and bring smart AI features users love.',
  },
  {
    id: 'design',
    num: '05',
    time: '00:50',
    label: 'UI Craft',
    tag: 'SCENE 05 · UI DESIGN & AI BUILD',
    mood: 'indigo',
    avatar: AVATARS.design,
    quote: '"Crafting clean screens & live prototypes with Figma and AI tools."',
    narration: 'Buttons, colors, and motion are built smoothly in Figma, Framer & AI dev tools.',
  },
  {
    id: 'launch',
    num: '06',
    time: '01:00',
    label: 'Impact',
    tag: 'SCENE 06 · HAPPY USERS & GROWTH',
    mood: 'green',
    avatar: AVATARS.launch,
    quote: '"Conversions jumped +45% — easy for users, real growth for business!"',
    narration: 'Strong UX research + AI tools + thoughtful UI turns visitors into loyal customers.',
  },
]

function MovieSceneVisual({ scene, isActive }) {
  const liveClass = isActive ? ' is-live' : ''

  if (scene.id === 'problem') {
    return (
      <div className={`cinema-stage cinema-stage--problem${liveClass}`} aria-hidden="true">
        <div className="cinema-prop-cloud">
          <span className="cinema-float cinema-float--err">-40% Sign-ups 📉</span>
          <span className="cinema-float cinema-float--q">Cart Drops 🛒</span>
          <span className="cinema-float cinema-float--slow">? Confusing Flow</span>
        </div>

        <div className="cinema-cast-row">
          <div className="cinema-cast cinema-cast--user is-stressed">
            <div className="cinema-cast__orb">
              <span className="cinema-cast__emoji">😵‍💫</span>
            </div>
            <span className="cinema-cast__name">Confused User</span>
          </div>

          <div className="cinema-tangle-bridge">
            <span />
            <span />
            <span />
          </div>

          <div className="cinema-cast cinema-cast--hari">
            <div className="cinema-hari-medallion">
              <img src={scene.avatar} alt="" />
              <span className="cinema-hari-badge">Why Drop?</span>
            </div>
            <span className="cinema-cast__name">Hari · Business Audit</span>
          </div>
        </div>
      </div>
    )
  }

  if (scene.id === 'listen') {
    return (
      <div className={`cinema-stage cinema-stage--listen${liveClass}`} aria-hidden="true">
        <div className="cinema-cast-row cinema-cast-row--talk">
          <div className="cinema-cast cinema-cast--user">
            <div className="cinema-cast__orb cinema-cast__orb--warm">
              <span className="cinema-cast__emoji">🙂</span>
            </div>
            <div className="cinema-dialogue cinema-dialogue--left">Too many forms to pay...</div>
          </div>

          <div className="cinema-soundwave">
            <span style={{ '--h': '34%' }} />
            <span style={{ '--h': '86%' }} />
            <span style={{ '--h': '54%' }} />
            <span style={{ '--h': '100%' }} />
            <span style={{ '--h': '64%' }} />
            <span style={{ '--h': '40%' }} />
          </div>

          <div className="cinema-cast cinema-cast--hari">
            <div className="cinema-hari-medallion">
              <img src={scene.avatar} alt="" />
              <span className="cinema-hari-badge">Listening</span>
            </div>
            <div className="cinema-dialogue cinema-dialogue--right">Tell me where it broke</div>
          </div>
        </div>
      </div>
    )
  }

  if (scene.id === 'research') {
    return (
      <div className={`cinema-stage cinema-stage--research${liveClass}`} aria-hidden="true">
        <div className="cinema-clues">
          <span className="cinema-clue cinema-clue--1">User Interviews</span>
          <span className="cinema-clue cinema-clue--2">Drop-off Data</span>
          <span className="cinema-clue cinema-clue--ai">AI Pattern Scan ✨</span>
        </div>

        <div className="cinema-beam" />

        <div className="cinema-cast cinema-cast--hari">
          <div className="cinema-hari-medallion cinema-hari-medallion--sky">
            <img src={scene.avatar} alt="" />
            <span className="cinema-hari-badge cinema-hari-badge--sky">UX + AI</span>
          </div>
          <div className="cinema-tool-chips">
            <span>ChatGPT</span>
            <span>Claude</span>
          </div>
        </div>
      </div>
    )
  }

  if (scene.id === 'idea') {
    return (
      <div className={`cinema-stage cinema-stage--idea${liveClass}`} aria-hidden="true">
        <div className="cinema-before">
          <span className="cinema-tag-muted">Before: 6 slow steps</span>
          <div className="cinema-mess-dots">
            <i /><i /><i /><i /><i /><i />
          </div>
        </div>

        <div className="cinema-cast cinema-cast--hari">
          <div className="cinema-hari-medallion cinema-hari-medallion--wow">
            <img src={scene.avatar} alt="" />
            <span className="cinema-hari-badge cinema-hari-badge--wow">Aha! 💡</span>
          </div>
        </div>

        <div className="cinema-after">
          <span className="cinema-tag-clean">After: 3 easy AI-assisted steps</span>
          <div className="cinema-flow-chain">
            <span className="cinema-flow-pill">1. Pick</span>
            <span className="cinema-flow-arrow">→</span>
            <span className="cinema-flow-pill is-ai">2. AI Fill ✨</span>
            <span className="cinema-flow-arrow">→</span>
            <span className="cinema-flow-pill is-green">3. Done ✓</span>
          </div>
        </div>
      </div>
    )
  }

  if (scene.id === 'design') {
    return (
      <div className={`cinema-stage cinema-stage--design${liveClass}`} aria-hidden="true">
        <div className="cinema-cast cinema-cast--hari">
          <div className="cinema-hari-medallion cinema-hari-medallion--indigo">
            <img src={scene.avatar} alt="" />
            <span className="cinema-hari-badge cinema-hari-badge--indigo">UI + AI</span>
          </div>
          <span className="cinema-cast__name">Design &amp; Prototype</span>
        </div>

        <div className="cinema-craft-board">
          <div className="cinema-craft-swatches">
            <i style={{ background: '#fde23b' }} />
            <i style={{ background: '#7f5de8' }} />
            <i style={{ background: '#19a35a' }} />
            <span>System Tokens</span>
          </div>
          <div className="cinema-tool-chips cinema-tool-chips--bright">
            <span>Figma</span>
            <span>Framer</span>
            <span>Antigravity AI</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`cinema-stage cinema-stage--launch${liveClass}`} aria-hidden="true">
      <div className="cinema-cast cinema-cast--hari">
        <div className="cinema-hari-medallion cinema-hari-medallion--green">
          <img src={scene.avatar} alt="" />
          <span className="cinema-hari-badge cinema-hari-badge--green">Shipped 👍</span>
        </div>
        <span className="cinema-cast__name">Business + UX Win</span>
      </div>

      <div className="cinema-phone">
        <div className="cinema-phone__notch" />
        <div className="cinema-phone__screen">
          <div className="cinema-phone__metric">
            <span>Sales Boost</span>
            <strong>+45% 📈</strong>
          </div>
          <div className="cinema-phone__btn">Booked in 5s ✓</div>
        </div>
      </div>

      <div className="cinema-cast cinema-cast--user is-happy">
        <div className="cinema-cast__orb cinema-cast__orb--happy">
          <span className="cinema-cast__emoji">🤩</span>
        </div>
        <span className="cinema-cast__name">Happy Customer</span>
      </div>
    </div>
  )
}

export default function Services() {
  const runwayRef = useRef(null)
  const stageRef = useRef(null)
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const activeIdxRef = useRef(0)
  const progressRef = useRef(0)
  const playRafRef = useRef(null)
  const [activeIdx, setActiveIdx] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  const stopAutoPlay = useCallback(() => {
    if (playRafRef.current !== null) {
      cancelAnimationFrame(playRafRef.current)
      playRafRef.current = null
    }
    setIsPlaying(false)
  }, [])

  useEffect(() => {
    const runway = runwayRef.current
    const stage = stageRef.current
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!runway || !stage || !viewport || !track) return undefined

    const mobileQuery = window.matchMedia('(max-width: 760px)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let rafId = null
    let maxShift = 0

    const syncMetrics = () => {
      const vpW = viewport.clientWidth
      viewport.style.setProperty('--vp-w', `${vpW}px`)
      const isPinned = !mobileQuery.matches && !motionQuery.matches
      maxShift = Math.max(0, track.scrollWidth - vpW)

      if (isPinned) {
        runway.style.height = `${Math.round(window.innerHeight + maxShift)}px`
      } else {
        runway.style.height = ''
        track.style.transform = ''
      }
    }

    const updateScroll = () => {
      rafId = null
      const isPinned = !mobileQuery.matches && !motionQuery.matches

      let p = 0
      if (!isPinned) {
        const swipeMax = Math.max(1, viewport.scrollWidth - viewport.clientWidth)
        p = Math.min(Math.max(viewport.scrollLeft / swipeMax, 0), 1)
      } else {
        const rect = runway.getBoundingClientRect()
        const totalScrollable = Math.max(1, runway.offsetHeight - window.innerHeight)
        const scrolled = Math.min(Math.max(-rect.top, 0), totalScrollable)
        p = Math.min(Math.max(scrolled / totalScrollable, 0), 1)
        track.style.transform = `translate3d(${-(p * maxShift).toFixed(2)}px, 0, 0)`
      }

      progressRef.current = p
      stage.style.setProperty('--story-p', p.toFixed(4))
      const idx = Math.round(p * (MOVIE_SCENES.length - 1))
      if (idx !== activeIdxRef.current) {
        activeIdxRef.current = idx
        setActiveIdx(idx)
      }
    }

    const schedule = () => {
      if (rafId === null) rafId = requestAnimationFrame(updateScroll)
    }

    const handleResize = () => {
      syncMetrics()
      updateScroll()
    }

    const ro = new ResizeObserver(handleResize)
    ro.observe(viewport)
    ro.observe(track)

    syncMetrics()
    updateScroll()

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', handleResize, { passive: true })
    viewport.addEventListener('scroll', schedule, { passive: true })
    mobileQuery.addEventListener('change', handleResize)
    motionQuery.addEventListener('change', handleResize)

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
      stopAutoPlay()
      ro.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', handleResize)
      viewport.removeEventListener('scroll', schedule)
      mobileQuery.removeEventListener('change', handleResize)
      motionQuery.removeEventListener('change', handleResize)
    }
  }, [stopAutoPlay])

  // Stop auto-play gracefully if user scrolls/touches/presses keys manually
  useEffect(() => {
    if (!isPlaying) return undefined
    const cancelOnInput = () => stopAutoPlay()
    window.addEventListener('wheel', cancelOnInput, { passive: true })
    window.addEventListener('touchstart', cancelOnInput, { passive: true })
    window.addEventListener('keydown', cancelOnInput, { passive: true })
    return () => {
      window.removeEventListener('wheel', cancelOnInput)
      window.removeEventListener('touchstart', cancelOnInput)
      window.removeEventListener('keydown', cancelOnInput)
    }
  }, [isPlaying, stopAutoPlay])

  const scrollToScene = (idx) => {
    stopAutoPlay()
    const runway = runwayRef.current
    const viewport = viewportRef.current
    if (!runway || !viewport) return

    const isPinned =
      !window.matchMedia('(max-width: 760px)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ratio = MOVIE_SCENES.length > 1 ? idx / (MOVIE_SCENES.length - 1) : 0

    if (!isPinned) {
      const swipeMax = viewport.scrollWidth - viewport.clientWidth
      viewport.scrollTo({ left: ratio * swipeMax, behavior: 'smooth' })
      return
    }

    const runwayTop = runway.getBoundingClientRect().top + window.scrollY
    const totalScrollable = Math.max(0, runway.offsetHeight - window.innerHeight)
    window.scrollTo({
      top: Math.round(runwayTop + ratio * totalScrollable),
      behavior: 'smooth',
    })
  }

  const togglePlayMovie = () => {
    if (isPlaying) {
      stopAutoPlay()
      return
    }
    const runway = runwayRef.current
    const viewport = viewportRef.current
    if (!runway || !viewport) return

    const isPinned =
      !window.matchMedia('(max-width: 760px)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches

    setIsPlaying(true)
    const startRatio = progressRef.current >= 0.98 ? 0 : progressRef.current
    const durationMs = Math.max(3000, (1 - startRatio) * 16500)
    const t0 = performance.now()

    const stepFrame = (now) => {
      const elapsed = now - t0
      const ratio = Math.min(1, startRatio + (elapsed / durationMs) * (1 - startRatio))

      if (isPinned) {
        const runwayTop = runway.getBoundingClientRect().top + window.scrollY
        const totalScrollable = Math.max(0, runway.offsetHeight - window.innerHeight)
        window.scrollTo({ top: runwayTop + ratio * totalScrollable, behavior: 'instant' })
      } else {
        const swipeMax = Math.max(0, viewport.scrollWidth - viewport.clientWidth)
        viewport.scrollTo({ left: ratio * swipeMax, behavior: 'instant' })
      }

      if (ratio < 1) {
        playRafRef.current = requestAnimationFrame(stepFrame)
      } else {
        stopAutoPlay()
      }
    }

    playRafRef.current = requestAnimationFrame(stepFrame)
  }

  const scene = MOVIE_SCENES[activeIdx]

  return (
    <section id="services" className="services story-section">
      <div className="story-runway" ref={runwayRef}>
        <div className="story-sticky" ref={stageRef}>
          {/* Section Header matching rest of site */}
          <div className="container cinema-section-head">
            <div className="section-head">
              <div className="section-head__left">
                <h2 className="section-h2">How I work</h2>
                <span className="section-count">0{MOVIE_SCENES.length}</span>
              </div>
              <span className="section-sub">
                How I solve business problems with UX research, AI tools &amp; UI craft.
              </span>
            </div>
          </div>

          {/* Widescreen Theater Frame (Card-Free Continuous Movie World) */}
          <div className="container cinema-wrap">
            <div className={`cinema-screen cinema-screen--${scene.mood}`}>
              {/* Ambient Changing Spotlight Glow behind open stage */}
              <div className="cinema-ambient" aria-hidden="true" />

              {/* Top Letterbox HUD Bar */}
              <div className="cinema-bar cinema-bar--top">
                <div className="cinema-rec">
                  <span className={`cinema-rec__dot${isPlaying ? ' is-live' : ''}`} />
                  <span className="cinema-rec__text">
                    NOW PLAYING · SCENE {scene.num}/0{MOVIE_SCENES.length}
                  </span>
                </div>

                <div className="cinema-reel-tabs" role="tablist" aria-label="Movie scenes">
                  {MOVIE_SCENES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={activeIdx === idx}
                      className={`cinema-tab${activeIdx === idx ? ' is-active' : ''}${idx < activeIdx ? ' is-done' : ''}`}
                      onClick={() => scrollToScene(idx)}
                    >
                      <span className="cinema-tab__num">{s.num}</span>
                      <span className="cinema-tab__lbl">{s.label}</span>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  className={`cinema-play-btn${isPlaying ? ' is-playing' : ''}`}
                  onClick={togglePlayMovie}
                >
                  <span>{isPlaying ? '⏸ Pause' : '▶ Watch story'}</span>
                </button>
              </div>

              {/* Continuous Panoramic Movie Track */}
              <div
                className={`cinema-viewport${isPlaying ? ' is-playing' : ''}`}
                ref={viewportRef}
              >
                <div className="cinema-track" ref={trackRef}>
                  {MOVIE_SCENES.map((s, idx) => (
                    <div
                      key={s.id}
                      className={`cinema-shot${activeIdx === idx ? ' is-active' : ''}`}
                      onClick={() => scrollToScene(idx)}
                    >
                      <MovieSceneVisual scene={s} isActive={activeIdx === idx} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Live Subtitles + Winding Map Route with Expressive Traveling Hari Avatar */}
              <div className="cinema-floor">
                <div className="cinema-subtitles" key={scene.id}>
                  <span className="cinema-sub__tag">{scene.tag}</span>
                  <p className="cinema-sub__quote">{scene.quote}</p>
                  <p className="cinema-sub__narr">{scene.narration}</p>
                </div>

                <div className="cinema-map-rail" aria-hidden="true">
                  <svg
                    className="cinema-map-svg"
                    viewBox="0 0 1200 32"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient id="cinemaRouteGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#ff6ea8" />
                        <stop offset="22%" stopColor="#fde23b" />
                        <stop offset="44%" stopColor="#38a5ff" />
                        <stop offset="66%" stopColor="#a78bfa" />
                        <stop offset="84%" stopColor="#818cf8" />
                        <stop offset="100%" stopColor="#34d399" />
                      </linearGradient>
                    </defs>
                    <path
                      className="cinema-map-bg"
                      d="M 16 16 Q 160 4, 300 16 T 600 16 T 900 16 T 1184 16"
                    />
                    <path
                      className="cinema-map-fill"
                      pathLength="1"
                      stroke="url(#cinemaRouteGrad)"
                      d="M 16 16 Q 160 4, 300 16 T 600 16 T 900 16 T 1184 16"
                    />
                  </svg>

                  <div className="cinema-map-stops">
                    {MOVIE_SCENES.map((s, idx) => (
                      <span
                        key={s.id}
                        className={`cinema-map-stop${idx <= activeIdx ? ' is-reached' : ''}`}
                      />
                    ))}
                  </div>

                  <div className="cinema-traveler">
                    <img src={scene.avatar} alt="" />
                  </div>
                </div>
              </div>

              {/* Bottom Letterbox Film Scrubber Bar */}
              <div className="cinema-bar cinema-bar--bottom">
                <span className="cinema-timecode">
                  {scene.time} / 01:00 · {scene.label}
                </span>

                <div className="cinema-bottom-actions">
                  {activeIdx < MOVIE_SCENES.length - 1 ? (
                    <button
                      type="button"
                      className="cinema-next-btn"
                      onClick={() => scrollToScene(activeIdx + 1)}
                    >
                      Next scene →
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="cinema-cta-btn"
                      onClick={() =>
                        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                      }
                    >
                      Work with me ↗
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
