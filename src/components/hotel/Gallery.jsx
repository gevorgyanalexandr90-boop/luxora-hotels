import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Grid2x2, X } from 'lucide-react';
import SmartImage from '../ui/SmartImage';
import { unsplash } from '../../data/images';

export default function Gallery({ images, name }) {
  const [index, setIndex] = useState(null);
  const open = index !== null;

  const go = useCallback((dir) => setIndex((i) => (i + dir + images.length) % images.length), [images.length]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setIndex(null);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, go]);

  return (
    <>
      <div className="relative grid h-[340px] grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-3xl sm:h-[440px] lg:h-[520px]">
        {images.slice(0, 5).map((img, i) => (
          <button
            key={`${img}-${i}`}
            type="button"
            onClick={() => setIndex(i)}
            className={i === 0 ? 'group col-span-4 row-span-2 md:col-span-2' : 'group hidden md:block'}
            aria-label={`Open photo ${i + 1} of ${images.length}`}
          >
            <SmartImage photo={img} width={i === 0 ? 1400 : 700} eager={i === 0} alt={`${name} photo ${i + 1}`} className="h-full w-full" imgClassName="transition duration-700 group-hover:scale-105" />
          </button>
        ))}
        <button
          type="button"
          onClick={() => setIndex(0)}
          className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-ink-900 shadow-card backdrop-blur transition hover:bg-white"
        >
          <Grid2x2 className="h-4 w-4" /> View all {images.length} photos
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-[95] flex animate-fade-in flex-col bg-ink-950/95" role="dialog" aria-modal="true" aria-label={`${name} photo gallery`}>
          <div className="flex items-center justify-between p-4 text-white sm:p-6">
            <p className="text-sm tracking-wide">
              {index + 1} / {images.length}
            </p>
            <button onClick={() => setIndex(null)} aria-label="Close gallery" className="rounded-full p-2 hover:bg-white/10">
              <X className="h-6 w-6" />
            </button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-4 pb-4 sm:px-16">
            <img src={unsplash(images[index], 1800)} alt={`${name} photo ${index + 1}`} className="max-h-[75vh] w-auto max-w-full animate-fade-in rounded-2xl object-contain" key={index} />
            <button onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:left-6">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button onClick={() => go(1)} aria-label="Next photo" className="absolute right-2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:right-6">
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
          <div className="no-scrollbar flex justify-center gap-2 overflow-x-auto p-4">
            {images.map((img, i) => (
              <button key={`${img}-thumb-${i}`} onClick={() => setIndex(i)} aria-label={`Show photo ${i + 1}`} className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg ring-2 transition ${i === index ? 'ring-gold-400' : 'opacity-50 ring-transparent hover:opacity-100'}`}>
                <img src={unsplash(img, 200)} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
