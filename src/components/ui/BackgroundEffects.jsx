import { useMousePosition } from '../../hooks/useMousePosition.js';

export default function BackgroundEffects() {
  const { x, y } = useMousePosition();
  return (
    <div className="background-effects" aria-hidden="true">
      <span className="orb orb-one" />
      <span className="orb orb-two" />
      <span className="ambient-grid" />
      <span className="mouse-light" style={{ transform: `translate3d(${x - 260}px,${y - 260}px,0)` }} />
      <span className="noise" />
    </div>
  );
}
