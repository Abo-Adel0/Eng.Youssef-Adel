import { FileText, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { useScrolled } from '../../hooks/useScrolled.js';
import { useActiveSection } from '../../hooks/useActiveSection.js';
import { sectionIds } from '../../data/navigation.js';

export default function Navbar() {
  const { t, language } = useLanguage();
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const close = () => setOpen(false);
    const onKeyDown = (event) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('resize', close);
    window.addEventListener('keydown', onKeyDown);
    return () => { window.removeEventListener('resize', close); window.removeEventListener('keydown', onKeyDown); };
  }, []);

  return (
    <header className={`navbar navbar-v85 ${scrolled ? 'scrolled' : ''}`}>
      <a href="#home" className="brand brand-v85" aria-label="Youssef Adel home">
        <svg className="ya-logo" viewBox="0 0 64 64" aria-hidden="true">
          <defs><linearGradient id="yalogo" x1="0" x2="1"><stop stopColor="#687cff"/><stop offset="1" stopColor="#40dcff"/></linearGradient></defs>
          <path d="M7 12l15 20L7 52h10l15-20-15-20H7Zm22 0 15 20-15 20h10l15-20-15-20H29Z" fill="url(#yalogo)"/>
          <path d="M29 12h8L22 52h-8l15-40Z" fill="#5e8cff" opacity=".72"/>
        </svg>
        <span className="brand-copy"><strong>{language === 'ar' ? 'يوسف عادل' : 'Youssef Adel'}</strong><small>{language === 'ar' ? 'مطور ويب متكامل' : 'Full Stack Developer'}</small></span>
      </a>

      <nav id="primary-navigation" aria-label={language === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'} className={open ? 'open' : ''}>
        {sectionIds.map((id, i) => <a className={activeSection === id ? 'active' : ''} key={id} href={`#${id}`} onClick={() => setOpen(false)}>{t.nav[i]}</a>)}
      </nav>

      <div className="nav-actions">
        <a className="resume-button" href={`${import.meta.env.BASE_URL}cv/Youssef-Adel-CV.pdf`} target="_blank" rel="noreferrer"><FileText size={16}/><span>{language === 'ar' ? 'عرض CV' : 'View CV'}</span></a>
        <button type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="primary-navigation" className="menu-btn" onClick={() => setOpen(v => !v)}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  );
}
