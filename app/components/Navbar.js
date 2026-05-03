'use client'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      zIndex: 100,
      padding: '1.2rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: scrolled ? 'rgba(9, 15, 21, 0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(10px)' : 'none',
      borderBottom: scrolled ? '1px solid #2e3840' : 'none',
      transition: 'all 0.3s ease',
    }}>
      <span style={{
        fontFamily: 'var(--font-playfair)',
        fontSize: '1.3rem',
        color: '#D3D1CE',
        letterSpacing: '0.05em',
      }}>
        Lasata.
      </span>

      <div style={{ display: 'flex', gap: '2rem' }}>
        {['About', 'Projects', 'Contact'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            style={{
              color: '#6C6D74',
              textDecoration: 'none',
              fontSize: '0.9rem',
              letterSpacing: '0.05em',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => e.target.style.color = '#D3D1CE'}
            onMouseLeave={e => e.target.style.color = '#6C6D74'}
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
  )
}