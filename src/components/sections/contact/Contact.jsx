import { useState } from 'react';
import { SITE, SOCIAL_LINKS } from '../../../data/site.js';
import Icon from '../../ui/Icon.jsx';
import SectionHeading from '../../ui/SectionHeading.jsx';
import ContactForm from './ContactForm.jsx';
import './Contact.css';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Si el navegador no permite copiar, el enlace mailto sigue disponible.
      setCopied(false);
    }
  };

  return (
    <section id="contacto" className="section contact" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div className="contact__intro">
          <SectionHeading
            id="contact-title"
            index="05"
            eyebrow="Contacto"
            title="Construyamos algo juntos"
            description="¿Tienes una oportunidad laboral, un proyecto o una idea? Escríbeme y te responderé lo antes posible."
          />

          <ul className="contact__channels" data-reveal>
            {SOCIAL_LINKS.map((link) => (
              <li key={link.id} className="contact__channel">
                <a
                  className="contact__channel-link"
                  href={link.href}
                  {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="contact__channel-icon">
                    <Icon name={link.icon} size={22} />
                  </span>
                  <span className="contact__channel-text">
                    <span className="contact__channel-label">{link.label}</span>
                    <span className="contact__channel-value">{link.handle}</span>
                  </span>
                  <Icon name="arrow-up-right" size={18} className="contact__channel-arrow" />
                  {link.external && <span className="visually-hidden"> (se abre en una pestaña nueva)</span>}
                </a>

                {link.id === 'email' && (
                  <button
                    type="button"
                    className="contact__copy"
                    onClick={copyEmail}
                    aria-label={copied ? 'Correo copiado' : 'Copiar correo electrónico'}
                  >
                    <Icon name={copied ? 'check' : 'copy'} size={18} />
                  </button>
                )}
              </li>
            ))}
          </ul>

          <p className="contact__location" data-reveal>
            <Icon name="map-pin" size={16} />
            {SITE.location}
          </p>
        </div>

        <div className="contact__panel" data-reveal style={{ '--reveal-delay': '120ms' }}>
          <h3 className="contact__panel-title">Envíame un mensaje</h3>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
