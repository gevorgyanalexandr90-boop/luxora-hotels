import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CalendarDays, Search } from 'lucide-react';
import DestinationInput from './DestinationInput';
import GuestPicker from './GuestPicker';
import { addDays, cn, defaultStay, nightsBetween, today } from '../../utils/helpers';

export const readSearchParams = (params) => {
  const stay = defaultStay();
  const checkIn = params.get('checkIn') && params.get('checkIn') >= today() ? params.get('checkIn') : stay.checkIn;
  let checkOut = params.get('checkOut') || stay.checkOut;
  if (checkOut <= checkIn) checkOut = addDays(checkIn, 1);
  const adults = Math.min(12, Math.max(1, Number(params.get('adults')) || 2));
  const children = Math.min(8, Math.max(0, Number(params.get('children')) || 0));
  const rooms = Math.min(adults, Math.max(1, Number(params.get('rooms')) || 1));
  return { destination: params.get('destination') || '', checkIn, checkOut, adults, children, rooms };
};

export default function SearchForm({ variant = 'hero', className }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [form, setForm] = useState(() => readSearchParams(params));
  const [error, setError] = useState('');

  // Keep the compact form in sync when the URL changes (e.g. browser back/forward).
  useEffect(() => {
    if (variant === 'compact') setForm(readSearchParams(params));
  }, [params, variant]);

  const set = (patch) => {
    setError('');
    setForm((f) => ({ ...f, ...patch }));
  };

  const onCheckIn = (value) => {
    if (!value) return;
    set({ checkIn: value, checkOut: form.checkOut <= value ? addDays(value, 1) : form.checkOut });
  };

  const submit = (e) => {
    e.preventDefault();
    if (!form.checkIn || !form.checkOut || nightsBetween(form.checkIn, form.checkOut) < 1) {
      setError('Please choose a check-out date after your check-in date.');
      return;
    }
    if (nightsBetween(form.checkIn, form.checkOut) > 30) {
      setError('Stays are limited to 30 nights. Please shorten your dates.');
      return;
    }
    const next = new URLSearchParams(variant === 'compact' ? params : undefined);
    Object.entries(form).forEach(([k, v]) => {
      if (v === '' || v == null) next.delete(k);
      else next.set(k, String(v).trim());
    });
    navigate(`/search?${next.toString()}`);
  };

  const nights = nightsBetween(form.checkIn, form.checkOut);
  const hero = variant === 'hero';

  const field = 'rounded-2xl px-4 py-3 transition hover:bg-ink-50 focus-within:bg-ink-50';

  return (
    <form
      onSubmit={submit}
      className={cn(
        'relative grid gap-1 bg-white p-2 md:grid-cols-[1.4fr_1fr_1fr_1.2fr_auto] md:items-center',
        hero ? 'rounded-3xl shadow-luxe md:rounded-full' : 'rounded-2xl border border-ink-100 shadow-card md:rounded-full',
        className,
      )}
      aria-label="Search hotels"
    >
      <div className={cn(field, 'md:rounded-full')}>
        <DestinationInput
          value={form.destination}
          onChange={(destination) => set({ destination })}
          onSelectHotel={(id) =>
            navigate(`/hotels/${id}?checkIn=${form.checkIn}&checkOut=${form.checkOut}&adults=${form.adults}&children=${form.children}&rooms=${form.rooms}`)
          }
        />
      </div>

      <label className={cn(field, 'flex items-center gap-3 md:rounded-full md:border-l md:border-ink-100')}>
        <CalendarDays className="h-5 w-5 shrink-0 text-gold-600" />
        <span className="min-w-0 flex-1">
          <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink-500">Check-in</span>
          <input
            type="date"
            value={form.checkIn}
            min={today()}
            onChange={(e) => onCheckIn(e.target.value)}
            className="w-full bg-transparent text-sm font-semibold text-ink-900 focus:outline-none"
            required
          />
        </span>
      </label>

      <label className={cn(field, 'flex items-center gap-3 md:rounded-full md:border-l md:border-ink-100')}>
        <CalendarDays className="h-5 w-5 shrink-0 text-gold-600" />
        <span className="min-w-0 flex-1">
          <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink-500">
            Check-out {nights > 0 && <span className="normal-case tracking-normal text-gold-600">· {nights} {nights === 1 ? 'night' : 'nights'}</span>}
          </span>
          <input
            type="date"
            value={form.checkOut}
            min={addDays(form.checkIn || today(), 1)}
            onChange={(e) => e.target.value && set({ checkOut: e.target.value })}
            className="w-full bg-transparent text-sm font-semibold text-ink-900 focus:outline-none"
            required
          />
        </span>
      </label>

      <div className={cn(field, 'md:rounded-full md:border-l md:border-ink-100')}>
        <GuestPicker adults={form.adults} children={form.children} rooms={form.rooms} onChange={set} />
      </div>

      <button
        type="submit"
        className="mt-1 flex items-center justify-center gap-2 rounded-2xl bg-ink-900 px-7 py-4 text-sm font-semibold text-white transition hover:bg-gold-600 md:mt-0 md:h-14 md:w-14 md:rounded-full md:p-0 lg:w-auto lg:px-7"
        aria-label="Search hotels"
      >
        <Search className="h-5 w-5" />
        <span className="md:hidden lg:inline">Search</span>
      </button>

      {error && (
        <p role="alert" className="absolute -bottom-9 left-4 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700">
          {error}
        </p>
      )}
    </form>
  );
}
