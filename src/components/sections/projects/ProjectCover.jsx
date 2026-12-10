/**
 * Ilustraciones vectoriales para proyectos sin captura publicada.
 * Representan la idea de cada proyecto; no simulan capturas reales.
 */
function StoreArt() {
  const cards = [0, 1, 2, 3, 4, 5];
  return (
    <g>
      {cards.map((i) => {
        const x = 48 + (i % 3) * 66;
        const y = 30 + Math.floor(i / 3) * 66;
        return (
          <g key={i}>
            <rect x={x} y={y} width="56" height="56" rx="8" className="pc-panel" />
            <rect x={x + 6} y={y + 6} width="44" height="26" rx="5" className={i === 1 ? 'pc-accent' : 'pc-soft'} />
            <rect x={x + 6} y={y + 38} width="30" height="4" rx="2" className="pc-line" />
            <rect x={x + 6} y={y + 46} width="18" height="4" rx="2" className="pc-line-strong" />
          </g>
        );
      })}
      <g transform="translate(246 92)">
        <rect width="64" height="50" rx="12" className="pc-bubble" />
        <rect x="10" y="12" width="40" height="5" rx="2.5" className="pc-on-bubble" />
        <rect x="10" y="23" width="28" height="5" rx="2.5" className="pc-on-bubble" />
        <circle cx="50" cy="36" r="5" className="pc-orange" />
      </g>
    </g>
  );
}

function RingArt() {
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const bars = [62, 44, 30, 22, 14];
  return (
    <g>
      <g transform="translate(96 90)">
        <circle r={radius} className="pc-ring-track" />
        <circle
          r={radius}
          className="pc-ring"
          strokeDasharray={`${circumference * 0.92} ${circumference}`}
          transform="rotate(-90)"
        />
        <line x1="0" y1={-radius - 8} x2="0" y2={-radius + 8} className="pc-ring-goal" transform="rotate(288)" />
        <text y="8" textAnchor="middle" className="pc-ring-text">
          92%
        </text>
      </g>
      {bars.map((h, i) => (
        <g key={h}>
          <rect x={186 + i * 22} y={136 - h} width="14" height={h} rx="4" className="pc-accent" />
          <rect x={186 + i * 22} y={136 - h - 8} width="14" height="6" rx="3" className={i === 1 ? 'pc-orange' : 'pc-soft'} />
        </g>
      ))}
      <rect x="182" y="142" width="112" height="3" rx="1.5" className="pc-line" />
    </g>
  );
}

function ContactsArt() {
  const rows = [0, 1, 2, 3];
  return (
    <g>
      <rect x="40" y="26" width="240" height="128" rx="12" className="pc-panel" />
      {['ES', 'EN', 'FR'].map((lang, i) => (
        <g key={lang} transform={`translate(${186 + i * 30} 36)`}>
          <rect width="26" height="16" rx="8" className={i === 0 ? 'pc-accent' : 'pc-soft'} />
          <text x="13" y="11.5" textAnchor="middle" className="pc-chip-text">
            {lang}
          </text>
        </g>
      ))}
      {rows.map((i) => (
        <g key={i} transform={`translate(56 ${64 + i * 22})`}>
          <circle cx="8" cy="8" r="8" className={i === 0 ? 'pc-orange' : 'pc-accent'} />
          <rect x="24" y="2" width={90 - i * 8} height="5" rx="2.5" className="pc-line-strong" />
          <rect x="24" y="11" width={60 + i * 6} height="4" rx="2" className="pc-line" />
          <rect x="176" y="4" width="32" height="8" rx="4" className="pc-soft" />
        </g>
      ))}
    </g>
  );
}

function MinesArt() {
  const size = 13;
  const flags = new Set([12, 27, 58, 73]);
  const open = new Set([0, 1, 2, 10, 11, 20, 21, 22, 30, 31, 40, 41, 42, 50, 51, 60, 61, 62, 63, 70, 71, 72]);
  const numbers = { 2: '1', 11: '2', 22: '1', 31: '3', 42: '2', 51: '1', 63: '2', 72: '1' };
  const cells = Array.from({ length: 100 }, (_, i) => i);
  return (
    <g transform="translate(95 25)">
      {cells.map((i) => {
        const x = (i % 10) * size;
        const y = Math.floor(i / 10) * size;
        const isOpen = open.has(i);
        return (
          <g key={i}>
            <rect x={x} y={y} width={size - 2} height={size - 2} rx="2" className={isOpen ? 'pc-cell-open' : 'pc-cell'} />
            {numbers[i] && (
              <text x={x + 5.5} y={y + 8.5} textAnchor="middle" className="pc-cell-text">
                {numbers[i]}
              </text>
            )}
            {flags.has(i) && <path d={`M${x + 3} ${y + 9}V${y + 2}l6 2.5-6 2.5`} className="pc-flag" />}
          </g>
        );
      })}
    </g>
  );
}

const ART = { store: StoreArt, ring: RingArt, contacts: ContactsArt, mines: MinesArt };

export default function ProjectCover({ variant }) {
  const Art = ART[variant] ?? StoreArt;
  return (
    <svg className="project-cover" viewBox="0 0 320 180" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={`pc-glow-${variant}`} cx="50%" cy="0%" r="90%">
          <stop offset="0%" stopColor="#2f7bff" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#050b17" stopOpacity="0" />
        </radialGradient>
        <pattern id={`pc-grid-${variant}`} width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M16 0H0V16" fill="none" stroke="rgba(125,165,255,0.08)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="320" height="180" fill="#081327" />
      <rect width="320" height="180" fill={`url(#pc-grid-${variant})`} />
      <rect width="320" height="180" fill={`url(#pc-glow-${variant})`} />
      <Art />
    </svg>
  );
}
