import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'tema';
const THEME_COLORS = { dark: '#050b17', light: '#f7f9fc' };

/** Tema actual (lo fija el script de index.html antes de pintar la página). */
function currentTheme() {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

/**
 * Tema claro/oscuro. Sin elección guardada se sigue el tema del sistema (y sus cambios);
 * al pulsar el botón, la elección se guarda en este navegador.
 */
export function useTheme() {
  const [theme, setTheme] = useState(currentTheme);

  const apply = useCallback((next) => {
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[next]);
    setTheme(next);
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: light)');
    const onChange = (event) => {
      let saved = null;
      try {
        saved = localStorage.getItem(STORAGE_KEY);
      } catch {
        /* sin almacenamiento: se sigue al sistema */
      }
      if (!saved) apply(event.matches ? 'light' : 'dark');
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [apply]);

  const toggle = useCallback(() => {
    const next = theme === 'light' ? 'dark' : 'light';
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* modo privado: el cambio dura hasta recargar */
    }
    apply(next);
  }, [theme, apply]);

  return { theme, toggle };
}
