import { ArrowUpRight, Check, Copy, Facebook, Github, Instagram, Mail, MessageCircle, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { socials } from '../../data/socials.js';
import SectionHeading from '../ui/SectionHeading.jsx';

const links=[['GitHub',Github,socials.github],['Facebook',Facebook,socials.facebook],['Instagram',Instagram,socials.instagram],['Telegram',Send,socials.telegram],['WhatsApp',MessageCircle,socials.whatsapp]];
const email = 'yousseefadell0@gmail.com';

export default function Contact(){
  const {t, language}=useLanguage();
  const [copied,setCopied]=useState(false);
  const [form,setForm]=useState({name:'',email:'',message:''});

  const copyEmail=async()=>{
    try { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(()=>setCopied(false),1800); } catch { window.location.href=`mailto:${email}`; }
  };
  const submit=(event)=>{
    event.preventDefault();
    const subject=encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body=encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href=`mailto:${email}?subject=${subject}&body=${body}`;
  };

  return <section id="contact" className="content-section section-shell">
    <SectionHeading title={t.contactTitle} subtitle={t.contactText}/>
    <motion.div className="contact-layout-v6" initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}}>
      <div className="contact-info-v6">
        <span className="contact-kicker">{language==='ar'?'تواصل مباشر':'DIRECT CONTACT'}</span>
        <h3>{language==='ar'?'ابدأ المحادثة بالطريقة المناسبة لك.':'Start the conversation your way.'}</h3>
        <p>{language==='ar'?'أرسل تفاصيل فكرتك، وسأراجع الهدف والمتطلبات قبل بدء التنفيذ.':'Share the idea, goal, and key requirements so the project can begin with a clear direction.'}</p>
        <div className="email-row-v6"><a href={socials.email}><Mail/><span><small>Email</small><strong>{email}</strong></span></a><button type="button" onClick={copyEmail} aria-label="Copy email">{copied?<Check size={18}/>:<Copy size={18}/>}</button></div>
        <div className="social-grid-v6">{links.map(([label,Icon,href])=><a href={href} target="_blank" rel="noreferrer" key={label}><Icon/><span>{label}</span><ArrowUpRight size={15}/></a>)}</div>
      </div>
      <form className="contact-form-v6" onSubmit={submit}>
        <div><label htmlFor="name">{language==='ar'?'الاسم':'Name'}</label><input id="name" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder={language==='ar'?'اسمك':'Your name'}/></div>
        <div><label htmlFor="email">{language==='ar'?'البريد الإلكتروني':'Email'}</label><input id="email" type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="name@example.com"/></div>
        <div><label htmlFor="message">{language==='ar'?'تفاصيل المشروع':'Project details'}</label><textarea id="message" required minLength="20" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder={language==='ar'?'اكتب فكرة المشروع والهدف والخصائص الأساسية...':'Tell me about the idea, goal, and essential features...'}/></div>
        <button className="submit-contact" type="submit">{language==='ar'?'إرسال عبر البريد':'Send via Email'}<Send size={17}/></button>
        <small>{language==='ar'?'سيتم فتح تطبيق البريد على جهازك لإرسال الرسالة.':'Your email app will open with the message prepared.'}</small>
      </form>
    </motion.div>
  </section>
}
