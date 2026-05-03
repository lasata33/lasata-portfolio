'use client'

export default function About() {
  const skills = {
    Frontend: ['React', 'Next.js', 'Alpine.js', 'JavaScript', 'Tailwind CSS', 'Bootstrap'],
    Backend: ['Laravel', 'PHP', 'Node.js', 'REST APIs'],
    Database: ['MySQL', 'SQLite'],
    Tools: ['Git', 'GitHub', 'Vercel', 'Railway', 'Vite', 'Power BI'],
  }

  return (
    <section id="about" style={{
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
        About Me
      </p>

      <h2 style={{
        fontFamily: 'var(--font-playfair)',
        fontSize: 'clamp(2rem, 5vw, 3.5rem)',
        color: '#D3D1CE',
        marginBottom: '2rem',
        lineHeight: '1.2',
      }}>
        A little bit about me
      </h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '4rem',
        alignItems: 'start',
      }}>
        <div>
          <p style={{
            color: '#B3B7BA',
            lineHeight: '1.9',
            marginBottom: '1.5rem',
            fontSize: '1rem',
          }}>
            I&apos;m an IT student focused on building full-stack web applications with clean UI and real-world functionality. I enjoy creating user-friendly digital experiences and solving practical problems through code.
          </p>
          <p style={{
            color: '#B3B7BA',
            lineHeight: '1.9',
            fontSize: '1rem',
          }}>
            I&apos;ve built and deployed full-stack projects using Laravel and Next.js, and I&apos;m always exploring new frameworks and tools. Currently seeking internship opportunities where I can contribute, learn, and grow as a developer.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {Object.entries(skills).map(([category, items]) => (
            <div key={category}>
              <p style={{
                color: '#6C6D74',
                fontSize: '0.8rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '0.7rem',
              }}>
                {category}
              </p>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
              }}>
                {items.map((skill) => (
                  <span key={skill} style={{
                    padding: '0.3rem 0.8rem',
                    border: '1px solid #2e3840',
                    color: '#B3B7BA',
                    fontSize: '0.82rem',
                    letterSpacing: '0.03em',
                    backgroundColor: '#262E36',
                  }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}