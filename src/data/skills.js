/**
 * Habilidades organizadas por categoría.
 * Sin porcentajes: cada tecnología muestra dónde la he aplicado de verdad.
 * Para agregar una nueva, copia un objeto { name, abbr, usedIn } dentro del grupo.
 */
export const SKILL_GROUPS = [
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'layers',
    description: 'La base con la que construyo interfaces web.',
    skills: [
      { name: 'HTML', abbr: 'HT', usedIn: 'Estructura semántica y accesible en todos mis sitios' },
      { name: 'CSS', abbr: 'CS', usedIn: 'Diseño responsive, variables y animaciones' },
      { name: 'JavaScript', abbr: 'JS', usedIn: 'Lógica de la PWA Control de Cuadres' },
      { name: 'React', abbr: 'Re', usedIn: 'Yausig Churikuna y este portafolio' },
    ],
  },
  {
    id: 'herramientas',
    title: 'Herramientas',
    icon: 'terminal',
    description: 'Lo que uso cada día para escribir y versionar código.',
    skills: [
      { name: 'Git', abbr: 'Gi', usedIn: 'Control de versiones en cada proyecto' },
      { name: 'GitHub', abbr: 'GH', usedIn: 'Repositorios públicos de proyectos y prácticas' },
      { name: 'Visual Studio Code', abbr: 'VS', usedIn: 'Mi editor de trabajo diario' },
    ],
  },
  {
    id: 'otras',
    title: 'Otras tecnologías',
    icon: 'code',
    description: 'Aplicadas en proyectos publicados en mi GitHub.',
    skills: [
      { name: 'Vite', abbr: 'Vi', usedIn: 'Entorno de desarrollo de mis proyectos React' },
      { name: 'Supabase', abbr: 'Su', usedIn: 'Base de datos, login y fotos en Yausig Churikuna' },
      { name: 'Bootstrap', abbr: 'Bs', usedIn: 'Maquetación de interfaces' },
      { name: 'Java', abbr: 'Ja', usedIn: 'POO, MVC y DAO en aplicaciones de escritorio' },
      { name: 'Maven', abbr: 'Mv', usedIn: 'Gestión del proyecto Gestión de Contactos' },
      { name: 'PHP', abbr: 'Ph', usedIn: 'Sistemas web de integración' },
      { name: 'Laravel', abbr: 'La', usedIn: 'Proyectos web de práctica' },
      { name: 'MySQL', abbr: 'My', usedIn: 'Base de datos del sistema de inventario GIVZ' },
    ],
  },
];
