import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { BRAND } from '../data/siteData';

const HEADLINE_LINES = [
  'Crafting Fashion Jewellery',
  "for the World's",
  'Leading Brands',
];

export default function Hero({ ready, onNavigate }) {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const insetY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#121826] pt-28 pb-24 sm:pt-32 sm:pb-20 lg:pt-28 lg:pb-16"
    >
      {/* Subtle architectural gold grid hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-7xl border-x border-[#C9A24B]/[0.07]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-[#C9A24B]/[0.06] blur-[120px]"
      />

      {/* Main Split Editorial Layout */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Editorial Copy & CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-[#C9A24B]" />
              <span className="eyebrow text-[#C9A24B]">
                Rajsons Impex Pvt. Ltd. · Noida · Est. 1996
              </span>
            </motion.div>

            {/* Line-by-line mask reveal headline */}
            <h1 className="font-editorial text-[2.6rem] font-normal leading-[1.04] tracking-[-0.015em] text-[#FBF8F3] sm:text-6xl xl:text-[4.55rem]">
              {HEADLINE_LINES.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    initial={prefersReduced ? false : { y: '108%' }}
                    animate={ready ? { y: '0%' } : { y: '108%' }}
                    transition={{
                      duration: 0.9,
                      delay: 0.16 + i * 0.11,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`block ${i === 2 ? 'italic text-[#DFC078]' : ''}`}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.8, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#FBF8F3]/78 sm:text-lg"
            >
              {BRAND.subtext} An audited OEM &amp; ODM atelier delivering brass, natural stone,
              Swarovski, and Sterling Silver 925 jewellery to global retail houses.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.8, delay: 0.66, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4"
            >
              <a
                href="#products"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('products');
                }}
                className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#C9A24B] bg-[#C9A24B] px-7 py-3.5 text-xs font-medium tracking-[0.18em] text-[#121826] uppercase transition-all duration-300 hover:bg-[#d8b45f]"
              >
                <span className="relative z-10 flex items-center gap-2.5">
                  Explore Collection
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#FBF8F3]/35 bg-transparent px-7 py-3.5 text-xs font-medium tracking-[0.18em] text-[#FBF8F3] uppercase transition-all duration-300 hover:border-[#C9A24B] hover:text-[#C9A24B]"
              >
                Get a Quote
              </a>
            </motion.div>

            {/* Editorial Heritage Micro-Bar */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={ready ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.85 }}
              className="mt-10 grid grid-cols-3 gap-4 border-t border-[#C9A24B]/20 pt-6 sm:max-w-lg"
            >
              <div>
                <p className="font-editorial text-2xl text-[#DFC078] sm:text-3xl">30+</p>
                <p className="mt-0.5 text-[11px] tracking-wider text-[#FBF8F3]/60 uppercase">
                  Years Export
                </p>
              </div>
              <div>
                <p className="font-editorial text-2xl text-[#DFC078] sm:text-3xl">10,000+</p>
                <p className="mt-0.5 text-[11px] tracking-wider text-[#FBF8F3]/60 uppercase">
                  Archive Designs
                </p>
              </div>
              <div>
                <p className="font-editorial text-2xl text-[#DFC078] sm:text-3xl">80%</p>
                <p className="mt-0.5 text-[11px] tracking-wider text-[#FBF8F3]/60 uppercase">
                  Women Artisans
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right: Luxury Editorial Portrait + Floating Studio Inset */}
          <div className="relative lg:col-span-5">
            <motion.div
              style={{ y: prefersReduced ? 0 : portraitY }}
              className="relative mx-auto max-w-md lg:max-w-none"
            >
              {/* Outer decorative offset gold frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 hidden rounded-[2.25rem] border border-[#C9A24B]/25 sm:block"
              />

              <div className="relative overflow-hidden rounded-[1.75rem] border border-[#C9A24B]/45 bg-[#192235]">
                <motion.img
                  src={BRAND.aboutImage}
                  alt="Model wearing Rajsons India layered gold and semi-precious stone necklace"
                  initial={prefersReduced ? false : { scale: 1.15 }}
                  animate={ready ? { scale: 1 } : { scale: 1.15 }}
                  transition={{ duration: 2.1, ease: [0.22, 1, 0.36, 1] }}
                  className="aspect-[4/4.7] w-full object-cover object-top will-change-transform"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121826]/70 via-transparent to-transparent" />

                {/* Top-right Silver 925 badge */}
                <div className="absolute top-4 right-4 flex items-center gap-2 rounded-full border border-[#C9A24B]/50 bg-[#121826]/85 px-3.5 py-1.5 backdrop-blur-sm">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#C9A24B]" />
                  <span className="eyebrow text-[9px] text-[#FBF8F3]">
                    Prop 65 · Silver 925
                  </span>
                </div>

                {/* Bottom caption inside frame (right-aligned so it clears the left studio inset) */}
                <div className="absolute right-4 bottom-4 left-4 flex items-end justify-end text-right text-[#FBF8F3] sm:pl-36">
                  <div>
                    <p className="eyebrow text-[9px] text-[#C9A24B]">Seasonal Atelier</p>
                    <p className="font-editorial text-lg leading-tight">
                      Layered Natural Stone &amp; 18K Gold Brass
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Studio Jewellery Inset (desktop/tablet) */}
              <motion.div
                style={{ y: prefersReduced ? 0 : insetY }}
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                transition={{ duration: 0.9, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="hidden overflow-hidden rounded-2xl border border-[#C9A24B]/50 bg-[#FBF8F3] p-2 shadow-[0_20px_50px_rgba(0,0,0,0.45)] sm:absolute sm:-bottom-8 sm:-left-10 sm:block sm:w-40 xl:w-44"
              >
                <img
                  src="/images/2021/06/18-1.jpg"
                  alt="Brass Choker Necklace"
                  className="aspect-square w-full rounded-xl object-cover"
                />
                <p className="mt-2 text-center font-editorial text-xs font-medium text-[#121826]">
                  14K Brass Choker
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        type="button"
        onClick={() => onNavigate('clients')}
        initial={prefersReduced ? false : { opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, delay: 1.05 }}
        aria-label="Scroll down"
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[#FBF8F3]/60 transition-colors hover:text-[#C9A24B] lg:flex"
      >
        <span className="eyebrow text-[9px]">Scroll</span>
        <motion.span
          animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-3.5 w-3.5 text-[#C9A24B]" strokeWidth={1.5} />
        </motion.span>
      </motion.button>
    </section>
  );
}
