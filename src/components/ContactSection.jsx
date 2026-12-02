import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
  Truck,
  Linkedin,
  Instagram,
  X,
} from 'lucide-react';
import { BRAND } from '../data/siteData';
import RevealHeading from './RevealHeading';
import LuxuryImage from './LuxuryImage';

export default function ContactSection({ shortlist = [], onRemoveShortlist, onClearShortlist }) {
  const prefersReduced = useReducedMotion();
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-[#FBF8F3] py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <RevealHeading
          eyebrow="Get In Touch"
          title="Tell Us What You're Looking For"
          subtitle="Share your seasonal brief, target quantities, or sampling requirements. Our export team in Noida responds within one business day."
        />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Inquiry Form */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-[#C9A24B]/30 bg-[#F1E6DA]/45 p-6 sm:p-9 lg:col-span-7"
          >
            {submitted ? (
              <div className="flex min-h-[380px] flex-col items-center justify-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#C9A24B] bg-[#121826] text-[#C9A24B]">
                  <CheckCircle2 className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <p className="eyebrow mt-6 text-[#C9A24B]">Inquiry Received</p>
                <h3 className="mt-2 font-editorial text-3xl text-[#121826]">
                  Thank You, {form.name || 'Partner'}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#7A6E62]">
                  Your sourcing request has been recorded for our Noida export desk. We will
                  follow up shortly at <strong className="text-[#121826]">{form.email}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', company: '', email: '', phone: '', message: '' });
                    onClearShortlist?.();
                  }}
                  className="mt-7 rounded-full border border-[#121826] px-6 py-2.5 text-xs font-medium tracking-[0.16em] text-[#121826] uppercase transition-colors hover:bg-[#121826] hover:text-[#FBF8F3]"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {shortlist.length > 0 && (
                  <div className="rounded-2xl border border-[#C9A24B]/45 bg-[#FBF8F3] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="eyebrow text-[10px] text-[#C9A24B]">
                        Shortlisted Designs ({shortlist.length})
                      </span>
                      <button
                        type="button"
                        onClick={onClearShortlist}
                        className="text-[11px] text-[#7A6E62] underline underline-offset-2 hover:text-[#121826]"
                      >
                        Clear all
                      </button>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {shortlist.map((item) => (
                        <span
                          key={item.id}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A24B]/35 bg-[#F1E6DA]/60 px-3 py-1 text-xs text-[#121826]"
                        >
                          <span className="font-medium text-[#C9A24B]">{item.sku}</span>
                          <span>{item.name}</span>
                          <button
                            type="button"
                            onClick={() => onRemoveShortlist?.(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="ml-0.5 text-[#7A6E62] hover:text-[#121826]"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="eyebrow mb-2 block text-[10px] text-[#121826]"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Full name"
                      className="w-full rounded-xl border border-[#C9A24B]/35 bg-[#FBF8F3] px-4 py-3 text-sm text-[#121826] placeholder:text-[#7A6E62]/60 focus:border-[#C9A24B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="eyebrow mb-2 block text-[10px] text-[#121826]"
                    >
                      Company / Brand *
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      required
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Brand or buying house"
                      className="w-full rounded-xl border border-[#C9A24B]/35 bg-[#FBF8F3] px-4 py-3 text-sm text-[#121826] placeholder:text-[#7A6E62]/60 focus:border-[#C9A24B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="eyebrow mb-2 block text-[10px] text-[#121826]"
                    >
                      Business Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      className="w-full rounded-xl border border-[#C9A24B]/35 bg-[#FBF8F3] px-4 py-3 text-sm text-[#121826] placeholder:text-[#7A6E62]/60 focus:border-[#C9A24B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="eyebrow mb-2 block text-[10px] text-[#121826]"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+1 / +44 / +91"
                      className="w-full rounded-xl border border-[#C9A24B]/35 bg-[#FBF8F3] px-4 py-3 text-sm text-[#121826] placeholder:text-[#7A6E62]/60 focus:border-[#C9A24B] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="eyebrow mb-2 block text-[10px] text-[#121826]"
                  >
                    Project Details *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about product categories, materials (brass, Silver 925, natural stones), estimated volumes, or sampling timelines..."
                    className="w-full resize-none rounded-xl border border-[#C9A24B]/35 bg-[#FBF8F3] px-4 py-3 text-sm text-[#121826] placeholder:text-[#7A6E62]/60 focus:border-[#C9A24B] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#C9A24B] bg-[#121826] px-8 py-4 text-xs font-medium tracking-[0.2em] text-[#FBF8F3] uppercase transition-all duration-300 hover:bg-[#C9A24B] hover:text-[#121826] sm:w-auto"
                >
                  Request Export Quote
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </motion.div>

          {/* Right: Packed Shipment + Direct Contact Details */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col justify-between gap-6 lg:col-span-5"
          >
            {/* Shipment highlight card */}
            <div className="overflow-hidden rounded-2xl border border-[#C9A24B]/30 bg-[#121826] text-[#FBF8F3]">
              <LuxuryImage
                src={BRAND.shipmentImage}
                alt="Export-ready packed shipment at Rajsons India Noida facility"
                dark
                aspectClass="aspect-[16/9]"
              />
              <div className="flex items-start gap-3.5 p-5">
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A24B]" strokeWidth={1.5} />
                <p className="text-sm leading-relaxed text-[#FBF8F3]/85">
                  Door-to-door delivery at competitive prices if you don&apos;t have a shipping
                  agent in India.
                </p>
              </div>
            </div>

            {/* Direct Contact Info */}
            <div className="space-y-4 rounded-2xl border border-[#C9A24B]/30 bg-[#FBF8F3] p-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C9A24B]" strokeWidth={1.6} />
                <div>
                  <p className="eyebrow text-[10px] text-[#C9A24B]">Factory &amp; Registered Office</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#121826]">{BRAND.address}</p>
                </div>
              </div>

              <div className="gold-hairline" />

              <div className="flex items-start gap-3.5">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-[#C9A24B]" strokeWidth={1.6} />
                <div>
                  <p className="eyebrow text-[10px] text-[#C9A24B]">Export Desk Emails</p>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    {BRAND.emails.map((email) => (
                      <a
                        key={email}
                        href={`mailto:${email}`}
                        className="text-[#121826] underline decoration-[#C9A24B]/45 underline-offset-4 transition-colors hover:text-[#C9A24B]"
                      >
                        {email}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="gold-hairline" />

              <div className="flex items-start gap-3.5">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-[#C9A24B]" strokeWidth={1.6} />
                <div>
                  <p className="eyebrow text-[10px] text-[#C9A24B]">Direct &amp; Landline</p>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[#121826]">
                    {BRAND.phones.map((p) => (
                      <a
                        key={p.href}
                        href={p.href}
                        className="transition-colors hover:text-[#C9A24B]"
                      >
                        {p.label}
                      </a>
                    ))}
                  </div>
                  <p className="mt-1 text-xs text-[#7A6E62]">Landline: {BRAND.landline}</p>
                </div>
              </div>

              <div className="gold-hairline" />

              <div className="flex items-center justify-between pt-1">
                <span className="eyebrow text-[10px] text-[#7A6E62]">Connect With Us</span>
                <div className="flex items-center gap-2.5">
                  <a
                    href={BRAND.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Rajsons Impex LinkedIn"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A24B]/40 text-[#121826] transition-colors hover:border-[#C9A24B] hover:bg-[#121826] hover:text-[#C9A24B]"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a
                    href={BRAND.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Rajsons India Instagram"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A24B]/40 text-[#121826] transition-colors hover:border-[#C9A24B] hover:bg-[#121826] hover:text-[#C9A24B]"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Embedded Google Map */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-[#C9A24B]/30 bg-[#F1E6DA]/40">
          <iframe
            title="Rajsons Impex Pvt. Ltd. Location Map — Noida, India"
            src="https://www.google.com/maps?q=RAJSONS+IMPEX+PVT.+LTD.,+A-63,+Sector-4,+Noida-201301,+Uttar+Pradesh,+India&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[300px] w-full grayscale-[25%] contrast-[1.02] sm:h-[360px]"
          />
        </div>
      </div>
    </section>
  );
}
