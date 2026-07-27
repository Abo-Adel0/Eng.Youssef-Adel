import { useEffect, useState } from 'react';

export function useMousePosition() {
  const [position, setPosition] = useState({ x: -500, y: -500 });

  useEffect(() => {
    if (!window.matchMedia('(pointer:fine)').matches) return undefined;
    const onMove = (event) => setPosition({ x: event.clientX, y: event.clientY });
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return position;
}
