import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Layers, Microscope, PackageCheck } from 'lucide-react';
import { BRAND } from '../data/siteData';
import RevealHeading from './RevealHeading';
import LuxuryImage from './LuxuryImage';

const QC_PILLARS = [
  {
    icon: Layers,
    title: '20,000 Pieces Monthly Capacity',
    text: 'Scalable Noida production lines engineered for both boutique capsules and high-volume international retail programmes.',
  },
  {
    icon: CheckCircle2,
    title: 'Premium Brass & Copper Metallurgy',
    text: 'Clean, high-buff brass and copper bases paired with controlled plating thicknesses for enduring colour and finish.',
  },
  {
    icon: Microscope,
    title: 'Two-Tier Quality Verification',
    text: 'Rigorous in-house QC inspection at every stage, followed by welcoming the buyer’s local India office for pre-dispatch approval.',
  },
  {
    icon: PackageCheck,
    title: 'Production & Shipment Samples',
    text: 'Counter-samples, pre-production approvals, and top-of-production shipment samples provided for complete buyer confidence.',
  },
];

export default function ProductionQuality() {
  const imgRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: imgRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <section className="bg-[#FBF8F3] py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Copy column */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <RevealHeading
              eyebrow="Production & Quality Assurance"
              title="Precision Capacity, Zero-Compromise Quality Check"
              subtitle="Every order is managed with disciplined scheduling, clean raw metallurgy, and transparent multi-stage inspection."
            />

            <div className="mt-10 space-y-6">
              {QC_PILLARS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.6, delay: idx * 0.08 }}
                    className="flex items-start gap-4 border-b border-[#C9A24B]/20 pb-5 last:border-b-0 last:pb-0"
                  >
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C9A24B]/40 bg-[#F1E6DA]/60 text-[#C9A24B]">
                      <Icon className="h-4 w-4" strokeWidth={1.6} />
                    </div>
                    <div>
                      <h3 className="font-editorial text-2xl font-medium text-[#121826]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#7A6E62]">
                        {item.text}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Image column */}
          <div ref={imgRef} className="order-1 lg:order-2 lg:col-span-6">
            <motion.div
              initial={
                prefersReduced
                  ? false
                  : { clipPath: 'inset(0% 10% 0% 10%)', opacity: 0.4 }
              }
              whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-3xl border border-[#C9A24B]/30"
            >
              <motion.div style={{ y: prefersReduced ? 0 : y }}>
                <LuxuryImage
                  src={BRAND.productionImage}
                  alt="Rajsons India jewellery production floor and quality inspection"
                  aspectClass="aspect-[4/3]"
                  imgClassName="scale-[1.06]"
                />
              </motion.div>
            </motion.div>
            <div className="mt-3 flex items-center justify-between text-xs text-[#7A6E62]">
              <span className="eyebrow text-[10px] text-[#C9A24B]">Noida Manufacturing Unit</span>
              <span>In-house QC + Buyer Office Verification</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
