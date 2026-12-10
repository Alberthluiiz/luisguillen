import { SKILL_GROUPS } from '../../data/skills.js';
import Icon from '../ui/Icon.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import './Skills.css';

export default function Skills() {
  return (
    <section id="habilidades" className="section skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          id="skills-title"
          index="02"
          eyebrow="Habilidades"
          title="Tecnologías con las que trabajo"
          description="Sin porcentajes inventados: cada tecnología indica dónde la he aplicado."
        />

        <div className="skills__grid">
          {SKILL_GROUPS.map((group, groupIndex) => (
            <article
              key={group.id}
              className={`skill-group ${group.skills.length > 4 ? 'skill-group--wide' : ''}`}
              data-reveal
              style={{ '--reveal-delay': `${groupIndex * 90}ms` }}
              aria-labelledby={`skill-group-${group.id}`}
            >
              <header className="skill-group__header">
                <span className="skill-group__icon">
                  <Icon name={group.icon} size={22} />
                </span>
                <div>
                  <h3 id={`skill-group-${group.id}`}>{group.title}</h3>
                  <p>{group.description}</p>
                </div>
              </header>

              <ul className="skill-group__list">
                {group.skills.map((skill) => (
                  <li key={skill.name} className="skill">
                    <span className="skill__badge" aria-hidden="true">
                      {skill.abbr}
                    </span>
                    <div>
                      <p className="skill__name">{skill.name}</p>
                      <p className="skill__used">{skill.usedIn}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
