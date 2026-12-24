import { useCallback, useState } from 'react';

const THEME_COLORS = { dark: '#050b17', light: '#f7f9fc' };

/**
 * Tema claro/oscuro. La web siempre se abre en claro, por enlace o QR
 * (decisión de Luis, 2026-12-24): la elección dura la visita y no se guarda.
 */
export function useTheme() {
  const [theme, setTheme] = useState('light');

  const toggle = useCallback(() => {
    const next = theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[next]);
    setTheme(next);
  }, [theme]);

  return { theme, toggle };
}
