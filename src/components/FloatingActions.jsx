import { MessageCircle, Phone, ArrowUpRight, ShoppingBag } from 'lucide-react';
import { BRAND } from '../data/siteData';

export default function FloatingActions({ onNavigate, shortlistCount = 0 }) {
  const whatsappUrl = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
    'Hello Rajsons India, I would like to inquire about fashion jewellery manufacturing.'
  )}`;

  return (
    <>
      {/* Desktop Floating Quote Tray Pill (when buyer shortlists designs) */}
      {shortlistCount > 0 && (
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="fixed right-24 bottom-7 z-40 hidden items-center gap-2.5 rounded-full border border-[#C9A24B] bg-[#C9A24B] px-5 py-3 text-xs font-semibold tracking-[0.15em] text-[#121826] uppercase shadow-[0_12px_32px_rgba(18,24,38,0.28)] transition-transform duration-300 hover:-translate-y-0.5 lg:flex"
        >
          <ShoppingBag className="h-4 w-4" strokeWidth={1.8} />
          Quote Tray · {shortlistCount} {shortlistCount === 1 ? 'Piece' : 'Pieces'}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      )}

      {/* Desktop Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp with Rajsons India"
        className="fixed right-7 bottom-7 z-40 hidden h-13 w-13 items-center justify-center rounded-full border border-[#C9A24B] bg-[#121826] text-[#C9A24B] shadow-[0_10px_28px_rgba(18,24,38,0.35)] transition-transform duration-300 hover:scale-105 hover:bg-[#C9A24B] hover:text-[#121826] lg:flex"
      >
        <MessageCircle className="h-5 w-5" strokeWidth={1.7} />
      </a>

      {/* Mobile Sticky Call / WhatsApp / Get Quote Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-[#C9A24B]/35 bg-[#121826]/95 backdrop-blur-md lg:hidden">
        <a
          href={BRAND.phones[0].href}
          className="flex items-center justify-center gap-1.5 border-r border-[#C9A24B]/25 py-3.5 text-[11px] font-medium tracking-[0.14em] text-[#FBF8F3] uppercase"
        >
          <Phone className="h-3.5 w-3.5 text-[#C9A24B]" />
          Call
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-1.5 border-r border-[#C9A24B]/25 py-3.5 text-[11px] font-medium tracking-[0.14em] text-[#FBF8F3] uppercase"
        >
          <MessageCircle className="h-3.5 w-3.5 text-[#C9A24B]" />
          WhatsApp
        </a>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('contact');
          }}
          className="flex items-center justify-center gap-1.5 bg-[#C9A24B] py-3.5 text-[11px] font-semibold tracking-[0.14em] text-[#121826] uppercase"
        >
          {shortlistCount > 0 ? `Quote (${shortlistCount})` : 'Quote'}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </>
  );
}
