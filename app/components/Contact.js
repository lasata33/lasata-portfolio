'use client'
import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus(null)

    // Validation
if (!form.name.trim()) {
  setStatus({ type: 'error', message: 'Please enter your name.' })
  return
}
if (!/^[a-zA-Z\s]+$/.test(form.name.trim())) {
  setStatus({ type: 'error', message: 'Name should only contain letters.' })
  return
}
if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
  setStatus({ type: 'error', message: 'Please enter a valid email address.' })
  return
}
if (!form.message.trim() || form.message.trim().length < 10) {
  setStatus({ type: 'error', message: 'Message must be at least 10 characters.' })
  return
}

    setLoading(true)

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()

      if (res.ok) {
        setStatus({ type: 'success', message: data.message })
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus({ type: 'error', message: data.error })
      }
    } catch {
      setStatus({ type: 'error', message: 'Something went wrong. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    width: '100%',
    padding: '0.9rem 1rem',
    backgroundColor: '#262E36',
    border: '1px solid #2e3840',
    color: '#D3D1CE',
    fontSize: '0.95rem',
    outline: 'none',
    fontFamily: 'var(--font-inter)',
    transition: 'border-color 0.2s',
    boxSizing: 'border-box',
  }

  return (
    <section id="contact" style={{
      padding: '8rem 2rem',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      <p style={{
        color: '#6C6D74',
        fontSize: '0.85rem',
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        marginBottom: '1rem',
      }}>
        Get In Touch
      </p>

      <h2 style={{
        fontFamily: 'var(--font-playfair)',
        fontSize: 'clamp(2rem, 5vw, 3.5rem)',
        color: '#D3D1CE',
        marginBottom: '1.5rem',
        lineHeight: '1.2',
      }}>
        Let&apos;s work together
      </h2>

      <p style={{
        color: '#B3B7BA',
        lineHeight: '1.9',
        fontSize: '1rem',
        maxWidth: '500px',
        marginBottom: '3rem',
      }}>
        I&apos;m currently looking for internship opportunities! Whether
        you have a question or just want to say hi, my inbox is always open.
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '4rem',
        alignItems: 'start',
      }}>
        {/* Left - contact links */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[
            { label: 'Email', value: 'lasatamaharjan33@mail.com', href: 'mailto:lasatamaharjan33@mail.com' },
            { label: 'GitHub', value: 'github.com/lasata33', href: 'https://github.com/lasata33' },
            { label: 'LinkedIn', value: 'linkedin.com/in/lasata-maharjan', href: 'https://www.linkedin.com/in/lasata-maharjan-3a4504220/' },
          ].map((item) => (
            <a key={item.label} href={item.href} target="_blank" rel="noreferrer" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.5rem',
              textDecoration: 'none',
              padding: '1rem 1.2rem',
              border: '1px solid #2e3840',
              backgroundColor: '#262E36',
              transition: 'border-color 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = '#6C6D74'}
              onMouseLeave={e => e.currentTarget.style.borderColor = '#2e3840'}
            >
              <span style={{
                color: '#6C6D74',
                fontSize: '0.75rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                minWidth: '65px',
              }}>
                {item.label}
              </span>
              <span style={{ color: '#B3B7BA', fontSize: '0.9rem' }}>
                {item.value}
              </span>
            </a>
          ))}
        </div>

        {/* Right - contact form */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            style={inputStyle}
            onFocus={e => e.target.style.borderColor = '#6C6D74'}
            onBlur={e => e.target.style.borderColor = '#2e3840'}
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            style={inputStyle}
            onFocus={e => e.target.style.borderColor = '#6C6D74'}
            onBlur={e => e.target.style.borderColor = '#2e3840'}
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows={5}
            value={form.message}
            onChange={handleChange}
            style={{ ...inputStyle, resize: 'vertical' }}
            onFocus={e => e.target.style.borderColor = '#6C6D74'}
            onBlur={e => e.target.style.borderColor = '#2e3840'}
          />

          {status && (
            <p style={{
              color: status.type === 'success' ? '#B3B7BA' : '#ff6b6b',
              fontSize: '0.9rem',
              padding: '0.8rem 1rem',
              backgroundColor: '#262E36',
              border: `1px solid ${status.type === 'success' ? '#2e3840' : '#ff6b6b'}`,
            }}>
              {status.message}
            </p>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              padding: '0.9rem 2rem',
              backgroundColor: loading ? '#2e3840' : '#D3D1CE',
              color: '#090F15',
              border: 'none',
              fontSize: '0.9rem',
              letterSpacing: '0.05em',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'opacity 0.2s',
              fontFamily: 'var(--font-inter)',
            }}
          >
            {loading ? 'Sending...' : 'Send Message'}
          </button>
        </div>
      </div>

      <p style={{
        color: '#2e3840',
        fontSize: '0.85rem',
        letterSpacing: '0.05em',
        borderTop: '1px solid #2e3840',
        paddingTop: '2rem',
        textAlign: 'center',
        marginTop: '4rem',
      }}>
        © 2025 Lasata Maharjan. Built with Next.js
      </p>
    </section>
  )
}