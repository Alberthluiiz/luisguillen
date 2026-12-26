/**
 * Datos generales del sitio.
 * Cambia aquí tu información y se actualiza en toda la página.
 */
export const SITE = {
  name: 'Luis Guillén',
  brand: 'Alberth Luiiz',
  role: 'Desarrollador de Software',
  location: 'Quito, Ecuador',
  email: 'luisguillen290301@gmail.com',
  url: 'https://luisguillen.netlify.app',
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
/** Web del estudio de Luis (sitio aparte). */
export const STUDIO_URL = 'https://lg-digital-studio.netlify.app/';

export const SOCIAL_LINKS = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handle: '097 923 8796',
    href: `https://wa.me/593979238796?text=${encodeURIComponent('Hola Alberth, vi su portafolio y me gustaría conversar.')}`,
    icon: 'whatsapp',
    external: true,
  },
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
  // Perfiles personales de Luis (no la página de Facebook del estudio).
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'LuiizAlberthoO',
    href: 'https://www.facebook.com/LuiizAlberthoO/',
    icon: 'facebook',
    external: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@luiiz_alberth',
    href: 'https://www.instagram.com/luiiz_alberth/',
    icon: 'instagram',
    external: true,
  },
  {
    id: 'studio',
    label: 'LG Digital Studio',
    handle: 'lg-digital-studio.netlify.app',
    href: STUDIO_URL,
    icon: 'globe',
    external: true,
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
