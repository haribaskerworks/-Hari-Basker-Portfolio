import { useRef, useEffect, useState } from 'react'
import { PROFILE } from '../profile'
import './Contact.css'

const socials = [
  { label: 'LinkedIn', href: '#', icon: '💼' },
  { label: 'Dribbble', href: '#', icon: '🏀' },
  { label: 'Behance', href: '#', icon: '🎭' },
  { label: 'Twitter', href: '#', icon: '🐦' },
]

export default function Contact() {
  const sectionRef = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('contact--visible'); obs.disconnect() } },
      { threshold: 0.15 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    // In a real project you'd send this to an email service / API
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <section id="contact" className="contact" ref={sectionRef}>
      {/* Background decoration */}
      <div className="contact__bg">
        <div className="contact__blob" />
      </div>

      <div className="contact__inner">
        {/* Left info */}
        <div className="contact__info">
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title contact__heading">Let's Create<br/>Something Great</h2>
          <p className="contact__sub">
            Have a project in mind? I'd love to hear about it. Send me a message and
            I'll get back to you within 24 hours.
          </p>

          <div className="contact__details">
            <div className="contact__detail">
              <span className="contact__detail-icon">📧</span>
              <div>
                <p className="contact__detail-label">Email</p>
                <a href={`mailto:${PROFILE.email}`} className="contact__detail-value">
                  {PROFILE.email}
                </a>
              </div>
            </div>
            <div className="contact__detail">
              <span className="contact__detail-icon">📍</span>
              <div>
                <p className="contact__detail-label">Location</p>
                <p className="contact__detail-value">{PROFILE.location}</p>
              </div>
            </div>
            <div className="contact__detail">
              <span className="contact__detail-icon">⏰</span>
              <div>
                <p className="contact__detail-label">Availability</p>
                <p className="contact__detail-value">Open to freelance &amp; full-time</p>
              </div>
            </div>
          </div>

          <div className="contact__socials">
            {socials.map(s => (
              <a key={s.label} href={s.href} className="contact__social" aria-label={s.label}>
                <span>{s.icon}</span>
                <span>{s.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Right form */}
        <div className="contact__form-wrap">
          {sent ? (
            <div className="contact__success">
              <span className="contact__success-icon">🎉</span>
              <h3>Message Sent!</h3>
              <p>Thank you for reaching out. I'll get back to you soon.</p>
            </div>
          ) : (
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Alex Johnson"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="alex@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="btn btn--primary contact__submit">
                Send Message ✉️
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
