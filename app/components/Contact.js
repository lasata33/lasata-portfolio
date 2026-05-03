'use client'

export default function Contact() {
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

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '3rem' }}>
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
            padding: '1.2rem 1.5rem',
            border: '1px solid #2e3840',
            backgroundColor: '#262E36',
            transition: 'border-color 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.borderColor = '#6C6D74'}
            onMouseLeave={e => e.currentTarget.style.borderColor = '#2e3840'}
          >
            <span style={{
              color: '#6C6D74',
              fontSize: '0.8rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              minWidth: '70px',
            }}>
              {item.label}
            </span>
            <span style={{ color: '#B3B7BA', fontSize: '0.95rem' }}>
              {item.value}
            </span>
          </a>
        ))}
      </div>

      <p style={{
        color: '#2e3840',
        fontSize: '0.85rem',
        letterSpacing: '0.05em',
        borderTop: '1px solid #2e3840',
        paddingTop: '2rem',
        textAlign: 'center',
      }}>
        © 2025 Lasata Maharjan. Built with Next.js
      </p>
    </section>
  )
}