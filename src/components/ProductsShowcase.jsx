import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, ChevronLeft, ChevronRight, Expand, Plus } from 'lucide-react';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/siteData';
import LuxuryImage from './LuxuryImage';

gsap.registerPlugin(ScrollTrigger);

// Indicative B2B wholesale FOB ranges by category
const FOB_PRICING = {
  Earrings: { price: '$3.20 – $5.80 / pc', moq: 'MOQ 100' },
  Necklaces: { price: '$5.50 – $9.40 / pc', moq: 'MOQ 100' },
  Bracelets: { price: '$3.80 – $6.90 / pc', moq: 'MOQ 100' },
  Rings: { price: '$2.60 – $4.90 / pc', moq: 'MOQ 150' },
  "Men's": { price: '$3.40 – $6.20 / pc', moq: 'MOQ 100' },
};

export default function ProductsShowcase({
  onSelectProduct,
  shortlist = [],
  onToggleShortlist,
}) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  const pinSectionRef = useRef(null);
  const trackRef = useRef(null);
  const mobileScrollerRef = useRef(null);

  const filteredProducts = useMemo(() => {
    const list =
      activeCategory === 'All'
        ? PRODUCTS
        : PRODUCTS.filter(
            (p) => p.category === activeCategory || p.tags.includes(activeCategory)
          );
    return list.map((p) => {
      const pricing = FOB_PRICING[p.category] || FOB_PRICING.Earrings;
      const sku = `RJ-${String(PRODUCTS.findIndex((item) => item.id === p.id) + 1).padStart(2, '0')}`;
      return { ...p, sku, price: p.price || pricing.price, moq: p.moq || pricing.moq };
    });
  }, [activeCategory]);

  // Watch desktop breakpoint (>= 1024px) and reduced motion
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const rmq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setIsDesktop(mq.matches && !rmq.matches);
    update();
    mq.addEventListener('change', update);
    rmq.addEventListener('change', update);
    return () => {
      mq.removeEventListener('change', update);
      rmq.removeEventListener('change', update);
    };
  }, []);

  // GSAP ScrollTrigger pinned horizontal scroll on desktop
  useEffect(() => {
    if (!isDesktop || !pinSectionRef.current || !trackRef.current) {
      setScrollProgress(0);
      return;
    }

    const section = pinSectionRef.current;
    const track = trackRef.current;

    gsap.set(track, { x: 0 });

    const ctx = gsap.context(() => {
      const getScrollAmount = () => {
        const overflow = track.scrollWidth - window.innerWidth + 80;
        return Math.max(overflow, 0);
      };

      const distance = getScrollAmount();
      if (distance <= 20) return;

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.min(getScrollAmount() * 0.85, 4200)}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => setScrollProgress(self.progress),
        },
      });
    }, pinSectionRef);

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [isDesktop, filteredProducts]);

  const scrollMobileBy = (dir) => {
    if (!mobileScrollerRef.current) return;
    mobileScrollerRef.current.scrollBy({
      left: dir * 300,
      behavior: 'smooth',
    });
  };

  const isShortlisted = (id) => shortlist.some((item) => item.id === id);

  return (
    <section id="products" className="bg-[#FBF8F3]">
      <div
        ref={pinSectionRef}
        className="flex flex-col justify-center py-16 sm:py-20 lg:h-[100svh] lg:justify-between lg:pt-24 lg:pb-8"
      >
        {/* Compact Header + Curved Pill Category Filters (fits comfortably inside 768px laptop viewport) */}
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <div className="mb-2 flex items-center gap-3">
                <span className="inline-block h-px w-8 bg-[#C9A24B]" />
                <span className="eyebrow text-[#C9A24B]">Our Collection</span>
              </div>
              <h2 className="font-editorial text-3xl font-normal leading-[1.1] text-[#121826] sm:text-4xl xl:text-[2.75rem]">
                Curated Export Jewellery Showcase
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#7A6E62] sm:text-sm">
                Indicative B2B FOB pricing shown per piece. Shortlist any design to attach it to
                your export quote request.
              </p>
            </div>

            {/* Curved Pill Category Filters */}
            <div
              role="tablist"
              aria-label="Filter products by category"
              className="flex shrink-0 flex-wrap items-center gap-2 lg:flex-nowrap"
            >
              {PRODUCT_CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setActiveCategory(cat);
                      if (mobileScrollerRef.current) {
                        mobileScrollerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                      }
                    }}
                    className={`whitespace-nowrap rounded-full border px-4 py-2 text-[11px] font-medium tracking-[0.12em] uppercase transition-all duration-300 ${
                      active
                        ? 'border-[#121826] bg-[#121826] text-[#FBF8F3] shadow-sm'
                        : 'border-[#C9A24B]/35 bg-[#FBF8F3] text-[#7A6E62] hover:border-[#C9A24B] hover:text-[#121826]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Desktop Pinned Horizontal Track — sized so full card + price + Quote button stay 100% visible */}
        <div className="mt-6 hidden overflow-hidden lg:block">
          <div
            ref={trackRef}
            className="flex w-max items-stretch gap-5 pl-10 pr-24 will-change-transform"
          >
            {filteredProducts.map((product, idx) => {
              const saved = isShortlisted(product.id);
              return (
                <article
                  key={product.id}
                  onClick={() => onSelectProduct(filteredProducts, idx)}
                  data-cursor="pointer"
                  className="group relative flex w-[280px] shrink-0 cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#C9A24B]/25 bg-white shadow-[0_6px_24px_rgba(18,24,38,0.04)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#C9A24B] hover:shadow-[0_18px_40px_rgba(18,24,38,0.1)] xl:w-[300px]"
                >
                  <div className="relative h-[205px] overflow-hidden bg-[#F7F3EC] xl:h-[235px]">
                    <LuxuryImage
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full"
                      imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full border border-[#C9A24B]/35 bg-[#FBF8F3]/95 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.14em] text-[#121826] backdrop-blur-sm">
                      {product.sku}
                    </span>
                    <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#FBF8F3]/40 bg-[#121826]/75 text-[#FBF8F3] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="eyebrow text-[10px] text-[#C9A24B]">{product.category}</p>
                        <span className="text-[10px] font-medium tracking-wider text-[#7A6E62]">
                          {product.moq}
                        </span>
                      </div>
                      <h3 className="mt-1 line-clamp-1 font-editorial text-xl font-semibold text-[#121826]">
                        {product.name}
                      </h3>
                      <p className="mt-0.5 truncate text-xs text-[#7A6E62]">{product.material}</p>
                    </div>

                    {/* Price + Quote Action Row */}
                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#C9A24B]/20 pt-3">
                      <div>
                        <span className="block text-[9px] tracking-[0.14em] text-[#7A6E62] uppercase">
                          Est. FOB
                        </span>
                        <span className="text-sm font-semibold text-[#121826]">
                          {product.price}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleShortlist?.(product);
                        }}
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-3 py-1.5 text-[10px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                          saved
                            ? 'border-[#C9A24B] bg-[#C9A24B] text-[#121826]'
                            : 'border-[#121826]/20 bg-[#FBF8F3] text-[#121826] hover:border-[#121826] hover:bg-[#121826] hover:text-[#FBF8F3]'
                        }`}
                      >
                        {saved ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                        {saved ? 'Added' : 'Quote'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Desktop Progress Bar */}
        <div className="mx-auto mt-4 hidden w-full max-w-7xl items-center justify-between gap-6 px-10 lg:flex">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-[#C9A24B]/20">
            <div
              style={{ width: `${Math.max(8, scrollProgress * 100)}%` }}
              className="h-full rounded-full bg-[#C9A24B] transition-[width] duration-150"
            />
          </div>
          <span className="eyebrow text-[10px] text-[#7A6E62]">
            Scroll to explore · {filteredProducts.length} Pieces
          </span>
        </div>

        {/* Mobile & Tablet Swipeable Snap Carousel */}
        <div className="mt-8 lg:hidden">
          <div
            ref={mobileScrollerRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:px-6"
          >
            {filteredProducts.map((product, idx) => {
              const saved = isShortlisted(product.id);
              return (
                <article
                  key={product.id}
                  onClick={() => onSelectProduct(filteredProducts, idx)}
                  className="group flex w-[78vw] max-w-[295px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#C9A24B]/25 bg-white shadow-sm transition-colors active:border-[#C9A24B]"
                >
                  <div className="relative">
                    <LuxuryImage
                      src={product.image}
                      alt={product.name}
                      aspectClass="aspect-[4/3.5]"
                    />
                    <span className="absolute top-2.5 left-2.5 rounded-full border border-[#C9A24B]/35 bg-[#FBF8F3]/95 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.14em] text-[#121826]">
                      {product.sku}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <div className="flex items-center justify-between">
                        <p className="eyebrow text-[10px] text-[#C9A24B]">{product.category}</p>
                        <span className="text-[10px] text-[#7A6E62]">{product.moq}</span>
                      </div>
                      <h3 className="mt-1 font-editorial text-xl font-semibold text-[#121826]">
                        {product.name}
                      </h3>
                      <p className="mt-0.5 truncate text-xs text-[#7A6E62]">{product.material}</p>
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#C9A24B]/18 pt-3">
                      <div>
                        <span className="block text-[9px] tracking-[0.12em] text-[#7A6E62] uppercase">
                          Est. FOB
                        </span>
                        <span className="text-sm font-semibold text-[#121826]">
                          {product.price}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleShortlist?.(product);
                        }}
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-3 py-1.5 text-[10px] font-semibold tracking-[0.12em] uppercase ${
                          saved
                            ? 'border-[#C9A24B] bg-[#C9A24B] text-[#121826]'
                            : 'border-[#121826]/20 bg-[#FBF8F3] text-[#121826]'
                        }`}
                      >
                        {saved ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                        {saved ? 'Added' : 'Quote'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-5 flex items-center justify-between px-4 sm:px-6">
            <span className="eyebrow text-[10px] text-[#7A6E62]">
              Swipe · {filteredProducts.length} Pieces
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollMobileBy(-1)}
                aria-label="Scroll products left"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A24B]/40 bg-white text-[#121826]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollMobileBy(1)}
                aria-label="Scroll products right"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A24B]/40 bg-white text-[#121826]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
