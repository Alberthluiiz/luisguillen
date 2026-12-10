import { PROJECTS, UI_LAB } from '../../../data/projects.js';
import Button from '../../ui/Button.jsx';
import Icon from '../../ui/Icon.jsx';
import SectionHeading from '../../ui/SectionHeading.jsx';
import TagList from '../../ui/TagList.jsx';
import ProjectCard from './ProjectCard.jsx';
import './Projects.css';

export default function Projects() {
  return (
    <section id="proyectos" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          id="projects-title"
          index="03"
          eyebrow="Proyectos"
          title="Lo que he construido"
          description="Proyectos reales y académicos publicados en mi GitHub: desde una web con panel de administración hasta aplicaciones de escritorio en Java."
        />

        <div className="projects__grid">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="lab" data-reveal>
          <div className="lab__header">
            <h3 className="lab__title">Laboratorio de interfaces</h3>
            <p className="lab__description">
              Componentes pequeños publicados en Netlify para practicar maquetación y animaciones con CSS.
            </p>
          </div>
          <ul className="lab__list">
            {UI_LAB.map((item) => (
              <li key={item.id} className="lab__item">
                <div>
                  <h4 className="lab__item-title">{item.title}</h4>
                  <p className="lab__item-text">{item.description}</p>
                  <TagList items={item.tech} size="sm" label={`Tecnologías de ${item.title}`} />
                </div>
                <a
                  className="lab__item-link"
                  href={item.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Abrir la demo de ${item.title} (se abre en una pestaña nueva)`}
                >
                  <Icon name="arrow-up-right" size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="projects__more" data-reveal>
          <p>¿Quieres ver más? Todo mi código y mis prácticas están en GitHub.</p>
          <Button href="https://github.com/Alberthluiiz?tab=repositories" variant="ghost" iconStart="github" icon="arrow-up-right" external>
            Ver todos los repositorios
          </Button>
        </div>
      </div>
    </section>
  );
}
