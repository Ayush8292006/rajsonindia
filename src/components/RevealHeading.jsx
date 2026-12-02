import { motion, useReducedMotion } from 'framer-motion';

export default function RevealHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  dark = false,
  className = '',
}) {
  const prefersReduced = useReducedMotion();
  const isCenter = align === 'center';

  return (
    <div className={`${isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow && (
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className={`mb-4 flex items-center gap-3 ${isCenter ? 'justify-center' : ''}`}
        >
          <span className="inline-block h-px w-8 bg-[#C9A24B]" />
          <span className="eyebrow text-[#C9A24B]">{eyebrow}</span>
          {isCenter && <span className="inline-block h-px w-8 bg-[#C9A24B]" />}
        </motion.div>
      )}

      <motion.h2
        initial={prefersReduced ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className={`font-editorial text-3xl font-normal leading-[1.12] tracking-[-0.01em] sm:text-4xl lg:text-5xl ${
          dark ? 'text-[#FBF8F3]' : 'text-[#121826]'
        }`}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className={`mt-4 text-sm leading-relaxed sm:text-base ${
            dark ? 'text-[#FBF8F3]/72' : 'text-[#7A6E62]'
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
