'use client'

const projects = [
  {
    title: 'StudBud',
    subtitle: 'Full-Stack Study Planner',
    description: 'A full-stack productivity web app that helps students manage their study schedule, track daily goals, and stay consistent. Features include a Pomodoro timer, subject manager with exam countdowns, streak tracking, progress charts, and rule-based smart study suggestions.',
    highlights: ['User Authentication', 'Pomodoro Timer', 'Progress Analytics', 'Smart Suggestions'],
    tags: ['Laravel', 'PHP', 'Alpine.js', 'Chart.js', 'MySQL'],
    live: 'https://studbud-production.up.railway.app',
    github: 'https://github.com/lasata33/StudBud',
    featured: true,
  },
  {
    title: 'Daily Planner',
    subtitle: 'Task & Notes Manager',
    description: 'A notebook-aesthetic productivity app with an interactive calendar, per-date task and note management, daily motivational quotes fetched from a REST API, and SQL injection protection via PDO prepared statements.',
    highlights: ['Interactive Calendar', 'REST API Integration', 'Notes System', 'Secure PDO'],
    tags: ['PHP', 'MySQL', 'Bootstrap 5', 'JavaScript', 'REST API'],
    live: null,
    github: 'https://github.com/lasata33/to-do-app',
    featured: false,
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
            border: project.featured ? '1px solid #6C6D74' : '1px solid #2e3840',
            transition: 'border-color 0.3s',
            position: 'relative',
          }}
            onMouseEnter={e => e.currentTarget.style.borderColor = '#B3B7BA'}
            onMouseLeave={e => e.currentTarget.style.borderColor = project.featured ? '#6C6D74' : '#2e3840'}
          >
            {/* Featured badge */}
            {project.featured && (
              <span style={{
                position: 'absolute',
                top: '1.5rem',
                right: '1.5rem',
                padding: '0.2rem 0.8rem',
                backgroundColor: '#D3D1CE',
                color: '#090F15',
                fontSize: '0.7rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                fontWeight: '600',
              }}>
                Featured
              </span>
            )}

            {/* Title + subtitle */}
            <div style={{ marginBottom: '0.5rem' }}>
              <h3 style={{
                fontFamily: 'var(--font-playfair)',
                fontSize: '1.6rem',
                color: '#D3D1CE',
                marginBottom: '0.3rem',
              }}>
                {project.title}
              </h3>
              <p style={{
                color: '#6C6D74',
                fontSize: '0.85rem',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}>
                {project.subtitle}
              </p>
            </div>

            {/* Description */}
            <p style={{
              color: '#B3B7BA',
              lineHeight: '1.8',
              marginBottom: '1.5rem',
              fontSize: '0.95rem',
              marginTop: '1rem',
            }}>
              {project.description}
            </p>

            {/* Highlights */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.5rem',
              marginBottom: '1.5rem',
            }}>
              {project.highlights.map((h) => (
                <span key={h} style={{
                  padding: '0.3rem 0.8rem',
                  backgroundColor: '#1a2028',
                  color: '#D3D1CE',
                  fontSize: '0.8rem',
                  letterSpacing: '0.03em',
                }}>
                  ✦ {h}
                </span>
              ))}
            </div>

            {/* Tags */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.5rem',
              marginBottom: '1.5rem',
            }}>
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

            {/* Links */}
            <div style={{ display: 'flex', gap: '1.5rem' }}>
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
                  Live Demo ↗
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}