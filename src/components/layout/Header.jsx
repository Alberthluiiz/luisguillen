import { useEffect, useState } from 'react';
import { NAV_LINKS, SITE } from '../../data/site.js';
import { useActiveSection } from '../../hooks/useActiveSection.js';
import { useScrolled } from '../../hooks/useScrolled.js';
import { cx } from '../../utils/dom.js';
import Button from '../ui/Button.jsx';
import ThemeToggle from '../ui/ThemeToggle.jsx';
import './Header.css';

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled(12);
  const activeId = useActiveSection(SECTION_IDS);

  const closeMenu = () => setMenuOpen(false);

  // Con el menú móvil abierto: bloquea el scroll del fondo y cierra con Escape.
  useEffect(() => {
    document.body.classList.toggle('no-scroll', menuOpen);
    if (!menuOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('no-scroll');
    };
  }, [menuOpen]);

  // Si la pantalla pasa a tamaño escritorio, el menú móvil se cierra solo.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onChange = (event) => event.matches && setMenuOpen(false);
    desktop.addEventListener('change', onChange);
    return () => desktop.removeEventListener('change', onChange);
  }, []);

  return (
    <header className={cx('header', (scrolled || menuOpen) && 'header--solid', menuOpen && 'header--open')}>
      <div className="header__inner container">
        <a href="#inicio" className="header__brand" onClick={closeMenu} aria-label={`${SITE.name}, ir al inicio`}>
          <img
            className="header__symbol"
            src="/logos/v2/simbolo.svg"
            alt=""
            width="36"
            height="36"
          />
          <img
            className="header__wordmark logo-dark-bg"
            src="/logos/luis-guillen/luis-guillen-texto-oscuro.svg"
            alt=""
            width="126"
            height="20"
          />
          <img
            className="header__wordmark logo-light-bg"
            src="/logos/luis-guillen/luis-guillen-texto-claro.svg"
            alt=""
            width="126"
            height="20"
          />
        </a>

        <nav id="menu-principal" className="header__nav" aria-label="Principal">
          <ul className="header__list">
            {NAV_LINKS.map((link, index) => (
              <li key={link.id} style={{ '--i': index }}>
                <a
                  href={`#${link.id}`}
                  className={cx('header__link', activeId === link.id && 'is-active')}
                  aria-current={activeId === link.id ? 'location' : undefined}
                  onClick={closeMenu}
                >
                  <span className="header__link-index" aria-hidden="true">
                    0{index + 1}
                  </span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button href="#contacto" size="sm" icon="arrow-right" className="header__cta" onClick={closeMenu}>
            Hablemos
          </Button>
        </nav>

        <div className="header__tools">
          <ThemeToggle className="header__theme" />
          <button
          type="button"
          className="header__toggle"
          aria-expanded={menuOpen}
          aria-controls="menu-principal"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="header__toggle-bar" />
          <span className="header__toggle-bar" />
          </button>
        </div>
      </div>
    </header>
  );
}
