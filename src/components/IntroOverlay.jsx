import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRAND } from '../data/siteData';

export default function IntroOverlay({ onRevealStart, onComplete }) {
  const [stage, setStage] = useState('logo'); // 'logo' | 'shimmer' | 'split' | 'done'
  const onRevealStartRef = useRef(onRevealStart);
  const onCompleteRef = useRef(onComplete);
  const finishedRef = useRef(false);

  useEffect(() => {
    onRevealStartRef.current = onRevealStart;
    onCompleteRef.current = onComplete;
  }, [onRevealStart, onComplete]);

  useEffect(() => {
    const t1 = setTimeout(() => setStage('shimmer'), 1050);
    const t2 = setTimeout(() => {
      setStage('split');
      onRevealStartRef.current?.();
    }, 1850);
    const t3 = setTimeout(() => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      setStage('done');
      try {
        sessionStorage.setItem('rajsons_intro_seen', '1');
      } catch {
        // ignore storage errors
      }
      onCompleteRef.current?.();
    }, 2700);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const handleSkip = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    try {
      sessionStorage.setItem('rajsons_intro_seen', '1');
    } catch {
      // ignore
    }
    onRevealStartRef.current?.();
    setStage('done');
    onCompleteRef.current?.();
  };

  return (
    <AnimatePresence>
      {stage !== 'done' && (
        <div
          onClick={handleSkip}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') handleSkip();
          }}
          aria-label="Skip opening animation"
          className="fixed inset-0 z-[120] cursor-pointer overflow-hidden select-none"
        >
          {/* Left split panel */}
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: stage === 'split' ? '-100%' : '0%' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 bg-[#121826]"
          >
            <div className="absolute inset-y-0 right-0 w-px bg-[#C9A24B]/25" />
          </motion.div>

          {/* Right split panel */}
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: stage === 'split' ? '100%' : '0%' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 bg-[#121826]"
          />

          {/* Centered brand lockup */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{
              opacity: stage === 'split' ? 0 : 1,
              y: stage === 'split' ? -10 : 0,
            }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full flex-col items-center justify-center px-6"
          >
            <div className="relative overflow-hidden px-6 py-4">
              <img
                src={BRAND.logo}
                alt="Rajsons India"
                className="h-14 w-auto object-contain brightness-0 invert sm:h-20"
              />
              {stage === 'shimmer' && (
                <div
                  aria-hidden="true"
                  className="animate-gold-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#C9A24B]/65 to-transparent mix-blend-screen"
                />
              )}
            </div>

            {/* Thin gold line drawing underneath */}
            <div className="mt-4 h-px w-48 overflow-hidden bg-[#C9A24B]/20 sm:w-64">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.0, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-[#C9A24B]"
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.72 }}
              transition={{ duration: 0.65, delay: 0.45 }}
              className="eyebrow mt-4 text-[#FBF8F3]"
            >
              Noida · India · Est. 1996
            </motion.p>
          </motion.div>

          {/* Subtle skip cue */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: stage === 'split' ? 0 : 0.65 }}
            transition={{ duration: 0.4, delay: 0.35 }}
            className="eyebrow absolute bottom-7 right-6 z-20 text-[10px] text-[#FBF8F3] sm:bottom-9 sm:right-10"
          >
            Tap to skip
          </motion.span>
        </div>
      )}
    </AnimatePresence>
  );
}
