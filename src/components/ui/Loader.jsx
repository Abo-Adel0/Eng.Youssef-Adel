import { motion, useReducedMotion } from 'framer-motion';
import { useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext.jsx';

export default function Loader({ onComplete }) {
  const { language } = useLanguage();
  const reduced = useReducedMotion();
  useEffect(() => {
    const timer = window.setTimeout(onComplete, reduced ? 0 : 750);
    return () => window.clearTimeout(timer);
  }, [onComplete, reduced]);

  if (reduced) return null;
  return (
    <motion.div className="loader" exit={{ opacity: 0 }} transition={{ duration: .28 }}>
      <div className="loader-stage">
        <div className="loader-mark">YA<span>.</span></div>
        <small>{language === 'ar' ? 'مرحبًا بك في معرض أعمالي' : 'Welcome to my portfolio'}</small>
        <div className="loader-track"><motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: .68, ease: 'easeOut' }} /></div>
      </div>
    </motion.div>
  );
}
