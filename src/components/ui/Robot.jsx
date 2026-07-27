import { useEffect, useRef } from 'react';

export default function Robot() {
  const sceneRef = useRef(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return undefined;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let raf = 0;

    const handlePointerMove = (event) => {
      const rect = scene.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height * 0.38;
      target.x = Math.max(-1, Math.min(1, (event.clientX - centerX) / (window.innerWidth * 0.42)));
      target.y = Math.max(-1, Math.min(1, (event.clientY - centerY) / (window.innerHeight * 0.46)));
    };

    const resetLook = () => {
      target.x = 0;
      target.y = 0;
    };

    const animate = () => {
      current.x += (target.x - current.x) * 0.075;
      current.y += (target.y - current.y) * 0.075;

      scene.style.setProperty('--look-x', `${current.x * 24}deg`);
      scene.style.setProperty('--look-y', `${current.y * -15}deg`);
      scene.style.setProperty('--face-x', `${current.x * 8}px`);
      scene.style.setProperty('--face-y', `${current.y * 5}px`);
      scene.style.setProperty('--antenna-x', `${current.x * 3}px`);
      raf = window.requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', resetLook);
    raf = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', resetLook);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={sceneRef} className="classic-robot-scene" aria-label="Interactive robot following the cursor">
      <div className="classic-robot-aura" />
      <div className="classic-robot-ring classic-ring-one" />
      <div className="classic-robot-ring classic-ring-two" />

      <div className="classic-robot-float">
        <div className="classic-robot-body">
          <div className="classic-robot-shoulder left" />
          <div className="classic-robot-shoulder right" />
          <div className="classic-robot-arm left"><span /></div>
          <div className="classic-robot-arm right"><span /></div>
          <div className="classic-robot-torso">
            <div className="classic-chest-panel" />
            <div className="classic-core"><i /></div>
            <div className="classic-body-line" />
          </div>
          <div className="classic-robot-neck"><i /><i /><i /></div>

          <div className="classic-robot-head-wrap">
            <div className="classic-antenna"><span /></div>
            <div className="classic-ear left" />
            <div className="classic-ear right" />
            <div className="classic-robot-head">
              <div className="classic-head-highlight" />
              <div className="classic-robot-face">
                <div className="classic-face-content">
                  <b className="classic-eye left" />
                  <b className="classic-eye right" />
                  <span className="classic-mouth" />
                </div>
                <div className="classic-face-gloss" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="classic-robot-shadow" />
    </div>
  );
}
