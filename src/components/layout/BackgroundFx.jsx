import './BackgroundFx.css';

/**
 * Fondo decorativo fijo: rejilla tecnológica y luces suaves.
 * Solo CSS (sin canvas ni JavaScript) para no afectar el rendimiento.
 */
export default function BackgroundFx() {
  return (
    <div className="bg-fx" aria-hidden="true">
      <div className="bg-fx__grid" />
      <div className="bg-fx__glow bg-fx__glow--a" />
      <div className="bg-fx__glow bg-fx__glow--b" />
      <div className="bg-fx__glow bg-fx__glow--c" />
      <div className="bg-fx__noise" />
    </div>
  );
}
