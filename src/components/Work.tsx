import { projects } from '../data/portfolio'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Work() {
  return (
    <section id="work" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects I've shipped"
          description="A cross-section of portals, dashboards and flows from both industries — names and details are representative."
        />

        <div className="work__grid">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={(index % 3) * 0.08} className="work__card">
              <div className="work__cardTop">
                <span className="work__domain">{project.domain}</span>
                <span className="work__year">{project.year}</span>
              </div>

              <h3>{project.title}</h3>
              <p className="work__summary">{project.summary}</p>

              <ul className="work__highlights">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>

              <ul className="work__tags">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
