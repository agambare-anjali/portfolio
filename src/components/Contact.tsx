import { profile } from '../data/portfolio'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact">
          <SectionHeading
            eyebrow="Contact"
            title="Let's build something together"
            description="Have a role, a project or a question in mind? The fastest way to reach me is email — I usually reply within a day."
          />

          <Reveal className="contact__panel">
            <a className="contact__email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>

            <div className="contact__actions">
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                Send a message
              </a>
              <span className="contact__location">{profile.location}</span>
            </div>

            <ul className="contact__socials">
              {profile.socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noreferrer noopener">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
