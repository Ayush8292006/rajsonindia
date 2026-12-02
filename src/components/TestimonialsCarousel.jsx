import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { FEATURED_REVIEWS } from '../data/siteData';
import RevealHeading from './RevealHeading';
import LuxuryImage from './LuxuryImage';

export default function TestimonialsCarousel({ onOpenLightbox }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (paused || prefersReduced) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % FEATURED_REVIEWS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused, prefersReduced]);

  const goPrev = () =>
    setIndex((prev) => (prev - 1 + FEATURED_REVIEWS.length) % FEATURED_REVIEWS.length);
  const goNext = () => setIndex((prev) => (prev + 1) % FEATURED_REVIEWS.length);

  // Build visible window of 3 cards on desktop
  const visibleItems = [
    FEATURED_REVIEWS[index],
    FEATURED_REVIEWS[(index + 1) % FEATURED_REVIEWS.length],
    FEATURED_REVIEWS[(index + 2) % FEATURED_REVIEWS.length],
  ];

  return (
    <section
      id="testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="border-y border-[#C9A24B]/20 bg-[#121826] py-20 text-[#FBF8F3] sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <RevealHeading
            eyebrow="Featured Highlights & Client Reviews"
            title="Endorsed by Global Buyers & Merchandisers"
            subtitle="Explore featured editorial pieces and authentic reviews from our long-standing international retail partners. Click any card to view full size."
            dark
          />

          <div className="flex items-center gap-2.5 self-start sm:self-end">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A24B]/40 text-[#FBF8F3] transition-colors hover:border-[#C9A24B] hover:text-[#C9A24B]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A24B]/40 text-[#FBF8F3] transition-colors hover:border-[#C9A24B] hover:text-[#C9A24B]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Carousel Track */}
        <div className="mt-12 overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              initial={prefersReduced ? false : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, x: -24 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-6 md:grid-cols-3"
            >
              {visibleItems.map((item, offset) => {
                const actualIndex = (index + offset) % FEATURED_REVIEWS.length;
                return (
                  <article
                    key={`${item.id}-${offset}`}
                    onClick={() => onOpenLightbox(FEATURED_REVIEWS, actualIndex)}
                    data-cursor="pointer"
                    className={`group cursor-pointer overflow-hidden rounded-2xl border border-[#C9A24B]/25 bg-[#171E30] p-4 transition-all duration-400 hover:border-[#C9A24B] ${
                      offset > 0 ? 'hidden md:block' : ''
                    }`}
                  >
                    <div className="relative overflow-hidden rounded-xl bg-[#FBF8F3]">
                      <LuxuryImage
                        src={item.image}
                        alt={item.title}
                        fit="contain"
                        aspectClass="aspect-[4/5]"
                        className="bg-[#FBF8F3]"
                        imgClassName="p-2 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A24B]/50 bg-[#121826]/85 text-[#FBF8F3] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <Expand className="h-4 w-4" />
                      </div>
                    </div>
                    <div className="pt-4 pb-1">
                      <p className="eyebrow text-[10px] text-[#C9A24B]">{item.type}</p>
                      <h3 className="mt-1.5 font-editorial text-2xl font-normal text-[#FBF8F3]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#FBF8F3]/65">
                        {item.caption}
                      </p>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="mt-8 flex items-center justify-center gap-2.5">
          {FEATURED_REVIEWS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === index ? 'w-10 bg-[#C9A24B]' : 'w-3 bg-[#FBF8F3]/25 hover:bg-[#C9A24B]/60'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
