import { sectionIds } from '../../data/navigation.js';
import { useActiveSection } from '../../hooks/useActiveSection.js';
export default function SectionDots(){const active=useActiveSection(sectionIds);return <aside className="section-dots">{sectionIds.map(id=><a key={id} className={active===id?'active':''} href={`#${id}`} aria-label={`Go to ${id}`}/>)}</aside>}
