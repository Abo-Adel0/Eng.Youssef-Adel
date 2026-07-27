import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.matchMedia('(pointer:fine)').matches) return undefined;
    let x = -100; let y = -100; let ringX = -100; let ringY = -100; let frame;
    const move = (event) => { x = event.clientX; y = event.clientY; setVisible(true); };
    const leave = () => setVisible(false);
    const over = (event) => setActive(Boolean(event.target.closest('a,button,.tech-card,.project-card')));
    const animate = () => {
      ringX += (x - ringX) * .16;
      ringY += (y - ringY) * .16;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${x}px,${y}px,0)`;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${ringX}px,${ringY}px,0)`;
      frame = requestAnimationFrame(animate);
    };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerleave', leave);
    window.addEventListener('pointerover', over);
    frame = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerleave', leave);
      window.removeEventListener('pointerover', over);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <>
    <div ref={dotRef} className={`cursor-dot ${visible ? 'visible' : ''}`} />
    <div ref={ringRef} className={`cursor-ring ${active ? 'active' : ''} ${visible ? 'visible' : ''}`} />
  </>;
}
