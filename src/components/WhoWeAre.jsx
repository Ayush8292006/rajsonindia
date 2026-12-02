import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Award, ShieldCheck } from 'lucide-react';
import { BRAND, RAW_MATERIALS } from '../data/siteData';
import RevealHeading from './RevealHeading';
import LuxuryImage from './LuxuryImage';

export default function WhoWeAre() {
  const imageWrapRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: imageWrapRef,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <section id="about" className="bg-[#FBF8F3] py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Photograph with clip-path wipe & parallax */}
          <div ref={imageWrapRef} className="relative lg:col-span-5">
            <motion.div
              initial={
                prefersReduced
                  ? false
                  : { clipPath: 'inset(12% 0% 12% 0%)', opacity: 0.4 }
              }
              whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-3xl border border-[#C9A24B]/30"
            >
              <motion.div style={{ y: prefersReduced ? 0 : parallaxY }}>
                <LuxuryImage
                  src={BRAND.heroImage}
                  alt="Rajsons India Noida fashion jewellery showroom and manufacturing studio"
                  aspectClass="aspect-[4/4.6]"
                  imgClassName="object-bottom scale-[1.18]"
                />
              </motion.div>
            </motion.div>

            {/* Studio pearl accent frame */}
            <div className="hidden overflow-hidden rounded-2xl border border-[#C9A24B]/45 bg-[#FBF8F3] p-2 shadow-lg sm:absolute sm:-top-6 sm:-left-6 sm:block sm:w-32">
              <img
                src="/images/2021/06/14-1.jpg"
                alt="Swarovski Pearl Necklace crafted at Rajsons India"
                loading="lazy"
                className="aspect-square w-full rounded-xl object-cover"
              />
            </div>

            {/* Subtle floating heritage plaque */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.75, delay: 0.25 }}
              className="mt-4 rounded-2xl border border-[#C9A24B]/35 bg-[#121826] p-5 text-[#FBF8F3] shadow-xl sm:absolute sm:-right-6 sm:-bottom-6 sm:mt-0 sm:max-w-[240px]"
            >
              <p className="eyebrow text-[#C9A24B]">Three Decades</p>
              <p className="mt-1.5 font-editorial text-2xl leading-snug">
                Export-grade craftsmanship from Noida, India.
              </p>
            </motion.div>
          </div>

          {/* Editorial Copy */}
          <div className="lg:col-span-7 lg:pl-6">
            <RevealHeading
              eyebrow="Who We Are"
              title="Three Decades of Refined Jewellery Manufacturing"
            />

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.75, delay: 0.12 }}
              className="mt-7 space-y-4 text-sm leading-relaxed text-[#7A6E62] sm:text-base"
            >
              <p>
                With over <strong className="font-medium text-[#121826]">30 years of industry heritage</strong>,{' '}
                Rajsons Impex Pvt. Ltd. stands among India’s premier fashion jewellery manufacturers
                and exporters. From our dedicated facility in Noida, we partner with global fashion
                houses to translate seasonal moodboards into durable, retail-ready collections.
              </p>
              <p>
                Every piece begins with responsibly sourced, high-grade raw materials — high-buff
                brass, AAA glass crystals, authentic Swarovski elements, natural semi-precious
                stones and freshwater pearls, sculpted resin, and Czech Preciosa seed beads. Our
                advanced <strong className="font-medium text-[#121826]">9K, 14K, and 18K gold plating</strong>{' '}
                paired with long-lasting <strong className="font-medium text-[#121826]">e-coating</strong>{' '}
                delivers enduring lustre and tarnish resistance.
              </p>
            </motion.div>

            {/* Raw Materials Grid */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-8"
            >
              <p className="eyebrow mb-3.5 text-[#121826]">Signature Materials &amp; Finishes</p>
              <div className="flex flex-wrap gap-2">
                {RAW_MATERIALS.map((mat) => (
                  <span
                    key={mat}
                    className="rounded-full border border-[#C9A24B]/35 bg-[#F1E6DA]/55 px-4 py-1.5 text-xs tracking-wide text-[#121826]"
                  >
                    {mat}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Credentials */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.7, delay: 0.28 }}
              className="mt-9 grid grid-cols-1 gap-4 border-t border-[#C9A24B]/25 pt-7 sm:grid-cols-2"
            >
              <div className="flex items-start gap-3.5">
                <Award className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A24B]" strokeWidth={1.5} />
                <div>
                  <h3 className="font-editorial text-xl font-medium text-[#121826]">EPCH Member</h3>
                  <p className="text-xs leading-relaxed text-[#7A6E62]">
                    Export Promotion Council for Handicrafts — recognized Indian exporter.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A24B]" strokeWidth={1.5} />
                <div>
                  <h3 className="font-editorial text-xl font-medium text-[#121826]">MSME Registered</h3>
                  <p className="text-xs leading-relaxed text-[#7A6E62]">
                    Government-registered manufacturing enterprise with full export compliance.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
