import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { MATERIAL_ATELIER } from '../data/siteData';
import RevealHeading from './RevealHeading';
import LuxuryImage from './LuxuryImage';

export default function MaterialAtelier() {
  const [activeId, setActiveId] = useState(MATERIAL_ATELIER[0].id);
  const prefersReduced = useReducedMotion();
  const current = MATERIAL_ATELIER.find((m) => m.id === activeId) || MATERIAL_ATELIER[0];

  return (
    <section className="border-t border-[#C9A24B]/20 bg-[#FBF8F3] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <RevealHeading
            eyebrow="Material Atelier"
            title="Four Pillars of Export Craftsmanship"
            subtitle="Explore our core metallurgy, plating standards, and stone-setting capabilities engineered for global retail durability."
          />

          {/* Interactive Material Tabs */}
          <div
            role="tablist"
            aria-label="Explore material capabilities"
            className="flex flex-wrap gap-2"
          >
            {MATERIAL_ATELIER.map((item) => {
              const active = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(item.id)}
                  className={`rounded-full border px-4 py-2 text-[11px] font-medium tracking-[0.14em] uppercase transition-all duration-300 ${
                    active
                      ? 'border-[#121826] bg-[#121826] text-[#FBF8F3]'
                      : 'border-[#C9A24B]/35 bg-[#FBF8F3] text-[#7A6E62] hover:border-[#C9A24B] hover:text-[#121826]'
                  }`}
                >
                  {item.tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Material Panel */}
        <div className="mt-12 rounded-3xl border border-[#C9A24B]/30 bg-[#F1E6DA]/45 p-6 sm:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
            >
              {/* Left Copy */}
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 text-[#C9A24B]">
                  <Sparkles className="h-3.5 w-3.5" strokeWidth={1.6} />
                  <span className="eyebrow text-[10px]">{current.eyebrow}</span>
                </div>
                <h3 className="mt-3 font-editorial text-3xl font-normal leading-snug text-[#121826] sm:text-4xl">
                  {current.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#7A6E62] sm:text-base">
                  {current.description}
                </p>

                <ul className="mt-7 grid grid-cols-1 gap-3 border-t border-[#C9A24B]/25 pt-6 sm:grid-cols-3">
                  {current.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2.5 text-xs text-[#121826]">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[#C9A24B] text-[#C9A24B]">
                        <Check className="h-2.5 w-2.5" strokeWidth={2.2} />
                      </span>
                      <span className="leading-snug">{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Studio Frame */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#C9A24B]/35 bg-[#FBF8F3] p-3">
                  <LuxuryImage
                    src={current.image}
                    alt={current.caption}
                    aspectClass="aspect-[4/3]"
                    className="rounded-xl"
                  />
                  <p className="mt-3 text-center text-xs tracking-wide text-[#7A6E62]">
                    {current.caption}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
