import { Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/siteData';

export default function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-[#C9A24B]/25 bg-[#121826] pb-24 pt-16 text-[#FBF8F3] lg:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <img
              src={BRAND.logo}
              alt="Rajsons India"
              className="h-11 w-auto object-contain brightness-0 invert"
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#FBF8F3]/68">
              {BRAND.company} — Three decades of ethical, export-grade fashion and Sterling Silver
              925 jewellery manufacturing from Noida, India.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={BRAND.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A24B]/35 text-[#FBF8F3]/80 transition-colors hover:border-[#C9A24B] hover:text-[#C9A24B]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={BRAND.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A24B]/35 text-[#FBF8F3]/80 transition-colors hover:border-[#C9A24B] hover:text-[#C9A24B]"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <p className="eyebrow text-[#C9A24B]">Navigation</p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-sm text-[#FBF8F3]/72 transition-colors hover:text-[#C9A24B]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <p className="eyebrow text-[#C9A24B]">Export Desk</p>
            <ul className="mt-4 space-y-3 text-sm text-[#FBF8F3]/72">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C9A24B]" strokeWidth={1.5} />
                <span>{BRAND.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-[#C9A24B]" strokeWidth={1.5} />
                <div className="flex flex-col">
                  {BRAND.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="transition-colors hover:text-[#C9A24B]"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-[#C9A24B]" strokeWidth={1.5} />
                <div>
                  <a href={BRAND.phones[0].href} className="transition-colors hover:text-[#C9A24B]">
                    {BRAND.phones[0].label}
                  </a>
                  <span className="block text-xs text-[#FBF8F3]/50">
                    Landline: {BRAND.landline}
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-[#C9A24B]/20 pt-7 text-xs text-[#FBF8F3]/55 sm:flex-row">
          <p>© 2026 Rajsons Impex Pvt. Ltd. All rights reserved.</p>
          <p className="eyebrow text-[10px] text-[#C9A24B]/80">
            EPCH Member · MSME Registered · Prop 65 Compliant
          </p>
        </div>
      </div>
    </footer>
  );
}
