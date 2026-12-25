import { useEffect } from 'react';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import CertificationsSection from './components/CertificationsSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';

export default function Portfolio() {
  // The sections do not exist until React renders, so a link such as /#projects needs a scroll here.
  // Later menu clicks and Back/Forward are handled by the browser.
  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    if (!section) return;

    const events = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
    let userMoved = false;
    const stop = () => {
      userMoved = true;
      events.forEach((name) => window.removeEventListener(name, stop));
    };
    events.forEach((name) => window.addEventListener(name, stop, { passive: true }));

    const scroll = () => section.scrollIntoView({ behavior: 'instant' });
    scroll();
    // Web fonts can move the section a little, so line it up again once they load
    document.fonts.ready.then(() => {
      if (!userMoved) scroll();
    });
    return stop;
  }, []);

  return (
    <div className="min-h-screen bg-bg text-fg">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2.5 focus:z-[60] focus:inline-flex focus:h-11 focus:items-center focus:rounded-lg focus:bg-primary focus:px-4 focus:text-sm focus:font-medium focus:text-on-primary"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <CertificationsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
