import { useTheme } from '../../hooks/useTheme.js';
import Icon from './Icon.jsx';

/** Botón para cambiar entre modo claro y oscuro. */
export default function ThemeToggle({ className }) {
  const { theme, toggle } = useTheme();
  const toLight = theme === 'dark';
  return (
    <button
      type="button"
      className={className}
      onClick={toggle}
      aria-label={toLight ? 'Activar modo claro' : 'Activar modo oscuro'}
      title={toLight ? 'Modo claro' : 'Modo oscuro'}
    >
      <Icon name={toLight ? 'sun' : 'moon'} size={20} />
    </button>
  );
}
