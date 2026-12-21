import { useId } from 'react';

/**
 * Símbolo de la marca v2 (opción A, 2026-12-21): el isotipo original de Luis Guillén
 * con el degradado azul–cian y los dos rombos naranjas. Misma geometría que
 * public/logos/v2/simbolo.svg. Va en línea para poder animarlo con CSS.
 */
export default function BrandSymbol({ className, title }) {
  // useId evita choques de id del degradado si el símbolo aparece varias veces.
  const gradientId = `lg-grad-${useId().replace(/:/g, '')}`;

  return (
    <svg
      className={className}
      viewBox="-75 -75 150 150"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : 'true'}
      aria-label={title}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2563EB" />
          <stop offset="1" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      <polygon
        className="brand-symbol__body"
        points="-30,-40 30,20 50,0 30,-20 20,-10 10,-20 30,-40 70,0 30,40 -30,-20 -50,0 -30,20 -20,10 -10,20 -30,40 -70,0"
        fill={`url(#${gradientId})`}
        stroke={`url(#${gradientId})`}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <polygon className="brand-symbol__gem brand-symbol__gem--top" points="0,-70 20,-50 0,-30 -20,-50" fill="#FF7A1A" />
      <polygon className="brand-symbol__gem brand-symbol__gem--bottom" points="0,30 20,50 0,70 -20,50" fill="#FF7A1A" />
    </svg>
  );
}
