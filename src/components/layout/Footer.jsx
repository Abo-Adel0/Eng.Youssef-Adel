import { ArrowUp, Code2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { socials } from '../../data/socials.js';
export default function Footer(){
  const {t,language}=useLanguage();
  return <footer className="footer-v6"><div className="section-shell footer-inner-v6"><div><a href="#home" className="brand">YA<span>.</span></a><p>{language==='ar'?'تجارب ويب سريعة، واضحة، وقابلة للتوسع.':'Fast, thoughtful, and scalable web experiences.'}</p></div><div className="footer-center-v6"><Code2 size={15}/><span>{t.footer}</span></div><div className="footer-actions-v6"><a href={socials.github} target="_blank" rel="noreferrer">GitHub</a><a href="#contact">{language==='ar'?'تواصل':'Contact'}</a><a className="back-top" href="#home" aria-label="Back to top"><ArrowUp size={17}/></a></div></div></footer>
}
