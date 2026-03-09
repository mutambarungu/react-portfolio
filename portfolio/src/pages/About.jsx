import { useProfile } from '../useProfile'

export default function About() {
  const { profile } = useProfile()

  return (
    <section className="section-block">
      <div className="section-heading">
        <p>About Me</p>
      </div>

      <div className="about-details">
        <div className="about-card">
          <h3>What I Do</h3>
          <p>
            I build full-stack applications, design clean frontend experiences, and structure backend APIs that are simple to maintain.
          </p>
        </div>

        <div className="about-card">
          <h3>Where I&apos;m Based</h3>
          <p>{profile.location}</p>
        </div>

        <div className="about-card">
          <h3>Availability</h3>
          <p>{profile.availability}</p>
        </div>
      </div>

      <div className="section-heading" style={{ marginTop: '2rem' }}>
        <p>Links</p>
        <h2>Find Me Online</h2>
      </div>

      <div className="social-links">
        <a
          className="social-icon-link"
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          title="GitHub"
          aria-label="GitHub"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.2.8-.6v-2.2c-3.3.7-4-1.5-4-1.5-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.4-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2 1-.3 2-.4 3-.4s2 .1 3 .4c2.3-1.5 3.3-1.2 3.3-1.2.7 1.6.3 2.8.1 3.1.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3z"
            />
          </svg>
          <span className="sr-only">GitHub</span>
        </a>

        <a
          className="social-icon-link"
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          title="LinkedIn"
          aria-label="LinkedIn"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M4.98 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 4.98 0zM0 8h5v16H0V8zm7 0h4.8v2.2h.1c.7-1.3 2.3-2.7 4.8-2.7 5.1 0 6 3.3 6 7.6V24h-5v-7.7c0-1.8 0-4.2-2.6-4.2s-3 2-3 4V24H7V8z"
            />
          </svg>
          <span className="sr-only">LinkedIn</span>
        </a>

        <a
          className="social-icon-link"
          href={profile.website}
          target="_blank"
          rel="noopener noreferrer"
          title="Website"
          aria-label="Website"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm7.9 9h-3.1a16 16 0 0 0-1-5A8 8 0 0 1 19.9 11zM12 4c.9 0 2.5 2.3 2.9 7H9.1c.4-4.7 2-7 2.9-7zM8.2 6a16 16 0 0 0-1 5H4.1a8 8 0 0 1 4.1-5zM4.1 13h3.1a16 16 0 0 0 1 5 8 8 0 0 1-4.1-5zm7.9 7c-.9 0-2.5-2.3-2.9-7h5.8c-.4 4.7-2 7-2.9 7zm3.8-2a16 16 0 0 0 1-5h3.1a8 8 0 0 1-4.1 5z"
            />
          </svg>
          <span className="sr-only">Website</span>
        </a>
      </div>

      <div className="section-heading" style={{ marginTop: '2rem' }}>
        <p>Contact</p>
        <h2>Reach Me</h2>
      </div>

      <div className="timeline">
        <article className="timeline-item">
          <span>Email</span>
          <p>{profile.email}</p>
        </article>
        <article className="timeline-item">
          <span>Role</span>
          <p>{profile.role}</p>
        </article>
      </div>
    </section>
  )
}
