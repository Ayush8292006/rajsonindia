import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { STATS } from '../data/siteData';

function AnimatedStat({ value, suffix, label, sub, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (!inView || prefersReduced) {
      if (prefersReduced) setDisplay(value);
      return;
    }

    const duration = 1500;
    const start = performance.now();
    let rafId = 0;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, prefersReduced]);

  const formatted = value >= 1000 ? display.toLocaleString('en-US') : display;

  return (
    <motion.div
      ref={ref}
      initial={prefersReduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, delay: index * 0.1 }}
      className="relative px-2 py-4 text-center sm:px-6"
    >
      <div className="font-editorial text-5xl font-normal tracking-tight text-[#FBF8F3] sm:text-6xl lg:text-[4.25rem]">
        <span>{formatted}</span>
        <span className="text-[#C9A24B]">{suffix}</span>
      </div>
      <div className="mx-auto my-3 h-px w-10 bg-[#C9A24B]/60" />
      <p className="eyebrow text-[#FBF8F3]">{label}</p>
      <p className="mt-1.5 text-xs text-[#FBF8F3]/55">{sub}</p>
    </motion.div>
  );
}

export default function StatsBand() {
  return (
    <section
      aria-label="Company milestones"
      className="border-y border-[#C9A24B]/25 bg-[#121826] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-2 gap-y-10 divide-[#C9A24B]/20 md:grid-cols-4 md:divide-x">
          {STATS.map((stat, idx) => (
            <AnimatedStat key={stat.label} {...stat} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
