import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, LayoutGrid, List, SearchX, X, ArrowUpDown } from 'lucide-react';
import SearchForm, { readSearchParams } from '../components/search/SearchForm';
import FilterPanel from '../components/search/FilterPanel';
import HotelCard from '../components/hotel/HotelCard';
import { HotelCardSkeleton } from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import Button from '../components/ui/Button';
import { hotels, PRICE_BOUNDS, AMENITIES, HOTEL_TYPES } from '../data/hotels';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { cn, nightsBetween } from '../utils/helpers';

const SORTS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating', label: 'Guest rating' },
  { value: 'reviews', label: 'Most reviewed' },
];

const FILTER_KEYS = ['minPrice', 'maxPrice', 'rating', 'amenities', 'type', 'stars', 'deals'];
const csv = (v) => (v ? v.split(',').filter(Boolean) : []);
const effectivePrice = (h) => (h.deal ? h.price * (1 - h.deal / 100) : h.price);

const readFilters = (params) => ({
  minPrice: Math.max(PRICE_BOUNDS.min, Number(params.get('minPrice')) || PRICE_BOUNDS.min),
  maxPrice: Math.min(PRICE_BOUNDS.max, Number(params.get('maxPrice')) || PRICE_BOUNDS.max),
  rating: Number(params.get('rating')) || 0,
  amenities: csv(params.get('amenities')).filter((a) => AMENITIES.some((x) => x.id === a)),
  types: csv(params.get('type')).filter((t) => HOTEL_TYPES.includes(t)),
  stars: csv(params.get('stars')).map(Number).filter((s) => s === 4 || s === 5),
  deals: params.get('deals') === '1',
});

export default function Search() {
  const [params, setParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [drawer, setDrawer] = useState(false);
  const view = params.get('view') === 'list' ? 'list' : 'grid';
  const sort = SORTS.some((s) => s.value === params.get('sort')) ? params.get('sort') : 'recommended';

  const stay = readSearchParams(params);
  const filters = readFilters(params);
  const nights = nightsBetween(stay.checkIn, stay.checkOut);
  const guests = stay.adults + stay.children;

  useDocumentTitle(stay.destination ? `Hotels in ${stay.destination}` : 'Search hotels');

  // Simulated network latency so loading states are visible, as they would be with a real API.
  const paramKey = [stay.destination, stay.checkIn, stay.checkOut, stay.adults, stay.children, stay.rooms].join('|');
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(t);
  }, [paramKey]);

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawer]);

  const updateParams = (patch, { replace = true } = {}) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([key, value]) => {
      const empty =
        value === '' || value == null || value === false || (Array.isArray(value) && !value.length) ||
        (key === 'minPrice' && value === PRICE_BOUNDS.min) || (key === 'maxPrice' && value === PRICE_BOUNDS.max) ||
        (key === 'rating' && !value) || (key === 'sort' && value === 'recommended') || (key === 'view' && value === 'grid');
      if (empty) next.delete(key);
      else next.set(key, Array.isArray(value) ? value.join(',') : value === true ? '1' : String(value));
    });
    setParams(next, { replace });
  };

  const onFilterChange = (patch) => {
    const mapped = { ...patch };
    if ('types' in mapped) {
      mapped.type = mapped.types;
      delete mapped.types;
    }
    updateParams(mapped);
  };

  const resetFilters = () => {
    const next = new URLSearchParams(params);
    FILTER_KEYS.forEach((k) => next.delete(k));
    setParams(next, { replace: true });
  };

  // Base set = destination + capacity match. Facet counts are computed from this set.
  const baseResults = useMemo(() => {
    const q = stay.destination.trim().toLowerCase();
    return hotels.filter((h) => {
      const matchesQuery = !q || [h.city, h.country, h.name, h.type].some((f) => f.toLowerCase().includes(q));
      const maxCapacity = Math.max(...h.rooms.map((r) => r.maxGuests)) * stay.rooms;
      return matchesQuery && maxCapacity >= guests;
    });
  }, [stay.destination, stay.rooms, guests]);

  const results = useMemo(() => {
    const list = baseResults.filter((h) => {
      const price = effectivePrice(h);
      if (price < filters.minPrice) return false;
      if (filters.maxPrice < PRICE_BOUNDS.max && price > filters.maxPrice) return false;
      if (h.rating < filters.rating) return false;
      if (filters.types.length && !filters.types.includes(h.type)) return false;
      if (filters.stars.length && !filters.stars.includes(h.stars)) return false;
      if (filters.deals && !h.deal) return false;
      if (filters.amenities.length && !filters.amenities.every((a) => h.amenities.includes(a))) return false;
      return true;
    });
    const sorters = {
      recommended: (a, b) => b.rating * 100 + (b.featured ? 20 : 0) - (a.rating * 100 + (a.featured ? 20 : 0)),
      'price-asc': (a, b) => effectivePrice(a) - effectivePrice(b),
      'price-desc': (a, b) => effectivePrice(b) - effectivePrice(a),
      rating: (a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount,
      reviews: (a, b) => b.reviewsCount - a.reviewsCount,
    };
    return [...list].sort(sorters[sort]);
  }, [baseResults, filters.minPrice, filters.maxPrice, filters.rating, filters.types, filters.stars, filters.deals, filters.amenities, sort]);

  const counts = useMemo(() => {
    const types = {};
    const amenities = {};
    baseResults.forEach((h) => {
      types[h.type] = (types[h.type] || 0) + 1;
      h.amenities.forEach((a) => {
        amenities[a] = (amenities[a] || 0) + 1;
      });
    });
    return { types, amenities };
  }, [baseResults]);

  const activeChips = [
    ...filters.types.map((t) => ({ label: t, clear: () => onFilterChange({ types: filters.types.filter((x) => x !== t) }) })),
    ...filters.amenities.map((a) => ({ label: AMENITIES.find((x) => x.id === a)?.label, clear: () => onFilterChange({ amenities: filters.amenities.filter((x) => x !== a) }) })),
    ...filters.stars.map((s) => ({ label: `${s} stars`, clear: () => onFilterChange({ stars: filters.stars.filter((x) => x !== s) }) })),
    ...(filters.rating ? [{ label: `Rating ${filters.rating}+`, clear: () => onFilterChange({ rating: 0 }) }] : []),
    ...(filters.deals ? [{ label: 'Special offers', clear: () => onFilterChange({ deals: false }) }] : []),
    ...(filters.minPrice > PRICE_BOUNDS.min || filters.maxPrice < PRICE_BOUNDS.max
      ? [{ label: `$${filters.minPrice} – $${filters.maxPrice}${filters.maxPrice === PRICE_BOUNDS.max ? '+' : ''}`, clear: () => onFilterChange({ minPrice: PRICE_BOUNDS.min, maxPrice: PRICE_BOUNDS.max }) }]
      : []),
  ];

  const stayQuery = new URLSearchParams({
    checkIn: stay.checkIn,
    checkOut: stay.checkOut,
    adults: stay.adults,
    children: stay.children,
    rooms: stay.rooms,
  }).toString();

  return (
    <div className="pb-24 pt-24">
      <div className="border-b border-ink-100 bg-white pb-8 pt-6">
        <div className="container-lux">
          <SearchForm variant="compact" />
        </div>
      </div>

      <div className="container-lux mt-10 grid gap-10 lg:grid-cols-[290px_1fr]">
        <aside className="hidden lg:block">
          <div className="card-lux sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto p-6">
            <FilterPanel filters={filters} onChange={onFilterChange} onReset={resetFilters} counts={counts} />
          </div>
        </aside>

        <section aria-live="polite" aria-busy={loading}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow mb-2">{nights} {nights === 1 ? 'night' : 'nights'} · {guests} {guests === 1 ? 'guest' : 'guests'}</p>
              <h1 className="text-4xl font-semibold text-ink-900">
                {stay.destination ? <>Stays in <em className="text-gold-700">{stay.destination}</em></> : 'All luxury stays'}
              </h1>
              <p className="mt-1 text-sm text-ink-500">{loading ? 'Searching the collection…' : `${results.length} ${results.length === 1 ? 'property' : 'properties'} found`}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setDrawer(true)} className="chip px-4 py-2.5 lg:hidden">
                <SlidersHorizontal className="h-4 w-4" /> Filters {activeChips.length > 0 && <span className="rounded-full bg-gold-500 px-1.5 text-[10px] font-bold text-ink-950">{activeChips.length}</span>}
              </button>
              <label className="relative flex items-center">
                <ArrowUpDown className="pointer-events-none absolute left-3 h-4 w-4 text-ink-400" />
                <span className="sr-only">Sort results</span>
                <select
                  value={sort}
                  onChange={(e) => updateParams({ sort: e.target.value })}
                  className="appearance-none rounded-full border border-ink-200 bg-white py-2.5 pl-9 pr-4 text-xs font-semibold text-ink-800 focus:border-gold-500 focus:outline-none"
                >
                  {SORTS.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </label>
              <div className="hidden rounded-full border border-ink-200 bg-white p-1 sm:flex" role="group" aria-label="Result layout">
                {[['grid', LayoutGrid], ['list', List]].map(([v, Icon]) => (
                  <button
                    key={v}
                    onClick={() => updateParams({ view: v })}
                    aria-pressed={view === v}
                    aria-label={`${v} view`}
                    className={cn('rounded-full p-2 transition', view === v ? 'bg-ink-900 text-white' : 'text-ink-500 hover:text-ink-900')}
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {activeChips.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {activeChips.map((chip) => (
                <button key={chip.label} onClick={chip.clear} className="chip border-gold-300 bg-gold-50 text-gold-800 hover:border-gold-500">
                  {chip.label} <X className="h-3 w-3" />
                </button>
              ))}
              <button onClick={resetFilters} className="ml-1 text-xs font-semibold text-ink-500 underline-offset-4 hover:text-ink-900 hover:underline">
                Clear all
              </button>
            </div>
          )}

          <div className={cn('mt-8 grid gap-6', view === 'grid' ? 'sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1')}>
            {loading &&
              Array.from({ length: view === 'grid' ? 6 : 3 }).map((_, i) => <HotelCardSkeleton key={i} horizontal={view === 'list'} />)}
            {!loading &&
              results.map((h, i) => (
                <div key={h.id} className="animate-fade-up" style={{ animationDelay: `${i * 50}ms` }}>
                  <HotelCard hotel={h} layout={view} query={stayQuery} nights={nights} />
                </div>
              ))}
          </div>

          {!loading && results.length === 0 && (
            <EmptyState
              icon={SearchX}
              title="No stays match your search"
              text={
                baseResults.length
                  ? 'Try widening your price range or removing a few filters to see more properties.'
                  : `We couldn’t find hotels for “${stay.destination}” that fit ${guests} guests in ${stay.rooms} ${stay.rooms === 1 ? 'room' : 'rooms'}. Try another destination or add rooms.`
              }
              action={
                baseResults.length ? (
                  <Button onClick={resetFilters}>Reset filters</Button>
                ) : (
                  <Button to="/search">View all hotels</Button>
                )
              }
            />
          )}
        </section>
      </div>

      {drawer && (
        <div className="fixed inset-0 z-[80] lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <button className="absolute inset-0 animate-fade-in bg-ink-950/50" onClick={() => setDrawer(false)} aria-label="Close filters" />
          <div className="absolute inset-y-0 right-0 flex w-full max-w-sm animate-slide-in flex-col bg-white">
            <div className="flex items-center justify-between border-b border-ink-100 px-5 py-4">
              <p className="font-semibold">Refine results</p>
              <button onClick={() => setDrawer(false)} aria-label="Close filters" className="rounded-full p-1.5 hover:bg-ink-100">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              <FilterPanel filters={filters} onChange={onFilterChange} onReset={resetFilters} counts={counts} />
            </div>
            <div className="border-t border-ink-100 p-4">
              <Button className="w-full" onClick={() => setDrawer(false)}>
                Show {results.length} {results.length === 1 ? 'property' : 'properties'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
