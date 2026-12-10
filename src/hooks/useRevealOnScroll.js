import { useEffect } from 'react';

/**
 * Muestra con una animación suave los elementos con [data-reveal]
 * cuando entran en pantalla. Si la persona prefiere menos movimiento,
 * el contenido aparece directamente.
 */
export function useRevealOnScroll(selector = '[data-reveal]') {
  useEffect(() => {
    const elements = document.querySelectorAll(selector);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -6% 0px' },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [selector]);
}
