import Experience from './Experience.jsx';
import { CheckCircle2, Code2, LayoutDashboard, Rocket, ServerCog } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import Reveal from '../ui/Reveal.jsx';

const capabilityIcons = [LayoutDashboard, ServerCog, Code2, Rocket];

export default function About() {
  const { t } = useLanguage();
  return (
    <section id="about" className="content-section section-shell">
      <SectionHeading title={t.aboutTitle} subtitle={t.aboutSubtitle} />
      <Experience />
      <div className="about-layout">
        <Reveal className="about-card">
          <span className="section-number">01</span>
          <p>{t.aboutText}</p>
          <div className="about-points">
            {t.aboutPoints.map(point => <div key={point}><CheckCircle2 size={18}/><span>{point}</span></div>)}
          </div>
        </Reveal>
        <div className="capability-grid">
          {t.capabilities.map((capability, index) => {
            const Icon = capabilityIcons[index];
            return <Reveal key={capability[0]} delay={index * .07} className="capability-card">
              <Icon size={22}/><b>0{index + 1}</b><h3>{capability[0]}</h3><p>{capability[1]}</p>
            </Reveal>;
          })}
        </div>
      </div>
      <Reveal className="about-stats" delay={.1}>
        {t.aboutStats.map(([value,label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
      </Reveal>
    </section>
  );
}
