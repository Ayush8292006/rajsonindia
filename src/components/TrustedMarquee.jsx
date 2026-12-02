import { CLIENTS } from '../data/siteData';

export default function TrustedMarquee() {
  const repeated = [...CLIENTS, ...CLIENTS];

  return (
    <section
      id="clients"
      aria-label="Trusted by leading global brands"
      className="border-y border-[#C9A24B]/25 bg-[#FBF8F3] py-10 sm:py-14"
    >
      <div className="mx-auto mb-7 max-w-7xl px-4 text-center sm:px-6 lg:px-10">
        <p className="eyebrow text-[#7A6E62]">
          Trusted Manufacturing Partner to Global Retail Houses
        </p>
      </div>

      <div className="relative overflow-hidden">
        {/* Soft edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#FBF8F3] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#FBF8F3] to-transparent sm:w-28"
        />

        <div className="marquee-track items-center gap-12 sm:gap-20">
          {repeated.map((client, index) => (
            <div
              key={`${client.name}-${index}`}
              className="group flex h-14 min-w-[120px] items-center justify-center px-4 sm:h-16 sm:min-w-[155px]"
            >
              {client.logo ? (
                <img
                  src={client.logo}
                  alt={client.name}
                  loading="lazy"
                  className="max-h-10 w-auto max-w-[130px] object-contain opacity-65 grayscale transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0 sm:max-h-11"
                />
              ) : (
                <span className="font-editorial text-3xl font-semibold tracking-[0.18em] text-[#121826]/55 transition-colors duration-500 group-hover:text-[#C9A24B]">
                  {client.monogram}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
