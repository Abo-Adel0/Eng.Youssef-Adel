import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { techGroups } from '../../data/tech.js';
import { useLanguage } from '../../context/LanguageContext.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';

const tabs = ['Frontend', 'Backend', 'Database', 'Tools'];

const iconMap = {
  HTML5: ['html5/html5-original.svg'],
  CSS3: ['css3/css3-original.svg'],
  JavaScript: ['javascript/javascript-original.svg'],
  TypeScript: ['typescript/typescript-original.svg'],
  React: ['react/react-original.svg'],
  'Next.js': ['nextjs/nextjs-original.svg', true],
  'Tailwind CSS': ['tailwindcss/tailwindcss-original.svg'],
  'Framer Motion': ['framermotion/framermotion-original.svg', true],
  Redux: ['redux/redux-original.svg'],
  Vite: ['vitejs/vitejs-original.svg'],
  'Three.js': ['threejs/threejs-original.svg', true],
  'Node.js': ['nodejs/nodejs-original.svg'],
  'Express.js': ['express/express-original.svg', true],
  'REST APIs': ['fastapi/fastapi-original.svg'],
  JWT: ['json/json-original.svg'],
  'Socket.IO': ['socketio/socketio-original.svg', true],
  MongoDB: ['mongodb/mongodb-original.svg'],
  MySQL: ['mysql/mysql-original.svg'],
  Firebase: ['firebase/firebase-original.svg'],
  Git: ['git/git-original.svg'],
  GitHub: ['github/github-original.svg', true],
  'VS Code': ['vscode/vscode-original.svg'],
  Figma: ['figma/figma-original.svg'],
  Postman: ['postman/postman-original.svg'],
  Netlify: ['netlify/netlify-original.svg'],
  Vercel: ['vercel/vercel-original.svg', true],
  Cloudinary: ['cloudinary/cloudinary-original.svg'],
  npm: ['npm/npm-original-wordmark.svg']
};

function TechLogo({ name, mark }) {
  const config = iconMap[name];
  if (!config) return <span className="tech-fallback-mark">{mark}</span>;
  const [path, invert] = config;
  return (
    <span className="tech-logo-wrap">
      <span className="tech-fallback-mark">{mark}</span>
      <img
        className={invert ? 'tech-brand-logo invert-logo' : 'tech-brand-logo'}
        src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}`}
        alt=""
        loading="lazy"
        onError={(event) => { event.currentTarget.style.display = 'none'; }}
      />
    </span>
  );
}

export default function TechStack() {
  const { t, language } = useLanguage();
  const [active, setActive] = useState(tabs[0]);
  const reduce = useReducedMotion();
  const labels = language === 'ar'
    ? { Frontend: 'الواجهات الأمامية', Backend: 'الخلفية', Database: 'قواعد البيانات', Tools: 'الأدوات' }
    : { Frontend: 'Frontend', Backend: 'Backend', Database: 'Database', Tools: 'Tools' };
  const items = useMemo(() => techGroups[active], [active]);

  return (
    <section id="stack" className="content-section section-shell stack-section stack-showcase-v86">
      <SectionHeading title={t.stackTitle} subtitle={t.stackSubtitle} />
      <div className="stack-tabs stack-tabs-v86" role="tablist">
        {tabs.map((tab) => (
          <button
            type="button"
            role="tab"
            aria-selected={active === tab}
            className={active === tab ? 'active' : ''}
            onClick={() => setActive(tab)}
            key={tab}
          >
            {labels[tab]}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          className="tech-grid tech-grid-v86"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: 0.28 }}
        >
          {items.map(({ name, mark, accent }) => (
            <motion.article
              whileHover={reduce ? undefined : { y: -6, scale: 1.015 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="tech-card tech-card-v86"
              key={name}
              style={{ '--tech-accent': accent }}
            >
              <div className="tech-icon tech-icon-v86">
                <TechLogo name={name} mark={mark} />
              </div>
              <h3>{name}</h3>
            </motion.article>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
