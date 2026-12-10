import { SITE } from '../../data/site.js';
import { useFileExists } from '../../hooks/useFileExists.js';
import BrandSymbol from '../ui/BrandSymbol.jsx';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import './Hero.css';

export default function Hero() {
  const hasCv = useFileExists(SITE.cvUrl, 'pdf');

  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__eyebrow" data-reveal>
            <span className="hero__eyebrow-brand">{SITE.brand}</span>
            <span className="hero__eyebrow-sep" aria-hidden="true" />
            <Icon name="map-pin" size={15} />
            {SITE.location}
          </p>

          <h1 id="hero-title" className="hero__title" data-reveal style={{ '--reveal-delay': '80ms' }}>
            {SITE.name}
            <span className="hero__role text-gradient">{SITE.role}</span>
          </h1>

          <p className="hero__tagline" data-reveal style={{ '--reveal-delay': '160ms' }}>
            Código claro, interfaces cuidadas y ganas constantes de aprender.
          </p>

          <p className="hero__lead" data-reveal style={{ '--reveal-delay': '220ms' }}>
            Tecnólogo Superior en Desarrollo de Software. Construyo sitios y aplicaciones web con HTML, CSS,
            JavaScript y React, y convierto lo que aprendo en proyectos que resuelven problemas reales.
          </p>

          <div className="hero__actions" data-reveal style={{ '--reveal-delay': '300ms' }}>
            <Button href="#proyectos" icon="arrow-down">
              Ver proyectos
            </Button>
            <Button href="#contacto" variant="ghost" iconStart="mail">
              Contáctame
            </Button>
            {hasCv && (
              <Button href={SITE.cvUrl} variant="subtle" iconStart="download" download="cv-luis-guillen.pdf">
                Descargar CV
              </Button>
            )}
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__halo" />
          <div className="hero__orbit hero__orbit--outer">
            <span className="hero__orbit-dot" />
          </div>
          <div className="hero__orbit hero__orbit--inner">
            <span className="hero__orbit-dot hero__orbit-dot--orange" />
          </div>
          <BrandSymbol className="hero__symbol" />

          <div className="hero__code">
            <div className="hero__code-bar">
              <span />
              <span />
              <span />
              <p>luis.js</p>
            </div>
            <pre>
              <code>
                <span className="tk-key">const</span> <span className="tk-var">luis</span> = {'{'}
                {'\n  '}rol: <span className="tk-str">'Desarrollador'</span>,
                {'\n  '}stack: [<span className="tk-str">'React'</span>, <span className="tk-str">'JS'</span>],
                {'\n  '}aprendiendo: <span className="tk-bool">true</span>,
                {'\n'}
                {'}'};
              </code>
            </pre>
          </div>
        </div>
      </div>

      <a href="#sobre-mi" className="hero__scroll" aria-label="Bajar a la sección Sobre mí">
        <span className="hero__scroll-line" />
      </a>
    </section>
  );
}
