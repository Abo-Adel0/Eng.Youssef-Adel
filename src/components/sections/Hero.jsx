import { motion } from 'framer-motion';
import { ArrowDown, FileText, MessageCircle, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import Robot from '../ui/Robot.jsx';
import TechMarquee from '../ui/TechMarquee.jsx';

const container = { hidden: {}, show: { transition: { staggerChildren: .1, delayChildren: .1 } } };
const item = { hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: .7, ease: [0.22, 1, 0.36, 1] } } };

export default function Hero() {
  const { t, language } = useLanguage();
  return <>
    <section id="home" className="hero section-shell">
      <div className="hero-grid" />
      <motion.div className="hero-copy" variants={container} initial="hidden" animate="show">
        <motion.p className="eyebrow" variants={item}>{t.heroEyebrow}</motion.p>
        <motion.h1 variants={item}><span>{t.heroName.split(' ')[0]}</span> {t.heroName.split(' ').slice(1).join(' ')}</motion.h1>
        <motion.h2 variants={item}>{t.heroRole}<span>.</span></motion.h2>
        <motion.p className="hero-text" variants={item}>{t.heroText}</motion.p>
        <motion.div className="hero-actions" variants={item}>
          <a className="btn primary magnetic" href={`${import.meta.env.BASE_URL}cv/Youssef-Adel-CV.pdf`} target="_blank" rel="noreferrer"><FileText size={18} /><span>{language === 'ar' ? 'عرض السيرة الذاتية' : 'View CV'}</span></a>
          <a className="btn secondary magnetic" href="#contact"><MessageCircle size={18} /><span>{t.contactMe}</span></a>
        </motion.div>
        <motion.div className="hero-proof" variants={item}><ShieldCheck size={17}/><span>{language === 'ar' ? 'تنفيذ متكامل من الفكرة حتى الإطلاق' : 'End-to-end development, from concept to launch'}</span></motion.div>
        <motion.div className="trust-row" variants={item}>{t.trust.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</motion.div>
      </motion.div>
      <motion.div className="hero-visual" initial={{ opacity: 0, scale: .92, x: 40 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 1, delay: .2, ease: [0.22, 1, 0.36, 1] }}>
        <Robot />
      </motion.div>
      <a className="hero-scroll" href="#about" aria-label="Scroll to about"><ArrowDown size={16}/><span>{language === 'ar' ? 'استكشف' : 'Explore'}</span></a>
    </section>
    <TechMarquee />
  </>;
}
