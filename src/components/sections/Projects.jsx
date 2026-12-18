import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { projects } from '../../data/projects.js';
import SectionHeading from '../ui/SectionHeading.jsx';

const filters = { all: 'All', fullstack: 'Platforms', frontend: 'Websites', store: 'E-commerce', bot: 'Bots' };

export default function Projects() {
  const { t, language } = useLanguage();
  const [filter, setFilter] = useState('all');
  const visible = projects.filter(p => filter === 'all' || p.category === filter);
  return <section id="projects" className="content-section section-shell">
    <SectionHeading title={t.projectsTitle} subtitle={t.projectsSubtitle} />
    <div className="work-tabs" role="group" aria-label="Filter projects">
      {Object.entries(filters).map(([key, label]) =>
        <button key={key} aria-pressed={key === filter} onClick={() => setFilter(key)}>{label}</button>
      )}
    </div>
    <div className="work-grid" data-filter={filter}>
      {visible.map(project => <article className="work-card" key={project.id}>
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
          <div className={project.category === "bot" ? "work-screen bot-screen" : "work-screen"}>
            <img src={project.image} alt="" loading="lazy" />
          </div>
          <div className="project-body-v6">
            <div className="project-meta"><small>{project.type[language]}</small></div>
            <h3>{project.name[language]}</h3>
            <p>{project.description[language]}</p>
            <div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
            <strong>{project.category === "bot" ? "Open in Telegram" : "Visit website"} <ArrowUpRight size={16}/></strong>
          </div>
        </a>
      </article>)}
    </div>
  </section>;
}
