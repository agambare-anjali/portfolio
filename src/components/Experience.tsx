import { experience } from '../data/portfolio'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked"
          description="Two companies, one continuous thread: front-end software that people rely on every day."
        />

        <ol className="timeline">
          {experience.map((role, index) => (
            <Reveal key={role.company} delay={index * 0.08} className="timeline__item">
              <span className="timeline__marker" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>

              <div className="timeline__body">
                <div className="timeline__head">
                  <div>
                    <h3>{role.role}</h3>
                    <p className="timeline__company">
                      {role.company}
                      <span className="timeline__domain">{role.domain}</span>
                    </p>
                  </div>
                  <span className={`timeline__period${role.current ? ' is-current' : ''}`}>
                    {role.period}
                  </span>
                </div>

                <p className="timeline__summary">{role.summary}</p>

                <ul className="timeline__achievements">
                  {role.achievements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
