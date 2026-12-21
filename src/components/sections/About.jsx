import { SITE, STUDIO_URL } from '../../data/site.js';
import Icon from '../ui/Icon.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import './About.css';

const FACTS = [
  { icon: 'map-pin', label: 'Ubicación', value: SITE.location },
  { icon: 'graduation', label: 'Formación', value: 'Tecnólogo Superior · 2023' },
  { icon: 'code', label: 'Enfoque', value: 'Desarrollo web con React' },
  { icon: 'globe', label: 'En la web', value: SITE.brand },
];

const PRINCIPLES = [
  {
    icon: 'sparkles',
    title: 'Aprender construyendo',
    text: 'Convierto cada tema nuevo en un proyecto práctico y lo publico en GitHub para medir mi avance.',
  },
  {
    icon: 'code',
    title: 'Código que se entiende',
    text: 'Nombres claros, piezas pequeñas y documentación pensada para la persona que venga después.',
  },
  {
    icon: 'users',
    title: 'Pensar en quien lo usa',
    text: 'Accesibilidad, diseño adaptable y detalles que hacen que una herramienta sea fácil de usar.',
  },
];

export default function About() {
  return (
    <section id="sobre-mi" className="section about" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading
          id="about-title"
          index="01"
          eyebrow="Sobre mí"
          title="Tecnología, curiosidad y constancia"
        />

        <div className="about__grid">
          <div className="about__text" data-reveal>
            <p className="about__lead">
              Soy {SITE.name}, Tecnólogo Superior en Desarrollo de Software, y en la web me encuentras como{' '}
              <strong>{SITE.brand}</strong>. Me apasiona la tecnología y entender cómo funcionan las cosas por
              dentro.
            </p>
            <p>
              Empecé con la programación orientada a objetos, las estructuras de datos y aplicaciones en Java, además
              de PHP y bases de datos. Hoy mi foco está en el desarrollo web: HTML, CSS, JavaScript y React, para
              construir interfaces que se vean bien y funcionen todavía mejor.
            </p>
            <p>
              Aprendo construyendo. Una web para un negocio local, una app que funciona sin conexión o un gestor de
              contactos con arquitectura MVC: cada proyecto es una oportunidad para practicar buenas prácticas y
              resolver problemas concretos.
            </p>
            <p>
              Mi objetivo es crecer como desarrollador dentro de un equipo donde pueda aportar, aprender de personas
              con más experiencia y participar en productos que tengan un impacto real.
            </p>
            <p>
              Además llevo <strong>LG Digital Studio</strong>, donde creo menús digitales, catálogos y páginas web
              para negocios de Quito.
            </p>
            <a className="about__studio-link" href={STUDIO_URL} target="_blank" rel="noopener noreferrer">
              Visitar LG Digital Studio
              <Icon name="arrow-up-right" size={16} />
              <span className="visually-hidden"> (se abre en una pestaña nueva)</span>
            </a>

            <dl className="about__facts">
              {FACTS.map((fact) => (
                <div key={fact.label} className="about__fact">
                  <dt>
                    <Icon name={fact.icon} size={16} />
                    {fact.label}
                  </dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <ul className="about__principles" aria-label="Mi forma de trabajar">
            {PRINCIPLES.map((principle, index) => (
              <li
                key={principle.title}
                className="about__principle"
                data-reveal
                style={{ '--reveal-delay': `${index * 90}ms` }}
              >
                <span className="about__principle-icon">
                  <Icon name={principle.icon} size={22} />
                </span>
                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
