import { techGroups } from '../../data/tech.js';

const items = [...techGroups.Frontend.slice(0, 6), ...techGroups.Backend.slice(0, 3), ...techGroups.Database.slice(0, 3)];

export default function TechMarquee() {
  const loop = [...items, ...items];
  return <div className="tech-marquee" aria-label="Technology stack"><div className="tech-marquee-track">{loop.map(({ name, mark }, index) => <span key={`${name}-${index}`}><b>{mark}</b>{name}</span>)}</div></div>;
}
