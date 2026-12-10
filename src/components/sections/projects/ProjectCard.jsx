import { trackPointer } from '../../../utils/dom.js';
import Button from '../../ui/Button.jsx';
import Icon from '../../ui/Icon.jsx';
import TagList from '../../ui/TagList.jsx';
import ProjectCover from './ProjectCover.jsx';

export default function ProjectCard({ project, index }) {
  const { id, title, kind, summary, features, tech, repo, demo, image, cover, note } = project;
  const titleId = `project-${id}`;

  return (
    <article
      className="project-card"
      aria-labelledby={titleId}
      onPointerMove={trackPointer}
      data-reveal
      style={{ '--reveal-delay': `${(index % 2) * 100}ms` }}
    >
      <div className="project-card__media">
        {image ? (
          <img src={image} alt={`Captura del proyecto ${title}`} loading="lazy" decoding="async" width="960" height="540" />
        ) : (
          <ProjectCover variant={cover} />
        )}
        <span className="project-card__number" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="project-card__body">
        <p className="project-card__kind">{kind}</p>
        <h3 id={titleId} className="project-card__title">
          {title}
        </h3>
        <p className="project-card__summary">{summary}</p>

        <ul className="project-card__features" aria-label={`Funcionalidades de ${title}`}>
          {features.map((feature) => (
            <li key={feature}>
              <Icon name="check" size={16} className="project-card__check" />
              {feature}
            </li>
          ))}
        </ul>

        <TagList items={tech} label={`Tecnologías de ${title}`} />

        <div className="project-card__footer">
          <div className="project-card__links">
            {repo && (
              <Button href={repo} variant="ghost" size="sm" iconStart="github" external aria-label={`Ver el código de ${title} en GitHub`}>
                Código
              </Button>
            )}
            {demo && (
              <Button href={demo} size="sm" icon="arrow-up-right" external aria-label={`Abrir la demo de ${title}`}>
                Ver demo
              </Button>
            )}
          </div>
          {note && <p className="project-card__note">{note}</p>}
        </div>
      </div>
    </article>
  );
}
