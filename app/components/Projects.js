'use client'

const projects = [
  {
    title: 'StudBud',
    description: 'A smart study planner web app with Pomodoro timer, subject manager, streak tracking, progress charts, and AI-powered study suggestions.',
    tags: ['Laravel', 'PHP', 'Alpine.js', 'Chart.js', 'MySQL'],
    live: 'https://studbud-production.up.railway.app',
    github: 'https://github.com/lasata33/StudBud',
  },
  {
    title: 'Daily Planner',
    description: 'A notebook-aesthetic productivity app with an interactive calendar, daily tasks & notes, quote of the day from an API, and per-date activity tracking.',
    tags: ['PHP', 'MySQL', 'Bootstrap 5', 'JavaScript', 'REST API'],
    live: null,
    github: 'https://github.com/lasata33/to-do-app',
  },
]

export default function Projects() {
  return (
    <section id="projects" style={{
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
        My Work
      </p>

      <h2 style={{
        fontFamily: 'var(--font-playfair)',
        fontSize: 'clamp(2rem, 5vw, 3.5rem)',
        color: '#D3D1CE',
        marginBottom: '4rem',
        lineHeight: '1.2',
      }}>
        Projects
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {projects.map((project, index) => (
          <div key={index} style={{
            padding: '2.5rem',
            backgroundColor: '#262E36',
            border: '1px solid #2e3840',
            transition: 'border-color 0.3s',
          }}
            onMouseEnter={e => e.currentTarget.style.borderColor = '#6C6D74'}
            onMouseLeave={e => e.currentTarget.style.borderColor = '#2e3840'}
          >
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '1rem',
              flexWrap: 'wrap',
              gap: '1rem',
            }}>
              <h3 style={{
                fontFamily: 'var(--font-playfair)',
                fontSize: '1.6rem',
                color: '#D3D1CE',
              }}>
                {project.title}
              </h3>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <a href={project.github} target="_blank" rel="noreferrer" style={{
                  color: '#6C6D74',
                  textDecoration: 'none',
                  fontSize: '0.85rem',
                  letterSpacing: '0.05em',
                  transition: 'color 0.2s',
                }}
                  onMouseEnter={e => e.target.style.color = '#D3D1CE'}
                  onMouseLeave={e => e.target.style.color = '#6C6D74'}
                >
                  GitHub ↗
                </a>
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer" style={{
                    color: '#6C6D74',
                    textDecoration: 'none',
                    fontSize: '0.85rem',
                    letterSpacing: '0.05em',
                    transition: 'color 0.2s',
                  }}
                    onMouseEnter={e => e.target.style.color = '#D3D1CE'}
                    onMouseLeave={e => e.target.style.color = '#6C6D74'}
                  >
                    Live ↗
                  </a>
                )}
              </div>
            </div>

            <p style={{
              color: '#B3B7BA',
              lineHeight: '1.8',
              marginBottom: '1.5rem',
              fontSize: '0.95rem',
            }}>
              {project.description}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {project.tags.map((tag) => (
                <span key={tag} style={{
                  padding: '0.3rem 0.8rem',
                  border: '1px solid #2e3840',
                  color: '#6C6D74',
                  fontSize: '0.8rem',
                  letterSpacing: '0.05em',
                }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}