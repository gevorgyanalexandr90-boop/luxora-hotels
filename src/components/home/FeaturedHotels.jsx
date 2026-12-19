import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import HotelCard from '../hotel/HotelCard';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import { hotels } from '../../data/hotels';
import { cn } from '../../utils/helpers';

const TABS = ['All', 'Resort', 'City Hotel', 'Boutique', 'Villa'];

export default function FeaturedHotels() {
  const [tab, setTab] = useState('All');
  const list = hotels
    .filter((h) => (tab === 'All' ? h.featured : h.type === tab))
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6);

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container-lux">
        <SectionHeading
          eyebrow="Featured collection"
          title="Exceptional stays, handpicked for you"
          subtitle="Our most-loved properties, celebrated for impeccable service and unforgettable settings."
          action={
            <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:px-0" role="tablist" aria-label="Filter featured hotels">
              {TABS.map((t) => (
                <button
                  key={t}
                  role="tab"
                  aria-selected={tab === t}
                  onClick={() => setTab(t)}
                  className={cn('chip shrink-0 px-4 py-2', tab === t ? 'chip-active' : 'hover:border-ink-400')}
                >
                  {t}
                </button>
              ))}
            </div>
          }
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((h, i) => (
            <Reveal key={`${tab}-${h.id}`} delay={i * 80}>
              <HotelCard hotel={h} />
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to={tab === 'All' ? '/search' : `/search?type=${encodeURIComponent(tab)}`} className="inline-flex items-center gap-2 rounded-full border border-ink-300 px-6 py-3 text-sm font-semibold text-ink-900 transition hover:border-ink-900 hover:bg-ink-900 hover:text-white">
            View all {tab === 'All' ? 'hotels' : `${tab.toLowerCase()}s`} <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
