import Icon from './Icon.jsx';
import { cx } from '../../utils/dom.js';
import './Button.css';

/**
 * Botón reutilizable. Con `href` se renderiza como enlace; sin él, como <button>.
 * variant: 'primary' | 'ghost' | 'subtle'
 */
export default function Button({
  href,
  variant = 'primary',
  size = 'md',
  icon,
  iconStart,
  external = false,
  className,
  children,
  ...rest
}) {
  const classes = cx('btn', `btn--${variant}`, size !== 'md' && `btn--${size}`, className);

  const content = (
    <>
      {iconStart && <Icon name={iconStart} className="btn__icon" size={18} />}
      <span>{children}</span>
      {icon && <Icon name={icon} className="btn__icon btn__icon--end" size={18} />}
    </>
  );

  if (href) {
    const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    return (
      <a href={href} className={classes} {...externalProps} {...rest}>
        {content}
        {external && <span className="visually-hidden"> (se abre en una pestaña nueva)</span>}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}
