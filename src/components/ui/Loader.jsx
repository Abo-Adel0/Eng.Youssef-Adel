import { motion } from 'framer-motion';
import { Code2, Globe2, Terminal } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext.jsx';

export default function Loader({ onComplete }) {
  const { language } = useLanguage();
  const [progress, setProgress] = useState(1);
  const [stage, setStage] = useState('loading');

  useEffect(() => {
    const startedAt = performance.now();
    let frame;
    const tick = (now) => {
      const elapsed = now - startedAt;
      const next = Math.max(1, Math.min(100, Math.round((elapsed / 1500) * 100)));
      setProgress(next);
      if (elapsed < 1500) {
        frame = requestAnimationFrame(tick);
      } else {
        setStage('welcome');
        window.setTimeout(() => onComplete?.(), 1250);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onComplete]);

  return (
    <motion.div className="loader" exit={{ opacity: 0, y: -22 }} transition={{ duration: .65, ease: [0.22, 1, 0.36, 1] }}>
      <div className="loader-aura" />
      {stage === 'loading' ? (
        <motion.div className="loader-stage" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
          <div className="loader-mark">YA<span>.</span></div>
          <div className="loader-copy">
            <p>{language === 'ar' ? 'جارٍ تجهيز البورتفوليو' : 'Loading Portfolio'}</p>
            <strong>{progress}%</strong>
          </div>
          <div className="loader-track"><motion.span animate={{ scaleX: progress / 100 }} /></div>
          <small>{language === 'ar' ? 'تصميم · تطوير · أداء' : 'Design · Development · Performance'}</small>
        </motion.div>
      ) : (
        <motion.div className="loader-welcome" initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, ease: [0.22, 1, 0.36, 1] }}>
          <div className="loader-symbols"><Globe2/><Code2/><Terminal/></div>
          <h2>{language === 'ar' ? 'مرحبًا بك في معرض أعمالي' : 'Welcome to my portfolio'}</h2>
          <div className="terminal-line"><span>&gt;</span><i /></div>
        </motion.div>
      )}
    </motion.div>
  );
}
