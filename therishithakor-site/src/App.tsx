import { AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCallback, useEffect, useState } from 'react';
import { AbilityCardModal } from './components/AbilityCardModal';
import { DoorsSection } from './components/DoorsSection';
import { BackToTop, CookieBanner, Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HireMeModal } from './components/HireMeModal';
import { IntroLoader } from './components/IntroLoader';
import { MobileMenu } from './components/MobileMenu';
import { MyStory } from './components/MyStory';
import { PullCord } from './components/PullCord';
import { WorkModalView } from './components/WorkModalView';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [introDone, setIntroDone] = useState(false);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('rishi-mode') === 'dark';
    } catch {
      return false;
    }
  });

  const [activeSection, setActiveSection] = useState<'home' | 'works' | 'about'>('home');
  const [activeDoorId, setActiveDoorId] = useState<number | null>(null);
  const [abilityOpen, setAbilityOpen] = useState(false);
  const [hireOpen, setHireOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Sync theme attribute + meta tag
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.dataset.mode = 'dark';
    else delete root.dataset.mode;

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', darkMode ? '#1A1818' : '#E8E4E0');
    }
    try {
      localStorage.setItem('rishi-mode', darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  // GSAP subtle entrance reveal after intro completes
  useEffect(() => {
    if (!introDone) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero__left > *', {
        y: 18,
        opacity: 0,
        stagger: 0.08,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'all',
      });
      gsap.from('.doors .unit', {
        y: 18,
        stagger: 0.06,
        duration: 0.65,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#works .doors__row',
          start: 'top 92%',
          once: true,
        },
        clearProps: 'transform',
      });
    });
    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, [introDone]);

  // Track active navigation highlight on scroll
  useEffect(() => {
    const onScroll = () => {
      const worksEl = document.getElementById('works');
      const aboutEl = document.getElementById('about');
      const mid = window.innerHeight * 0.4;
      if (aboutEl && aboutEl.getBoundingClientRect().top <= mid) {
        setActiveSection('about');
      } else if (worksEl && worksEl.getBoundingClientRect().top <= mid) {
        setActiveSection('works');
      } else {
        setActiveSection('home');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleToggleMode = useCallback(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (!reduced && typeof docWithVT.startViewTransition === 'function') {
      docWithVT.startViewTransition(() => setDarkMode((prev) => !prev));
    } else {
      setDarkMode((prev) => !prev);
    }
  }, []);

  const handleGoSection = useCallback((section: 'home' | 'works' | 'about') => {
    setActiveDoorId(null);
    window.setTimeout(() => {
      if (section === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
      }
    }, 30);
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      {!introDone && <IntroLoader onComplete={() => setIntroDone(true)} />}

      <Header
        activeSection={activeSection}
        activeDoorId={activeDoorId}
        onGoSection={handleGoSection}
        onOpenDoor={(id) => setActiveDoorId(id)}
        onOpenHire={() => setHireOpen(true)}
        onOpenMenu={() => setMenuOpen(true)}
      />

      <PullCord darkMode={darkMode} onToggleMode={handleToggleMode} />

      <main id="main">
        <Hero
          onOpenHire={() => setHireOpen(true)}
          onSeeWork={() => handleGoSection('works')}
          onOpenAbilityCard={() => setAbilityOpen(true)}
        />

        <DoorsSection onOpenDoor={(id) => setActiveDoorId(id)} />

        <MyStory darkMode={darkMode} />
      </main>

      <Footer
        onOpenDoor={(id) => setActiveDoorId(id)}
        onGoSection={handleGoSection}
        onOpenHire={() => setHireOpen(true)}
      />

      <BackToTop />
      <CookieBanner />

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onGoSection={(sec) => handleGoSection(sec)}
        onOpenDoor={(id) => setActiveDoorId(id)}
        onOpenHire={() => setHireOpen(true)}
      />

      <AnimatePresence>
        {activeDoorId !== null && (
          <WorkModalView
            doorId={activeDoorId}
            onClose={() => setActiveDoorId(null)}
            onSelectDoor={(id) => setActiveDoorId(id)}
            onOpenHire={() => setHireOpen(true)}
          />
        )}
      </AnimatePresence>

      <AbilityCardModal open={abilityOpen} onClose={() => setAbilityOpen(false)} />
      <HireMeModal open={hireOpen} onClose={() => setHireOpen(false)} />
    </>
  );
}

export default App;
