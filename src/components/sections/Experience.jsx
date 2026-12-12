import { BriefcaseBusiness } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import Reveal from '../ui/Reveal.jsx';

// Track the reported tenure without inventing a precise hiring date.
const reportedOn = new Date(2026, 11, 12);
function monthsSinceReport(today) {
  const months = (today.getFullYear() - reportedOn.getFullYear()) * 12
    + today.getMonth() - reportedOn.getMonth();
  return Math.max(0, months - Number(today.getDate() < reportedOn.getDate()));
}

const positions = [
  { company: '3AQRAB Organization', months: 2, current: true },
  { company: 'Falcons Organization', months: 6, current: false },
];

export default function Experience() {
  const { language } = useLanguage();
  const ar = language === 'ar';
  const duration = new Intl.NumberFormat(language, { style: 'unit', unit: 'month', unitDisplay: 'long' });
  const elapsed = monthsSinceReport(new Date());
  return (
    <Reveal className="experience-panel">
      <section aria-labelledby="experience-title" id="experience">
        <h3 id="experience-title">
          <BriefcaseBusiness size={20} aria-hidden="true" />
          {ar ? 'الخبرة العملية' : 'Work experience'}
        </h3>
        <ol className="experience-list">
          {positions.map(({ company, months, current }) => (
            <li key={company}>
              <div className="position-heading">
                <h4 dir="ltr">{company}</h4>
                {current && <span className="current-role">{ar ? 'حاليًا' : 'Current'}</span>}
              </div>
              <p>{ar ? 'مبرمج' : 'Software Developer'} <span aria-hidden="true">·</span> {duration.format(months + (current ? elapsed : 0))}</p>
            </li>
          ))}
        </ol>
      </section>
    </Reveal>
  );
}
