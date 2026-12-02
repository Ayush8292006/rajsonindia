import { motion, useReducedMotion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { CERTIFICATES_AWARDS } from '../data/siteData';
import RevealHeading from './RevealHeading';
import LuxuryImage from './LuxuryImage';

export default function SustainabilityAwards({ onOpenLightbox }) {
  const prefersReduced = useReducedMotion();

  return (
    <section id="sustainability" className="bg-[#FBF8F3] py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <RevealHeading
          eyebrow="Sustainability & Recognition"
          title="Certifications, Ethics & Industry Awards"
          subtitle="Verified credentials reflecting our commitment to sustainable raw materials, ethical women-led manufacturing, and export excellence."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CERTIFICATES_AWARDS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, delay: idx * 0.1 }}
              onClick={() => onOpenLightbox(CERTIFICATES_AWARDS, idx)}
              data-cursor="pointer"
              className="group cursor-pointer overflow-hidden rounded-2xl border border-[#C9A24B]/25 bg-[#FBF8F3] p-4 transition-all duration-500 hover:-translate-y-1 hover:border-[#C9A24B] hover:shadow-[0_14px_34px_rgba(18,24,38,0.07)]"
            >
              <div className="relative overflow-hidden rounded-xl bg-[#F1E6DA]/40">
                <LuxuryImage
                  src={item.image}
                  alt={item.title}
                  aspectClass="aspect-[4/3]"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-[#FBF8F3]/40 bg-[#121826]/75 text-[#FBF8F3] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </div>
              </div>
              <div className="pt-5 pb-2">
                <p className="eyebrow text-[10px] text-[#C9A24B]">{item.category}</p>
                <h3 className="mt-1.5 font-editorial text-2xl font-medium text-[#121826]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#7A6E62]">
                  {item.caption}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
