'use client'
import Image from 'next/image'

export default function Hero() {
  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      padding: '0 2rem',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '4rem',
        alignItems: 'center',
        width: '100%',
      }}>
        {/* Left - Text */}
        <div>
          <p style={{
            color: '#6C6D74',
            fontSize: '0.9rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: '1.5rem',
          }}>
            Hello, I&apos;m
          </p>

          <h1 style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            fontWeight: '700',
            color: '#D3D1CE',
            lineHeight: '1.1',
            marginBottom: '1.5rem',
          }}>
            Lasata<br />
            <span style={{ color: '#6C6D74' }}>Maharjan</span>
          </h1>

          <p style={{
            fontSize: '1rem',
            color: '#B3B7BA',
            marginBottom: '3rem',
            lineHeight: '1.8',
          }}>
            I’m an IT student focused on building full-stack web applications with clean UI and real-world functionality. I enjoy creating user-friendly digital experiences and solving practical problems through code.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="#projects" style={{
              padding: '0.8rem 2rem',
              backgroundColor: '#D3D1CE',
              color: '#090F15',
              textDecoration: 'none',
              fontSize: '0.9rem',
              letterSpacing: '0.05em',
              fontWeight: '600',
              transition: 'opacity 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              View My Work
            </a>

            <a href="#contact" style={{
              padding: '0.8rem 2rem',
              border: '1px solid #2e3840',
              color: '#B3B7BA',
              textDecoration: 'none',
              fontSize: '0.9rem',
              letterSpacing: '0.05em',
              transition: 'border-color 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = '#6C6D74'}
              onMouseLeave={e => e.currentTarget.style.borderColor = '#2e3840'}
            >
              Get In Touch
            </a>
          </div>
        </div>

        {/* Right - Photo */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          <div style={{
            width: '320px',
            height: '380px',
            position: 'relative',
            border: '1px solid #2e3840',
          }}>
            <Image
              src="/profile.jpeg"
              alt="Lasata Maharjan"
              fill
              style={{ objectFit: 'cover', objectPosition: 'top' }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}