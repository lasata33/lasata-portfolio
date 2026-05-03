'use client'

export default function About() {
  const skills = [
    'Laravel', 'PHP', 'React', 'Next.js',
    'JavaScript', 'MySQL', 'Tailwind CSS',
    'Alpine.js', 'Git', 'REST APIs',
  ]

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
            Hi! I&apos;m Lasata, a web developer based in Nepal. I love
            turning ideas into clean, functional web applications that
            people actually enjoy using.
          </p>
          <p style={{
            color: '#B3B7BA',
            lineHeight: '1.9',
            fontSize: '1rem',
          }}>
            I recently built StudBud — a smart study planner app — and
            I&apos;m always looking to learn new frameworks and grow
            as a developer. Currently seeking internship opportunities
            to kickstart my career!!
          </p>
        </div>

        <div>
          <p style={{
            color: '#6C6D74',
            fontSize: '0.85rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '1.2rem',
          }}>
            Technologies
          </p>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.6rem',
          }}>
            {skills.map((skill) => (
              <span key={skill} style={{
                padding: '0.4rem 1rem',
                border: '1px solid #2e3840',
                color: '#B3B7BA',
                fontSize: '0.85rem',
                letterSpacing: '0.05em',
                backgroundColor: '#262E36',
              }}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}