import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { NAV_LINKS } from './data/siteData';
import IntroOverlay from './components/IntroOverlay';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustedMarquee from './components/TrustedMarquee';
import WhoWeAre from './components/WhoWeAre';
import WhatWeDo from './components/WhatWeDo';
import MaterialAtelier from './components/MaterialAtelier';
import StatsBand from './components/StatsBand';
import ProductsShowcase from './components/ProductsShowcase';
import CoreValues from './components/CoreValues';
import ProductionQuality from './components/ProductionQuality';
import GlobalPresence from './components/GlobalPresence';
import SustainabilityAwards from './components/SustainabilityAwards';
import TestimonialsCarousel from './components/TestimonialsCarousel';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import Lightbox from './components/Lightbox';

gsap.registerPlugin(ScrollTrigger);

function shouldShowIntro() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return !sessionStorage.getItem('rajsons_intro_seen');
  } catch {
    return true;
  }
}

export default function App() {
  const [showIntro, setShowIntro] = useState(() => shouldShowIntro());
  const [heroReady, setHeroReady] = useState(() => !shouldShowIntro());
  const [activeSection, setActiveSection] = useState('home');
  const [lightboxState, setLightboxState] = useState({ items: [], index: null });
  const [shortlist, setShortlist] = useState([]);

  const lenisRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

  // Initialize Lenis smooth scroll + sync with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Track active navigation section via IntersectionObserver
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.id);
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((id) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -72, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const toggleShortlist = useCallback((product) => {
    setShortlist((prev) =>
      prev.some((p) => p.id === product.id)
        ? prev.filter((p) => p.id !== product.id)
        : [...prev, product]
    );
  }, []);

  const removeShortlist = useCallback((id) => {
    setShortlist((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const openLightbox = useCallback((items, idx) => {
    const normalized = items.map((item) => ({
      title: item.title || item.name,
      category: item.category || item.type,
      caption: item.caption || item.material,
      image: item.image,
    }));
    setLightboxState({ items: normalized, index: idx });
  }, []);

  const handleIntroRevealStart = useCallback(() => setHeroReady(true), []);
  const handleIntroComplete = useCallback(() => setShowIntro(false), []);

  return (
    <div className="min-h-screen bg-[#FBF8F3] text-[#121826]">
      {/* Subtle top gold scroll progress hairline */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-[#C9A24B]"
      />

      {showIntro && (
        <IntroOverlay
          onRevealStart={handleIntroRevealStart}
          onComplete={handleIntroComplete}
        />
      )}

      <CustomCursor />
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main>
        <Hero ready={heroReady} onNavigate={handleNavigate} />
        <TrustedMarquee />
        <WhoWeAre />
        <WhatWeDo />
        <MaterialAtelier />
        <StatsBand />
        <ProductsShowcase
          onSelectProduct={openLightbox}
          shortlist={shortlist}
          onToggleShortlist={toggleShortlist}
        />
        <CoreValues />
        <ProductionQuality />
        <GlobalPresence />
        <SustainabilityAwards onOpenLightbox={openLightbox} />
        <TestimonialsCarousel onOpenLightbox={openLightbox} />
        <ContactSection
          shortlist={shortlist}
          onRemoveShortlist={removeShortlist}
          onClearShortlist={() => setShortlist([])}
        />
      </main>

      <Footer onNavigate={handleNavigate} />
      <FloatingActions onNavigate={handleNavigate} shortlistCount={shortlist.length} />

      <Lightbox
        items={lightboxState.items}
        activeIndex={lightboxState.index}
        onClose={() => setLightboxState({ items: [], index: null })}
        onChange={(nextIdx) =>
          setLightboxState((prev) => ({ ...prev, index: nextIdx }))
        }
      />
    </div>
  );
}
