import { Gem, Receipt, CalendarClock, Headset } from 'lucide-react';
import Reveal from '../ui/Reveal';
import SmartImage from '../ui/SmartImage';
import { perks } from '../../data/content';
import { IMG } from '../../data/images';

const ICONS = [Gem, Receipt, CalendarClock, Headset];

export default function WhyLuxora() {
  return (
    <section className="container-lux grid items-center gap-14 py-20 md:py-28 lg:grid-cols-2">
      <Reveal className="relative">
        <SmartImage photo={IMG.lobby} width={1000} alt="Elegant hotel lobby" className="h-[420px] rounded-3xl md:h-[520px]" />
        <div className="absolute -bottom-8 right-4 w-56 rounded-3xl bg-white p-6 shadow-luxe md:-right-8">
          <p className="font-display text-5xl font-semibold text-ink-900">4.8<span className="text-2xl text-gold-600">/5</span></p>
          <p className="mt-1 text-sm text-ink-500">Average guest rating across our collection</p>
        </div>
      </Reveal>
      <div>
        <p className="eyebrow mb-3">Why LUXORA</p>
        <h2 className="text-4xl font-semibold leading-tight text-ink-900 md:text-5xl text-balance">Luxury, without the guesswork</h2>
        <p className="mt-4 max-w-lg text-ink-500">
          We partner only with hotels that meet our standards for design, hospitality and location — so every stay feels considered from the first click.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {perks.map((p, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={p.title} delay={i * 80} className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold-50 text-gold-700">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-sans text-base font-bold text-ink-900">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-500">{p.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
