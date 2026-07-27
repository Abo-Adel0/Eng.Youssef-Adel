import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { reasons } from '../../data/reasons.js';
import SectionHeading from '../ui/SectionHeading.jsx';
import Reveal from '../ui/Reveal.jsx';

export default function WhyMe(){
  const {t,language}=useLanguage();
  return <section id="why" className="content-section section-shell">
    <SectionHeading title={t.whyTitle} subtitle={t.whySubtitle}/>
    <div className="reason-grid">{reasons.map((item,i)=>{const Icon=item.icon;const [title,text]=item[language];return <motion.article whileHover={{y:-8}} initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{delay:i*.07,duration:.5}} key={title}><div className="reason-icon"><Icon/></div><h3>{title}</h3><p>{text}</p><b>0{i+1}</b></motion.article>})}</div>
    <Reveal className="process-panel">
      <div className="process-intro"><span>{language === 'ar' ? 'طريقة العمل' : 'Workflow'}</span><h3>{t.processTitle}</h3><p>{t.processText}</p></div>
      <div className="process-steps">{t.processSteps.map(([title,text],i)=><div className="process-step" key={title}><b>{String(i+1).padStart(2,'0')}</b><div><h4>{title}</h4><p>{text}</p></div></div>)}</div>
    </Reveal>
  </section>
}
