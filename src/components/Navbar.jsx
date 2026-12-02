import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/siteData';

export default function Navbar({ activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    if (mobileOpen) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#C9A24B]/20 bg-[#FBF8F3]/95 py-3 shadow-[0_4px_30px_rgba(18,24,38,0.06)] backdrop-blur-md'
            : 'border-b border-[#FBF8F3]/10 bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 xl:px-10">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="flex shrink-0 items-center focus:outline-none"
            aria-label="Rajsons India Home"
          >
            <img
              src={BRAND.logo}
              alt="Rajsons India"
              className={`h-8 w-auto object-contain transition-all duration-500 sm:h-10 xl:h-11 ${
                scrolled ? 'brightness-0' : 'brightness-0 invert'
              }`}
            />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-4 lg:flex xl:gap-7"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative whitespace-nowrap py-1 text-[11px] font-medium tracking-[0.09em] uppercase transition-colors duration-300 xl:text-[13px] ${
                    scrolled
                      ? isActive
                        ? 'text-[#121826]'
                        : 'text-[#7A6E62] hover:text-[#121826]'
                      : isActive
                        ? 'text-[#FBF8F3]'
                        : 'text-[#FBF8F3]/80 hover:text-[#FBF8F3]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-x-0 -bottom-1 h-[1.5px] bg-[#C9A24B]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Hamburger */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#C9A24B] bg-[#C9A24B] px-5 py-2.5 text-[11px] font-medium tracking-[0.15em] text-[#121826] uppercase transition-all duration-300 hover:bg-[#b8913d] lg:inline-flex xl:gap-2 xl:px-6 xl:text-xs"
            >
              Get a Quote
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
                scrolled
                  ? 'border-[#121826]/25 text-[#121826] hover:border-[#C9A24B]'
                  : 'border-[#FBF8F3]/35 text-[#FBF8F3] hover:border-[#C9A24B]'
              }`}
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[110] flex flex-col justify-between bg-[#121826] px-6 py-6 text-[#FBF8F3] lg:hidden"
          >
            <div className="relative z-20 flex items-center justify-between border-b border-[#C9A24B]/20 pb-5">
              <img
                src={BRAND.logo}
                alt="Rajsons India"
                className="h-9 w-auto object-contain brightness-0 invert"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setMobileOpen(false);
                }}
                aria-label="Close navigation menu"
                className="relative z-30 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#C9A24B]/50 bg-[#121826] text-[#FBF8F3] active:bg-[#C9A24B] active:text-[#121826]"
              >
                <X className="pointer-events-none h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            <nav aria-label="Mobile Navigation" className="my-auto flex flex-col gap-2 py-4">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className={`flex items-baseline justify-between border-b border-[#FBF8F3]/8 py-2.5 font-editorial text-3xl transition-colors ${
                    activeSection === item.id ? 'text-[#C9A24B]' : 'text-[#FBF8F3]/90 hover:text-[#C9A24B]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-xs tracking-[0.2em] text-[#C9A24B]/60">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4 border-t border-[#C9A24B]/20 pt-5">
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, 'contact')}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C9A24B] py-3.5 text-xs font-medium tracking-[0.18em] text-[#121826] uppercase"
              >
                Get a Quote
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="text-center text-xs text-[#FBF8F3]/55">
                Noida, India · {BRAND.emails[0]}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
