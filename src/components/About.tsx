import { aboutParagraphs, responsibilities } from '../data/portfolio'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="About"
          title="Building reliable interfaces for complex industries"
          description="Seven years across telecommunications and banking, focused on the front end from component to pipeline."
        />

        <div className="about__grid">
          <Reveal className="about__copy">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </Reveal>

          <div className="about__cards">
            {responsibilities.map((card, index) => (
              <Reveal key={card.title} delay={index * 0.08} className="about__card">
                <span className="about__cardIndex" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
