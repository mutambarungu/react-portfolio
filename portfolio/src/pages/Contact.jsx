import { useProfile } from '../useProfile'

export default function Contact() {
  const { profile } = useProfile()

  return (
    <section className="section-block">
      <div className="section-heading">
        <p>Contact</p>
        <h1>Let’s build something bold.</h1>
      </div>

      <p className="about-copy">
        Send a quick message or email me directly at {profile.email}.
      </p>

      <form className="contact-form">
        <label>
          Name
          <input type="text" name="name" placeholder="Your name" />
        </label>
        <label>
          Email
          <input type="email" name="email" placeholder="you@example.com" />
        </label>
        <label>
          Project idea
          <textarea name="message" rows="5" placeholder="Tell me what you want to create" />
        </label>
        <button type="button" className="btn btn-solid">
          Send message
        </button>
      </form>
    </section>
  )
}
