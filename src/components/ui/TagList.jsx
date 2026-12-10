import './TagList.css';

/** Lista de etiquetas (tecnologías). */
export default function TagList({ items, label = 'Tecnologías', size = 'md' }) {
  return (
    <ul className={`tag-list tag-list--${size}`} aria-label={label}>
      {items.map((item) => (
        <li key={item} className="tag-list__item">
          {item}
        </li>
      ))}
    </ul>
  );
}
