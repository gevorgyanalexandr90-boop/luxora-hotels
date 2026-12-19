import { RotateCcw, Star } from 'lucide-react';
import { AMENITIES, HOTEL_TYPES, PRICE_BOUNDS } from '../../data/hotels';
import AmenityIcon from '../ui/AmenityIcon';
import { cn, formatPrice } from '../../utils/helpers';

const RATING_OPTIONS = [
  { value: 0, label: 'Any' },
  { value: 4.5, label: '4.5+' },
  { value: 4.7, label: '4.7+' },
  { value: 4.8, label: '4.8+' },
];

function Section({ title, children }) {
  return (
    <div className="border-b border-ink-100 py-6 first:pt-0 last:border-0">
      <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink-900">{title}</h4>
      {children}
    </div>
  );
}

export default function FilterPanel({ filters, onChange, onReset, counts }) {
  const { minPrice, maxPrice, rating, amenities, types, stars, deals } = filters;
  const step = 10;
  const range = PRICE_BOUNDS.max - PRICE_BOUNDS.min;
  const left = ((minPrice - PRICE_BOUNDS.min) / range) * 100;
  const right = 100 - ((maxPrice - PRICE_BOUNDS.min) / range) * 100;

  const toggle = (key, value) => {
    const list = filters[key];
    onChange({ [key]: list.includes(value) ? list.filter((v) => v !== value) : [...list, value] });
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-2xl font-semibold text-ink-900">Filters</h3>
        <button onClick={onReset} className="flex items-center gap-1.5 text-xs font-semibold text-gold-700 hover:text-ink-900">
          <RotateCcw className="h-3.5 w-3.5" /> Reset all
        </button>
      </div>

      <Section title="Nightly price">
        <div className="mb-5 flex items-center justify-between text-sm font-semibold text-ink-900">
          <span className="rounded-lg bg-ink-50 px-3 py-1.5">{formatPrice(minPrice)}</span>
          <span className="text-ink-300">—</span>
          <span className="rounded-lg bg-ink-50 px-3 py-1.5">{formatPrice(maxPrice)}{maxPrice === PRICE_BOUNDS.max && '+'}</span>
        </div>
        <div className="relative h-5">
          <div className="absolute top-1/2 h-1 w-full -translate-y-1/2 rounded-full bg-ink-100" />
          <div className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-gold-500" style={{ left: `${left}%`, right: `${right}%` }} />
          <input
            type="range"
            aria-label="Minimum price"
            min={PRICE_BOUNDS.min}
            max={PRICE_BOUNDS.max}
            step={step}
            value={minPrice}
            onChange={(e) => onChange({ minPrice: Math.min(Number(e.target.value), maxPrice - step * 5) })}
            className="range-lux absolute inset-0 w-full"
          />
          <input
            type="range"
            aria-label="Maximum price"
            min={PRICE_BOUNDS.min}
            max={PRICE_BOUNDS.max}
            step={step}
            value={maxPrice}
            onChange={(e) => onChange({ maxPrice: Math.max(Number(e.target.value), minPrice + step * 5) })}
            className="range-lux absolute inset-0 w-full"
          />
        </div>
      </Section>

      <Section title="Special offers">
        <label className="flex cursor-pointer items-center justify-between gap-3">
          <span className="text-sm text-ink-700">Only show hotels with deals</span>
          <span className="relative inline-flex">
            <input type="checkbox" checked={deals} onChange={(e) => onChange({ deals: e.target.checked })} className="peer sr-only" />
            <span className="h-6 w-11 rounded-full bg-ink-200 transition peer-checked:bg-gold-500 peer-focus-visible:ring-2 peer-focus-visible:ring-gold-500" />
            <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition peer-checked:translate-x-5" />
          </span>
        </label>
      </Section>

      <Section title="Guest rating">
        <div className="grid grid-cols-4 gap-2">
          {RATING_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange({ rating: opt.value })}
              aria-pressed={rating === opt.value}
              className={cn('chip justify-center', rating === opt.value ? 'chip-active' : 'hover:border-ink-400')}
            >
              {opt.value > 0 && <Star className="h-3 w-3 fill-current" />}
              {opt.label}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Star category">
        <div className="flex gap-2">
          {[5, 4].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => toggle('stars', s)}
              aria-pressed={stars.includes(s)}
              className={cn('chip flex-1 justify-center', stars.includes(s) ? 'chip-active' : 'hover:border-ink-400')}
            >
              {s} <Star className="h-3 w-3 fill-current" />
            </button>
          ))}
        </div>
      </Section>

      <Section title="Property type">
        <div className="space-y-3">
          {HOTEL_TYPES.map((type) => (
            <label key={type} className="flex cursor-pointer items-center justify-between gap-3 text-sm text-ink-700">
              <span className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={types.includes(type)}
                  onChange={() => toggle('types', type)}
                  className="h-4 w-4 rounded border-ink-300 accent-ink-900"
                />
                {type}
              </span>
              <span className="text-xs text-ink-400">{counts?.types?.[type] ?? 0}</span>
            </label>
          ))}
        </div>
      </Section>

      <Section title="Amenities">
        <div className="space-y-3">
          {AMENITIES.map((a) => (
            <label key={a.id} className="flex cursor-pointer items-center justify-between gap-3 text-sm text-ink-700">
              <span className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={amenities.includes(a.id)}
                  onChange={() => toggle('amenities', a.id)}
                  className="h-4 w-4 rounded border-ink-300 accent-ink-900"
                />
                <AmenityIcon id={a.id} className="h-4 w-4 text-ink-400" />
                {a.label}
              </span>
              <span className="text-xs text-ink-400">{counts?.amenities?.[a.id] ?? 0}</span>
            </label>
          ))}
        </div>
      </Section>
    </div>
  );
}
