import { motion, useReducedMotion } from 'framer-motion';
import {
  Compass,
  Sparkles,
  HandHeart,
  Gem,
  Package,
  Globe,
  ArrowRight,
} from 'lucide-react';
import { CAPABILITIES, PROCESS_STEPS } from '../data/siteData';
import RevealHeading from './RevealHeading';

const ICONS = {
  Compass,
  Sparkles,
  HandHeart,
  Gem,
  Package,
  Globe,
};

export default function WhatWeDo() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="border-t border-[#C9A24B]/20 bg-[#F1E6DA] py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <RevealHeading
            eyebrow="What We Do"
            title="Full-Service Fashion & Silver 925 Jewellery Production"
            subtitle="From our Noida factory, we manufacture, export, and supply fashion and imitation jewellery for women, men, and children — backed by 10,000+ designs and bespoke private-label development."
          />
          <p className="eyebrow shrink-0 text-[#7A6E62]">OEM · ODM · Private Label</p>
        </div>

        {/* 6 Capability Cards */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {CAPABILITIES.map((cap, idx) => {
            const Icon = ICONS[cap.icon] || Sparkles;
            return (
              <motion.article
                key={cap.title}
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group rounded-2xl border border-[#C9A24B]/25 bg-[#FBF8F3] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#C9A24B] hover:shadow-[0_14px_34px_rgba(18,24,38,0.06)]"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C9A24B]/40 bg-[#F1E6DA]/60 text-[#C9A24B] transition-colors duration-300 group-hover:bg-[#121826]">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <span className="font-editorial text-xl text-[#C9A24B]/70">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-editorial text-2xl font-medium text-[#121826]">
                  {cap.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#7A6E62]">
                  {cap.description}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Step Timeline: Idea -> CAD -> Mould -> Production -> QC -> Packaging -> Shipment */}
        <div className="mt-20 border-t border-[#C9A24B]/30 pt-14">
          <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-[#C9A24B]">From Concept to Dispatch</p>
              <h3 className="mt-2 font-editorial text-3xl text-[#121826] sm:text-4xl">
                Our Seven-Stage Production Workflow
              </h3>
            </div>
            <p className="text-xs tracking-wide text-[#7A6E62]">
              End-to-end accountability under one roof in Noida
            </p>
          </div>

          <div className="relative">
            {/* Desktop connecting hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-6 right-6 left-6 hidden h-px bg-[#C9A24B]/40 lg:block"
            />

            <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
              {PROCESS_STEPS.map((item, i) => (
                <motion.li
                  key={item.step}
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.55, delay: i * 0.06 }}
                  className="relative flex flex-col rounded-2xl border border-[#C9A24B]/20 bg-[#FBF8F3]/85 p-4 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0"
                >
                  <div className="flex items-center gap-2 lg:flex-col lg:items-start">
                    <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C9A24B] bg-[#FBF8F3] font-editorial text-lg font-semibold text-[#121826]">
                      {item.step}
                    </span>
                    {i < PROCESS_STEPS.length - 1 && (
                      <ArrowRight
                        className="h-3.5 w-3.5 text-[#C9A24B]/70 lg:hidden"
                        strokeWidth={1.5}
                      />
                    )}
                  </div>
                  <h4 className="mt-4 font-editorial text-xl font-medium text-[#121826]">
                    {item.label}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#7A6E62]">
                    {item.detail}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
