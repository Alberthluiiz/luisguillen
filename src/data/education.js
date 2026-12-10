/**
 * Formación y crecimiento profesional, del más reciente al más antiguo.
 *
 * Para agregar un curso, certificación o experiencia, copia este molde:
 * {
 *   id: 'curso-x',
 *   type: 'Curso' | 'Certificación' | 'Experiencia' | 'Formación académica',
 *   title: 'Nombre del curso o cargo',
 *   institution: 'Institución o empresa',   // opcional
 *   period: '2026',
 *   description: 'Qué aprendiste o qué hiciste.',
 *   status: 'Completado' | 'En curso',
 *   link: 'https://...',                    // opcional (credencial o certificado)
 * }
 */
export const EDUCATION = [
  {
    id: 'react-moderno',
    type: 'Crecimiento profesional',
    title: 'Desarrollo web moderno con React',
    period: 'Actualidad',
    description:
      'Profundizo en React, Vite y buenas prácticas de frontend construyendo proyectos reales, como Yausig Churikuna y este portafolio.',
    status: 'En curso',
  },
  {
    id: 'tecnologo',
    type: 'Formación académica',
    title: 'Tecnólogo Superior en Desarrollo de Software',
    period: '2023',
    description:
      'Formación en programación, desarrollo web y bases de datos, con proyectos de integración en PHP y MySQL.',
    status: 'Graduado',
  },
];
