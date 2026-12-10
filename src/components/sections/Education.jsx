import { EDUCATION } from '../../data/education.js';
import Icon from '../ui/Icon.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import './Education.css';

const ICON_BY_TYPE = {
  'Formación académica': 'graduation',
  Curso: 'book',
  Certificación: 'check',
  Experiencia: 'terminal',
};

export default function Education() {
  return (
    <section id="formacion" className="section education" aria-labelledby="education-title">
      <div className="container">
        <SectionHeading
          id="education-title"
          index="04"
          eyebrow="Formación"
          title="Formación y aprendizaje"
          description="Mi base académica y lo que sigo aprendiendo. Esta línea de tiempo crece con cada curso, certificación y experiencia."
        />

        <ol className="timeline">
          {EDUCATION.map((item, index) => (
            <li key={item.id} className="timeline__item" data-reveal style={{ '--reveal-delay': `${index * 90}ms` }}>
              <span className="timeline__node" aria-hidden="true">
                <Icon name={ICON_BY_TYPE[item.type] ?? 'sparkles'} size={18} />
              </span>

              <article className="timeline__card">
                <header className="timeline__header">
                  <p className="timeline__type">{item.type}</p>
                  <span className={`timeline__status ${item.status === 'En curso' ? 'is-current' : ''}`}>
                    {item.status}
                  </span>
                </header>
                <h3 className="timeline__title">{item.title}</h3>
                {item.institution && <p className="timeline__institution">{item.institution}</p>}
                <p className="timeline__period">{item.period}</p>
                <p className="timeline__description">{item.description}</p>
                {item.link && (
                  <a className="timeline__link" href={item.link} target="_blank" rel="noopener noreferrer">
                    Ver credencial <Icon name="arrow-up-right" size={16} />
                    <span className="visually-hidden"> (se abre en una pestaña nueva)</span>
                  </a>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
