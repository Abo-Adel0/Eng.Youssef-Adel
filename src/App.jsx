import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useState } from 'react';
import Loader from './components/ui/Loader.jsx';
import Navbar from './components/layout/Navbar.jsx';
import SectionDots from './components/layout/SectionDots.jsx';
import BackgroundEffects from './components/ui/BackgroundEffects.jsx';
import ScrollProgress from './components/ui/ScrollProgress.jsx';
import CustomCursor from './components/ui/CustomCursor.jsx';
import Hero from './components/sections/Hero.jsx';
import About from './components/sections/About.jsx';
import TechStack from './components/sections/TechStack.jsx';
import WhyMe from './components/sections/WhyMe.jsx';
import Projects from './components/sections/Projects.jsx';
import Contact from './components/sections/Contact.jsx';
import Footer from './components/layout/Footer.jsx';
import BackToTop from './components/ui/BackToTop.jsx';
import { useLanguage } from './context/LanguageContext.jsx';

export default function App() {
  const [loading, setLoading] = useState(true);
  const { direction, language } = useLanguage();
  const finishLoading = useCallback(() => setLoading(false), []);

  return (
    <div className="app" dir={direction}>
      <a className="skip-link" href="#main-content">{language === 'ar' ? 'انتقل إلى المحتوى' : 'Skip to content'}</a>
      <AnimatePresence mode="wait">{loading && <Loader key="loader" onComplete={finishLoading} />}</AnimatePresence>
      {!loading && (
        <motion.div className="site-reveal" initial={{ opacity: 0, y: 58 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, ease: [0.22, 1, 0.36, 1] }}>
          <ScrollProgress />
          <CustomCursor />
          <BackgroundEffects />
          <Navbar />
          <SectionDots />
          <main id="main-content">
            <Hero />
            <About />
            <TechStack />
            <WhyMe />
            <Projects />
            <Contact />
          </main>
          <Footer />
          <BackToTop />
        </motion.div>
      )}
    </div>
  );
}
