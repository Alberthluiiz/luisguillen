import { useCallback, useState } from 'react';

const STORAGE_KEY = 'tema';
const THEME_COLORS = { dark: '#050b17', light: '#f7f9fc' };

/** Tema actual (lo fija el script de index.html antes de pintar la página). */
function currentTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

/**
 * Tema claro/oscuro. El claro es el predeterminado (decisión de Luis, 2026-12-21);
 * si el visitante pulsa el botón, su elección se guarda en este navegador.
 */
export function useTheme() {
  const [theme, setTheme] = useState(currentTheme);

  const toggle = useCallback(() => {
    const next = theme === 'light' ? 'dark' : 'light';
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* modo privado: el cambio dura hasta recargar */
    }
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[next]);
    setTheme(next);
  }, [theme]);

  return { theme, toggle };
}
