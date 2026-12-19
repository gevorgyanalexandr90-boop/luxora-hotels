import { ShieldCheck, Sparkles, Star } from 'lucide-react';
import SearchForm from '../search/SearchForm';
import { unsplash, IMG } from '../../data/images';

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink-950 pb-20 pt-32 md:min-h-[760px]">
      <img
        src={unsplash(IMG.resortPool, 2000)}
        alt=""
        aria-hidden="true"
        fetchpriority="high"
        className="absolute inset-0 h-full w-full animate-slow-zoom object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/70 via-ink-950/40 to-ink-950/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950/60 to-transparent" />

      <div className="container-lux relative">
        <div className="max-w-3xl">
          <p className="eyebrow flex animate-fade-up items-center gap-2 text-gold-300">
            <Sparkles className="h-4 w-4" /> The art of extraordinary stays
          </p>
          <h1 className="mt-5 animate-fade-up text-5xl font-semibold leading-[1.02] text-white [animation-delay:120ms] sm:text-6xl lg:text-7xl text-balance">
            Discover hotels as <em className="font-medium text-gold-300">remarkable</em> as your journey
          </h1>
          <p className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-ink-200 [animation-delay:240ms] sm:text-lg">
            Handpicked luxury hotels, resorts and private villas in the world’s most inspiring destinations — with transparent pricing and effortless reservations.
          </p>
        </div>

        <div className="mt-10 animate-fade-up [animation-delay:360ms]">
          <SearchForm variant="hero" />
        </div>

        <div className="mt-12 flex animate-fade-up flex-wrap items-center gap-x-8 gap-y-4 text-sm text-ink-200 [animation-delay:480ms]">
          <span className="flex items-center gap-2"><Star className="h-4 w-4 fill-gold-400 text-gold-400" /> Curated 4 & 5-star properties</span>
          <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-gold-400" /> Taxes & fees shown upfront</span>
          <span className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-gold-400" /> Flexible cancellation options</span>
        </div>
      </div>
    </section>
  );
}
