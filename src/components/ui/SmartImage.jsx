import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { unsplash } from '../../data/images';
import { cn } from '../../utils/helpers';

/**
 * Lazy-loaded image with a shimmer placeholder and a graceful fallback.
 * Pass either `photo` (an Unsplash photo id) or a full `src`.
 */
export default function SmartImage({ photo, src, width = 1200, alt, className, imgClassName, eager = false }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const url = src || unsplash(photo, width);

  return (
    <div className={cn('relative overflow-hidden bg-ink-100', className)}>
      {!loaded && !failed && (
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.6s_infinite] bg-gradient-to-r from-transparent via-white/50 to-transparent" />
        </div>
      )}
      {failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-ink-800 to-ink-950 text-ink-300">
          <ImageOff className="h-6 w-6" />
          <span className="text-xs tracking-wide">LUXORA</span>
        </div>
      ) : (
        <img
          src={url}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            'h-full w-full object-cover transition-opacity duration-700',
            loaded ? 'opacity-100' : 'opacity-0',
            imgClassName,
          )}
        />
      )}
    </div>
  );
}
