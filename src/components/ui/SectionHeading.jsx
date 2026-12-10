import './SectionHeading.css';

/** Encabezado común de sección: número, etiqueta, título y descripción. */
export default function SectionHeading({ id, index, eyebrow, title, description, align = 'start' }) {
  return (
    <header className={`section-heading section-heading--${align}`} data-reveal>
      <p className="section-heading__eyebrow">
        <span className="section-heading__index">{index}</span>
        {eyebrow}
      </p>
      <h2 id={id} className="section-heading__title">
        {title}
      </h2>
      {description && <p className="section-heading__description">{description}</p>}
    </header>
  );
}
