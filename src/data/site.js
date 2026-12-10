/**
 * Datos generales del sitio.
 * Cambia aquí tu información y se actualiza en toda la página.
 */
export const SITE = {
  name: 'Luis Guillén',
  brand: 'AlberthLuiiz',
  role: 'Desarrollador de Software',
  location: 'Quito, Ecuador',
  email: 'luisguillen290301@gmail.com',
  url: 'https://guillenluis-landingpage.netlify.app',
  /**
   * Ruta de tu CV dentro de /public. El botón "Descargar CV" solo aparece
   * si el archivo existe, así que nunca queda un enlace roto.
   * Guarda el PDF exactamente en: public/images/cv-luis-guillen.pdf
   */
  cvUrl: '/images/cv-luis-guillen.pdf',
};

/** Secciones del menú: el id debe coincidir con el id de cada <section>. */
export const NAV_LINKS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'formacion', label: 'Formación' },
  { id: 'contacto', label: 'Contacto' },
];

/**
 * Perfiles profesionales. Para agregar uno nuevo (por ejemplo LinkedIn),
 * descomenta el molde de abajo y cambia la URL.
 */
export const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@Alberthluiiz',
    href: 'https://github.com/Alberthluiiz',
    icon: 'github',
    external: true,
  },
  {
    id: 'email',
    label: 'Correo',
    handle: SITE.email,
    href: `mailto:${SITE.email}`,
    icon: 'mail',
    external: false,
  },
  // {
  //   id: 'linkedin',
  //   label: 'LinkedIn',
  //   handle: 'Luis Guillén',
  //   href: 'https://www.linkedin.com/in/TU-USUARIO',
  //   icon: 'linkedin',
  //   external: true,
  // },
];
