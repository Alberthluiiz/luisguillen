import { NAV_LINKS, SITE, SOCIAL_LINKS } from '../../data/site.js';
import Icon from '../ui/Icon.jsx';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <img
              className="logo-dark-bg"
              src="/logos/v2/luis-guillen-oscuro.svg"
              alt={`${SITE.name} · Digital Studio`}
              width="248"
              height="70"
              decoding="async"
            />
            <img
              className="logo-light-bg"
              src="/logos/v2/luis-guillen-claro.svg"
              alt={`${SITE.name} · Digital Studio`}
              width="248"
              height="70"
              decoding="async"
            />
            <p className="footer__tagline">
              {SITE.brand} · Construyendo soluciones con código claro y diseño cuidado.
            </p>
          </div>

          <nav className="footer__nav" aria-label="Navegación del pie de página">
            <h2 className="footer__heading">Navegación</h2>
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__social">
            <h2 className="footer__heading">Enlaces</h2>
            <ul>
              {SOCIAL_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <Icon name={link.icon} size={18} />
                    {link.label}
                    {link.external && <span className="visually-hidden"> (se abre en una pestaña nueva)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {year} {SITE.name} · {SITE.brand}. Todos los derechos reservados.
          </p>
          <a href="#inicio" className="footer__top-link">
            Volver arriba
            <Icon name="arrow-up" size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
