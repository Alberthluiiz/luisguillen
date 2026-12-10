/**
 * Isotipo original de Luis Guillén, con la misma geometría y colores
 * que public/logos/simbolo/simbolo-oscuro.svg. Va en línea para poder
 * animarlo con CSS sin descargar otro archivo.
 */
export default function BrandSymbol({ className, title }) {
  return (
    <svg
      className={className}
      viewBox="-75 -75 150 150"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : 'true'}
      aria-label={title}
    >
      <polygon
        className="brand-symbol__body"
        points="-30,-40 30,20 50,0 30,-20 20,-10 10,-20 30,-40 70,0 30,40 -30,-20 -50,0 -30,20 -20,10 -10,20 -30,40 -70,0"
        fill="#E6E8EC"
        stroke="#E6E8EC"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <polygon className="brand-symbol__gem brand-symbol__gem--top" points="0,-70 20,-50 0,-30 -20,-50" fill="#FF7A1A" />
      <polygon className="brand-symbol__gem brand-symbol__gem--bottom" points="0,30 20,50 0,70 -20,50" fill="#FF7A1A" />
    </svg>
  );
}
