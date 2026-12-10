import { useState } from 'react';
import { SITE } from '../../../data/site.js';
import Button from '../../ui/Button.jsx';
import Icon from '../../ui/Icon.jsx';

const FORM_NAME = 'contacto'; // Debe coincidir con el formulario oculto de index.html
const EMPTY_FORM = { nombre: '', email: '', mensaje: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values) {
  const errors = {};
  if (values.nombre.trim().length < 2) errors.nombre = 'Escribe tu nombre.';
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Escribe un correo válido, por ejemplo nombre@empresa.com.';
  if (values.mensaje.trim().length < 10) errors.mensaje = 'Cuéntame un poco más (mínimo 10 caracteres).';
  return errors;
}

/**
 * Formulario conectado a Netlify Forms: los mensajes llegan al panel de
 * Netlify (Forms) y se pueden reenviar al correo. Incluye un campo trampa
 * oculto (bot-field) contra el spam.
 */
export default function ContactForm() {
  const [values, setValues] = useState(EMPTY_FORM);
  const [botField, setBotField] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    const firstInvalid = Object.keys(validationErrors)[0];
    if (firstInvalid) {
      document.getElementById(`campo-${firstInvalid}`)?.focus();
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          'form-name': FORM_NAME,
          nombre: values.nombre.trim(),
          email: values.email.trim(),
          mensaje: values.mensaje.trim(),
          'bot-field': botField,
        }).toString(),
      });
      if (!response.ok) throw new Error(`Respuesta ${response.status}`);
      setValues(EMPTY_FORM);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const fieldProps = (name) => ({
    id: `campo-${name}`,
    name,
    value: values[name],
    onChange: handleChange,
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `error-${name}` : undefined,
  });

  const fieldError = (name) =>
    errors[name] && (
      <p id={`error-${name}`} className="form__error">
        <Icon name="alert" size={15} />
        {errors[name]}
      </p>
    );

  return (
    <form className="form" name={FORM_NAME} method="POST" onSubmit={handleSubmit} noValidate>
      <input type="hidden" name="form-name" value={FORM_NAME} />

      {/* Campo trampa: invisible para personas, los bots suelen llenarlo */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="bot-field">No llenes este campo</label>
        <input
          id="bot-field"
          name="bot-field"
          tabIndex={-1}
          autoComplete="off"
          value={botField}
          onChange={(event) => setBotField(event.target.value)}
        />
      </div>

      <div className="form__row">
        <div className="form__field">
          <label htmlFor="campo-nombre">Nombre</label>
          <input type="text" autoComplete="name" placeholder="Tu nombre" {...fieldProps('nombre')} />
          {fieldError('nombre')}
        </div>

        <div className="form__field">
          <label htmlFor="campo-email">Correo electrónico</label>
          <input type="email" autoComplete="email" inputMode="email" placeholder="nombre@empresa.com" {...fieldProps('email')} />
          {fieldError('email')}
        </div>
      </div>

      <div className="form__field">
        <label htmlFor="campo-mensaje">Mensaje</label>
        <textarea rows={5} placeholder="Cuéntame sobre tu proyecto u oportunidad" {...fieldProps('mensaje')} />
        {fieldError('mensaje')}
      </div>

      <div className="form__actions">
        <Button type="submit" icon="send" disabled={status === 'sending'}>
          {status === 'sending' ? 'Enviando…' : 'Enviar mensaje'}
        </Button>

        <div className="form__status" role="status" aria-live="polite">
          {status === 'success' && (
            <p className="form__feedback form__feedback--success">
              <Icon name="check" size={18} />
              ¡Gracias! Tu mensaje llegó correctamente. Te responderé pronto.
            </p>
          )}
          {status === 'error' && (
            <p className="form__feedback form__feedback--error">
              <Icon name="alert" size={18} />
              <span>
                No se pudo enviar el mensaje. Escríbeme directamente a{' '}
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
              </span>
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
