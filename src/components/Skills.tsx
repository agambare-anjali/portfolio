import { learning, skillGroups } from '../data/portfolio'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Skills"
          title="The tools I reach for"
          description="A front-end toolkit sharpened by shipping production software, plus the delivery glue that gets it to users."
        />

        <div className="skills__grid">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.08} className="skills__card">
              <div className="skills__cardHead">
                <h3>{group.title}</h3>
                <span>{group.blurb}</span>
              </div>
              <ul className="skills__chips">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="skills__learning">
          <div className="skills__learningBadge">{learning.note}</div>
          <div>
            <h3>{learning.name}</h3>
            <p>{learning.body}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
