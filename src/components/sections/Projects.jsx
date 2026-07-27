import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { projects } from '../../data/projects.js';
import SectionHeading from '../ui/SectionHeading.jsx';

export default function Projects() {
  const { t, language } = useLanguage();
  return <section id="projects" className="content-section section-shell">
    <SectionHeading title={t.projectsTitle} subtitle={t.projectsSubtitle} />
    <motion.div layout className="projects-grid-v6">
      {projects.map((project, index) => <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: .18 }}
        transition={{ duration: .55, delay: index * .08 }}
        className={`project-card-v6 ${project.featured ? 'featured' : ''}`}
        key={project.id}
      >
        <a className="project-preview-v6 project-live-cover" href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`${language === 'ar' ? 'فتح المعاينة الحية لمشروع' : 'Open live demo for'} ${project.name[language]}`}>
          <img src={project.image} alt={project.name[language]} loading="lazy" />
          <div className="project-cover-shade" />
          <span className="project-index">0{project.id}</span>
          <span className="live-overlay">{language === 'ar' ? 'معاينة مباشرة' : 'Live Demo'} <ArrowUpRight size={18}/></span>
        </a>
        <div className="project-body-v6">
          <div className="project-meta"><small>{project.type[language]}</small><span>{String(index + 1).padStart(2, '0')}</span></div>
          <h3>{project.name[language]}</h3>
          <p>{project.description[language]}</p>
          <div className="project-stack">{project.stack.map(technology => <span key={technology}>{technology}</span>)}</div>
        </div>
      </motion.article>)}
    </motion.div>
  </section>;
}
