/** Une nombres de clase ignorando los valores vacíos o falsos. */
export function cx(...classNames) {
  return classNames.filter(Boolean).join(' ');
}

/**
 * Guarda la posición del cursor dentro de un elemento en las variables
 * CSS --mx y --my (para el brillo de las tarjetas). Solo con mouse:
 * en pantallas táctiles no hay cursor que seguir.
 */
export function trackPointer(event) {
  if (event.pointerType !== 'mouse') return;
  const element = event.currentTarget;
  const rect = element.getBoundingClientRect();
  element.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  element.style.setProperty('--my', `${event.clientY - rect.top}px`);
}
