import { motion, useReducedMotion } from 'framer-motion';
import { CORE_VALUES } from '../data/siteData';
import RevealHeading from './RevealHeading';

const LAB_PARTNERS = ['SGS', 'Bureau Veritas', 'Eurofins', 'Texanlab'];
const AUDIT_PARTNERS = ['Inditex', 'H&M', 'Cost Plus World Market'];

export default function CoreValues() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="border-y border-[#C9A24B]/20 bg-[#121826] py-20 text-[#FBF8F3] sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <RevealHeading
          eyebrow="Our Core Values"
          title="Crafted with Conscience, Audited to Global Standards"
          subtitle="Luxury manufacturing is defined as much by how pieces are made as by how they look. Ethical labour, safe metallurgy, and verified compliance form the foundation of Rajsons India."
          dark
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CORE_VALUES.map((val, idx) => (
            <motion.article
              key={val.number}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group rounded-2xl border border-[#C9A24B]/25 bg-[#171E30] p-7 transition-colors duration-400 hover:border-[#C9A24B]/70 sm:p-9"
            >
              <div className="flex items-baseline justify-between border-b border-[#C9A24B]/20 pb-4">
                <span className="eyebrow text-[#C9A24B]">{val.subtitle}</span>
                <span className="font-editorial text-2xl text-[#C9A24B]/70">{val.number}</span>
              </div>
              <h3 className="mt-5 font-editorial text-3xl font-normal text-[#FBF8F3]">
                {val.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#FBF8F3]/72">
                {val.description}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Testing & Audit Verification Bar */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-12 grid grid-cols-1 gap-6 border-t border-[#C9A24B]/25 pt-9 md:grid-cols-2"
        >
          <div>
            <p className="eyebrow text-[#C9A24B]">Laboratory Testing Partners</p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {LAB_PARTNERS.map((lab) => (
                <span
                  key={lab}
                  className="rounded-full border border-[#FBF8F3]/18 px-4 py-1.5 text-xs tracking-wider text-[#FBF8F3]/85"
                >
                  {lab}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow text-[#C9A24B]">Social Compliance Audited By</p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {AUDIT_PARTNERS.map((auditor) => (
                <span
                  key={auditor}
                  className="rounded-full border border-[#FBF8F3]/18 px-4 py-1.5 text-xs tracking-wider text-[#FBF8F3]/85"
                >
                  {auditor}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
