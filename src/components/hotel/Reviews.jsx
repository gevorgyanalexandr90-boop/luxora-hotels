import { useMemo, useState } from 'react';
import { Star } from 'lucide-react';
import { formatDate, initials, ratingLabel } from '../../utils/helpers';

const CATEGORIES = ['Cleanliness', 'Service', 'Location', 'Comfort', 'Value'];

export default function Reviews({ hotel }) {
  const [sort, setSort] = useState('recent');
  const reviews = useMemo(() => {
    const list = [...hotel.reviews];
    if (sort === 'recent') list.sort((a, b) => b.date.localeCompare(a.date));
    if (sort === 'highest') list.sort((a, b) => b.rating - a.rating);
    if (sort === 'lowest') list.sort((a, b) => a.rating - b.rating);
    return list;
  }, [hotel.reviews, sort]);

  // Deterministic category scores derived from the overall rating.
  const scores = CATEGORIES.map((c, i) => ({ c, v: Math.min(5, Math.max(3.8, hotel.rating + ((i % 3) - 1) * 0.1)) }));

  return (
    <div className="space-y-8">
      <div className="card-lux grid gap-6 p-6 sm:grid-cols-[200px_1fr] sm:items-center md:p-8">
        <div>
          <p className="font-display text-6xl font-semibold text-ink-900">{hotel.rating.toFixed(1)}</p>
          <p className="mt-1 font-semibold text-ink-900">{ratingLabel(hotel.rating)}</p>
          <p className="text-sm text-ink-500">Based on {hotel.reviewsCount.toLocaleString()} guest reviews</p>
        </div>
        <div className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {scores.map(({ c, v }) => (
            <div key={c}>
              <div className="mb-1 flex justify-between text-xs font-medium text-ink-600">
                <span>{c}</span>
                <span>{v.toFixed(1)}</span>
              </div>
              <div className="h-1.5 rounded-full bg-ink-100">
                <div className="h-1.5 rounded-full bg-gold-500" style={{ width: `${(v / 5) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-5 flex items-center justify-between gap-4">
          <p className="text-sm text-ink-500">Showing {reviews.length} recent reviews</p>
          <label className="flex items-center gap-2 text-sm text-ink-600">
            Sort
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border border-ink-200 bg-white px-3 py-1.5 text-sm font-medium focus:border-gold-500 focus:outline-none">
              <option value="recent">Most recent</option>
              <option value="highest">Highest rated</option>
              <option value="lowest">Lowest rated</option>
            </select>
          </label>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {reviews.map((r) => (
            <article key={r.id} className="card-lux p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink-900 text-sm font-bold text-gold-300">{initials(r.name)}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-ink-900">{r.name}</p>
                  <p className="text-xs text-ink-500">{r.country} · {formatDate(r.date, { month: 'long', year: 'numeric' })}</p>
                </div>
                <span className="flex items-center gap-1 rounded-lg bg-gold-50 px-2 py-1 text-xs font-bold text-gold-800">
                  <Star className="h-3 w-3 fill-gold-500 text-gold-500" /> {r.rating.toFixed(1)}
                </span>
              </div>
              <h5 className="mt-4 font-semibold text-ink-900">“{r.title}”</h5>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{r.text}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
