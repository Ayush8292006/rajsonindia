import { useState } from 'react';
import { Sparkles } from 'lucide-react';

export default function LuxuryImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  eager = false,
  dark = false,
  aspectClass = '',
  fit = 'cover',
}) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  return (
    <div
      className={`relative overflow-hidden ${
        dark ? 'bg-[#1a2234]' : 'bg-[#EFE7DC]'
      } ${aspectClass} ${className}`}
    >
      {/* Skeleton / blur-up placeholder */}
      {!loaded && !errored && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 skeleton-shimmer ${
            dark ? 'bg-[#1d263a]' : 'bg-[#EAE0D2]'
          }`}
        />
      )}

      {/* Gold-outlined fallback if image fails */}
      {errored ? (
        <div
          role="img"
          aria-label={alt}
          className={`flex h-full w-full flex-col items-center justify-center border border-[#C9A24B]/45 p-6 text-center ${
            dark ? 'bg-[#151C2C] text-[#FBF8F3]/75' : 'bg-[#FBF8F3] text-[#7A6E62]'
          }`}
        >
          <Sparkles className="mb-2 h-5 w-5 text-[#C9A24B]" strokeWidth={1.3} />
          <span className="font-editorial text-sm tracking-wide">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={`h-full w-full transition-all duration-700 ease-out ${
            fit === 'contain' ? 'object-contain' : 'object-cover'
          } ${loaded ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-[1.03] blur-sm'} ${imgClassName}`}
        />
      )}
    </div>
  );
}
