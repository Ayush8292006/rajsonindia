import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import LuxuryImage from './LuxuryImage';

export default function Lightbox({ items, activeIndex, onClose, onChange }) {
  const isOpen = activeIndex !== null && items[activeIndex];

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChange((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChange((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, activeIndex, items.length, onClose, onChange]);

  const current = isOpen ? items[activeIndex] : null;

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#121826]/92 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-[#C9A24B]/30 bg-[#121826] p-4 shadow-2xl sm:p-6"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A24B]/40 bg-[#121826]/85 text-[#FBF8F3] transition-colors hover:border-[#C9A24B] hover:text-[#C9A24B]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative flex max-h-[70vh] min-h-[260px] items-center justify-center overflow-hidden rounded-2xl bg-[#0c101b]">
              <LuxuryImage
                src={current.image}
                alt={current.title}
                eager
                dark
                fit="contain"
                className="max-h-[70vh] w-full"
                imgClassName="max-h-[70vh]"
              />

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => onChange((activeIndex - 1 + items.length) % items.length)}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#C9A24B]/40 bg-[#121826]/80 text-[#FBF8F3] transition-colors hover:border-[#C9A24B] hover:text-[#C9A24B]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChange((activeIndex + 1) % items.length)}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#C9A24B]/40 bg-[#121826]/80 text-[#FBF8F3] transition-colors hover:border-[#C9A24B] hover:text-[#C9A24B]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="mt-4 flex flex-col justify-between gap-2 border-t border-[#C9A24B]/20 pt-4 sm:flex-row sm:items-end">
              <div>
                {(current.category || current.type) && (
                  <p className="eyebrow text-[#C9A24B]">{current.category || current.type}</p>
                )}
                <h3 className="mt-1 font-editorial text-2xl text-[#FBF8F3]">{current.title}</h3>
                {current.caption && (
                  <p className="mt-1 text-sm text-[#FBF8F3]/70">{current.caption}</p>
                )}
              </div>
              <span className="text-xs tracking-[0.2em] text-[#C9A24B]/80">
                {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
