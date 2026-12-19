import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { testimonials } from '../../data/content';
import { initials } from '../../utils/helpers';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const t = testimonials[index];

  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 6500);
    return () => clearInterval(id);
  }, [paused]);

  const go = (dir) => setIndex((i) => (i + dir + testimonials.length) % testimonials.length);

  return (
    <section className="bg-gold-50/60 py-20 md:py-28" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="container-lux max-w-4xl text-center">
        <p className="eyebrow mb-3">Guest stories</p>
        <h2 className="text-4xl font-semibold text-ink-900 md:text-5xl">Loved by travellers worldwide</h2>
        <div className="relative mt-12 rounded-[2rem] bg-white px-6 py-12 shadow-luxe sm:px-14" aria-live="polite">
          <Quote className="absolute left-6 top-6 h-10 w-10 text-gold-200" />
          <div key={index} className="animate-fade-up">
            <div className="flex justify-center gap-1">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-gold-500 text-gold-500" />
              ))}
            </div>
            <blockquote className="mt-6 font-display text-2xl leading-snug text-ink-900 md:text-3xl">“{t.text}”</blockquote>
            <div className="mt-8 flex items-center justify-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink-900 text-sm font-bold text-gold-300">{initials(t.name)}</span>
              <div className="text-left">
                <p className="font-semibold text-ink-900">{t.name}</p>
                <p className="text-sm text-ink-500">{t.role}</p>
              </div>
            </div>
          </div>
          <div className="mt-10 flex items-center justify-center gap-4">
            <button onClick={() => go(-1)} aria-label="Previous testimonial" className="rounded-full border border-ink-200 p-2.5 hover:border-ink-900">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setIndex(i)} aria-label={`Show testimonial ${i + 1}`} className={`h-2 rounded-full transition-all ${i === index ? 'w-8 bg-gold-500' : 'w-2 bg-ink-200'}`} />
              ))}
            </div>
            <button onClick={() => go(1)} aria-label="Next testimonial" className="rounded-full border border-ink-200 p-2.5 hover:border-ink-900">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <p className="mt-4 text-xs text-ink-400">Sample testimonials for demonstration purposes.</p>
      </div>
    </section>
  );
}
