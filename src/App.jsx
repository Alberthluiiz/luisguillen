import BackgroundFx from './components/layout/BackgroundFx.jsx';
import Footer from './components/layout/Footer.jsx';
import Header from './components/layout/Header.jsx';
import About from './components/sections/About.jsx';
import Contact from './components/sections/contact/Contact.jsx';
import Education from './components/sections/Education.jsx';
import Hero from './components/sections/Hero.jsx';
import Projects from './components/sections/projects/Projects.jsx';
import Skills from './components/sections/Skills.jsx';
import { useRevealOnScroll } from './hooks/useRevealOnScroll.js';

/**
 * Página única con secciones ancladas. Para agregar una sección nueva:
 * 1. Crea su componente en components/sections/
 * 2. Agrégalo aquí, dentro de <main>
 * 3. Añade su id a NAV_LINKS en data/site.js
 */
export default function App() {
  useRevealOnScroll();

  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <BackgroundFx />
      <Header />
      <main id="contenido">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
