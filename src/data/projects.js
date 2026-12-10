/**
 * Proyectos del portafolio. Todos existen en github.com/Alberthluiiz.
 *
 * Para agregar uno nuevo copia este molde:
 * {
 *   id: 'mi-proyecto',              // único, sin espacios
 *   title: 'Nombre',
 *   kind: 'Tipo de proyecto',
 *   summary: 'Una o dos frases.',
 *   features: ['Funcionalidad 1', 'Funcionalidad 2'],
 *   tech: ['React', 'CSS'],
 *   repo: 'https://github.com/...',  // o null
 *   demo: 'https://...netlify.app',  // o null si no está publicado
 *   image: '/images/projects/mi-proyecto.webp', // captura opcional
 *   cover: 'store' | 'ring' | 'contacts' | 'mines', // ilustración si no hay captura
 *   note: 'Texto aclaratorio opcional',
 * }
 */
export const PROJECTS = [
  {
    id: 'yausig-churikuna',
    title: 'Yausig Churikuna',
    kind: 'Sitio web + panel de administración',
    summary:
      'Web para una tienda de ropa indígena en Quito. Los clientes arman su pedido y lo envían por WhatsApp, y la dueña actualiza el catálogo desde un panel sin tocar código.',
    features: [
      'Catálogo con filtros y detalle por talla, color y cantidad',
      'Pedido que se envía directamente por WhatsApp',
      'Panel /admin con inicio de sesión para editar productos, precios, fotos y ofertas',
      'Galería, horario y redes editables desde el panel',
    ],
    tech: ['React 19', 'Vite', 'Supabase', 'React Router', 'Zustand', 'Bootstrap 5'],
    repo: 'https://github.com/Alberthluiiz/yausing-web',
    demo: null,
    cover: 'store',
  },
  {
    id: 'control-de-cuadres',
    title: 'Control de Cuadres',
    kind: 'Aplicación web progresiva (PWA)',
    summary:
      'App que funciona sin conexión para registrar los cuadres de caja de cada turno, calcular la eficiencia del mes y exportar el historial.',
    features: [
      'Funciona sin internet, pensada para el celular',
      'Eficiencia mensual con meta del 80 % y gráfico por estación',
      'Órdenes de trabajo con estados e historial de cambios',
      'Exportación a Excel (.xlsx) generada en el propio dispositivo',
    ],
    tech: ['JavaScript', 'HTML', 'CSS', 'PWA'],
    repo: 'https://github.com/Alberthluiiz/PWA-Control',
    demo: null,
    cover: 'ring',
    note: 'En uso privado de prueba, sin demo pública.',
  },
  {
    id: 'gestion-de-contactos',
    title: 'Gestión de Contactos',
    kind: 'Aplicación de escritorio en Java',
    summary:
      'Aplicación para registrar, editar y organizar contactos, estructurada con los patrones MVC y DAO y migrada a Maven.',
    features: [
      'Arquitectura MVC con una capa DAO separada',
      'Interfaz disponible en español, inglés y francés',
      'Exportación de contactos y servicio en formato JSON',
      'Proyecto gestionado con Maven',
    ],
    tech: ['Java', 'Swing', 'Maven', 'MVC', 'DAO'],
    repo: 'https://github.com/Alberthluiiz/GestionContactosMaven',
    demo: null,
    cover: 'contacts',
  },
  {
    id: 'buscaminas',
    title: 'Buscaminas en consola',
    kind: 'Juego en Java · POO',
    summary:
      'Versión del clásico Buscaminas para la terminal, desarrollada como examen final de Programación Orientada a Objetos.',
    features: [
      'Tablero de 10 × 10 con 10 minas aleatorias',
      'Explorar celdas o marcarlas como sospechosas',
      'Validación de datos y manejo de excepciones',
      'Diseño modular con encapsulamiento y herencia',
    ],
    tech: ['Java', 'POO'],
    repo: 'https://github.com/Alberthluiiz/Guillen_Luis_Examen_final',
    demo: null,
    cover: 'mines',
  },
];

/** Prácticas de interfaz publicadas en Netlify (componentes pequeños). */
export const UI_LAB = [
  {
    id: 'menu-animado',
    title: 'Menú animado',
    description: 'Barra de navegación con iconos y transiciones en CSS.',
    tech: ['HTML', 'CSS'],
    demo: 'https://guillenluis-menuanimado.netlify.app/',
  },
  {
    id: 'barra-de-busqueda',
    title: 'Barra de búsqueda',
    description: 'Campo de búsqueda de estilo oscuro con iconos de voz y lupa.',
    tech: ['HTML', 'CSS'],
    demo: 'https://guillenluis-barra-de-busqueda.netlify.app/',
  },
  {
    id: 'card-coleccionable',
    title: 'Card coleccionable',
    description: 'Tarjeta de personaje con imagen, estadísticas y fondo decorativo.',
    tech: ['HTML', 'CSS'],
    demo: 'https://guillenluis-cardpokemon.netlify.app/',
  },
];
