import { useRef, useEffect } from 'react'
import { PROFILE } from '../profile'
import './About.css'

const skills = [
  { label: 'UI Design', level: 95 },
  { label: 'UX Research', level: 88 },
  { label: 'Figma', level: 97 },
  { label: 'Prototyping', level: 90 },
  { label: 'Design Systems', level: 85 },
  { label: 'User Testing', level: 82 },
]

const tools = ['Figma', 'Adobe XD', 'Sketch', 'Principle', 'Framer', 'Maze', 'Notion', 'Miro']

export default function About() {
  const sectionRef = useRef(null)
  const barsRef = useRef([])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('about--visible')
          barsRef.current.forEach((bar, i) => {
            if (bar) setTimeout(() => bar.classList.add('skill-bar--filled'), 300 + i * 80)
          })
          obs.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="about" className="about" ref={sectionRef}>
      <div className="about__inner">
        {/* Left col */}
        <div className="about__photo-col">
          <div className="about__photo-wrap">
            <div className="about__photo-bg" />
            <div className="about__photo">
              <img
                src={PROFILE.avatar}
                alt={PROFILE.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div className="about__badge about__badge--exp">
              <span className="about__badge-num">5+</span>
              <span className="about__badge-text">Years of<br/>Experience</span>
            </div>
          </div>
        </div>

        {/* Right col */}
        <div className="about__text-col">
          <span className="section-label">Who I Am</span>
          <h2 className="section-title about__heading">About Me</h2>

          <p className="about__bio">
            Hey! I'm <strong>{PROFILE.name}</strong>, a {PROFILE.role} based in {PROFILE.location}.
            I specialise in crafting human-centred digital products — from zero-to-one mobile
            apps to complex enterprise dashboards.
          </p>
          <p className="about__bio">
            My process begins with empathy: understanding real users, their pain-points, and
            their goals. I then blend research, strategy, and aesthetics to create designs that
            are not just beautiful, but genuinely useful. I love collaborating with developers
            and product teams to bring ideas to life.
          </p>

          {/* Skills */}
          <div className="about__skills">
            {skills.map((s, i) => (
              <div key={s.label} className="skill">
                <div className="skill__header">
                  <span className="skill__label">{s.label}</span>
                  <span className="skill__pct">{s.level}%</span>
                </div>
                <div className="skill__track">
                  <div
                    className="skill-bar"
                    ref={el => { barsRef.current[i] = el }}
                    style={{ '--skill-w': `${s.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Tools */}
          <div className="about__tools">
            <p className="about__tools-label">Tools I use</p>
            <div className="about__tool-tags">
              {tools.map(t => (
                <span key={t} className="tool-tag">{t}</span>
              ))}
            </div>
          </div>

          <a href="#contact" className="btn btn--primary about__cta"
            onClick={e => {
              e.preventDefault()
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            Let's Work Together
          </a>
        </div>
      </div>
    </section>
  )
}
