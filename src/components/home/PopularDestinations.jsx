import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SmartImage from '../ui/SmartImage';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import { destinations } from '../../data/content';
import { hotels } from '../../data/hotels';
import { cn } from '../../utils/helpers';

const countFor = (city) => hotels.filter((h) => h.city === city).length;

export default function PopularDestinations() {
  return (
    <section className="container-lux py-20 md:py-28">
      <SectionHeading
        eyebrow="Popular destinations"
        title="Where will you wake up next?"
        subtitle="From caldera sunsets to neon skylines, explore the destinations our guests love most."
        action={
          <Link to="/search" className="inline-flex items-center gap-2 text-sm font-semibold text-ink-900 link-underline">
            Explore all hotels <ArrowUpRight className="h-4 w-4" />
          </Link>
        }
      />
      <div className="grid auto-rows-[220px] grid-cols-2 gap-4 md:auto-rows-[260px] md:grid-cols-4">
        {destinations.map((d, i) => (
          <Reveal key={d.city} delay={i * 60} className={cn(i === 0 && 'col-span-2 row-span-2', i === 3 && 'md:col-span-2')}>
            <Link to={`/search?destination=${encodeURIComponent(d.city)}`} className="group relative block h-full overflow-hidden rounded-3xl">
              <SmartImage photo={d.image} width={i === 0 ? 1200 : 700} alt={`${d.city}, ${d.country}`} className="h-full w-full" imgClassName="transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 md:p-6">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold-300">{d.blurb}</p>
                  <h3 className={cn('font-semibold text-white', i === 0 ? 'text-4xl md:text-5xl' : 'text-2xl md:text-3xl')}>{d.city}</h3>
                  <p className="text-xs text-ink-200">
                    {d.country} · {countFor(d.city)} {countFor(d.city) === 1 ? 'hotel' : 'hotels'}
                  </p>
                </div>
                <span className="flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur transition group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
