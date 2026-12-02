import { motion, useReducedMotion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { BRAND, EXHIBITIONS } from '../data/siteData';
import RevealHeading from './RevealHeading';
import LuxuryImage from './LuxuryImage';

export default function GlobalPresence() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="border-y border-[#C9A24B]/20 bg-[#F1E6DA] py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <RevealHeading
          eyebrow="Global Presence"
          title="Showcasing on the World’s Premier Fashion Stages"
          subtitle="We meet retail buyers, trend directors, and sourcing offices face-to-face each season at international fashion jewellery exhibitions."
        />

        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Fairs image */}
          <motion.div
            initial={
              prefersReduced
                ? false
                : { clipPath: 'inset(8% 0% 8% 0%)', opacity: 0.45 }
            }
            whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-3xl border border-[#C9A24B]/35 lg:col-span-7"
          >
            <LuxuryImage
              src={BRAND.fairsImage}
              alt="Rajsons India displaying collections at international trade fairs"
              aspectClass="aspect-[16/10]"
            />
          </motion.div>

          {/* Exhibition list */}
          <div className="space-y-5 lg:col-span-5">
            {EXHIBITIONS.map((fair, idx) => (
              <motion.article
                key={fair.name}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.65, delay: idx * 0.1 }}
                className="rounded-2xl border border-[#C9A24B]/30 bg-[#FBF8F3] p-6 transition-colors duration-300 hover:border-[#C9A24B]"
              >
                <div className="flex items-center gap-2 text-[#C9A24B]">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={1.6} />
                  <span className="eyebrow text-[10px]">{fair.location}</span>
                </div>
                <h3 className="mt-2 font-editorial text-2xl font-medium text-[#121826]">
                  {fair.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#7A6E62]">
                  {fair.detail}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
