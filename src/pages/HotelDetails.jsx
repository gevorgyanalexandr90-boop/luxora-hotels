import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { MapPin, ChevronRight, CalendarDays, Share2, Heart, Clock, ShieldCheck, Info, BedDouble } from 'lucide-react';
import Gallery from '../components/hotel/Gallery';
import RoomCard from '../components/hotel/RoomCard';
import Reviews from '../components/hotel/Reviews';
import LocationMap from '../components/hotel/LocationMap';
import GuestPicker from '../components/search/GuestPicker';
import { readSearchParams } from '../components/search/SearchForm';
import AmenityIcon from '../components/ui/AmenityIcon';
import { Stars, RatingBadge } from '../components/ui/Rating';
import Button from '../components/ui/Button';
import HotelCard from '../components/hotel/HotelCard';
import { Skeleton } from '../components/ui/Skeleton';
import { AMENITIES, getHotelById, hotels } from '../data/hotels';
import { useToast } from '../context/ToastContext';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { addDays, calculatePrice, cn, formatMoney, formatPrice, nightsBetween, storage, today } from '../utils/helpers';
import NotFound from './NotFound';

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'amenities', label: 'Amenities' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'location', label: 'Location' },
];

const FAV_KEY = 'luxora.favorites';

export default function HotelDetails() {
  const { id } = useParams();
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const { notify } = useToast();
  const hotel = getHotelById(id);
  const stay = readSearchParams(params);
  const [loading, setLoading] = useState(true);
  const [roomId, setRoomId] = useState(params.get('room') || '');
  const [error, setError] = useState('');
  const [favorites, setFavorites] = useState(() => storage.get(FAV_KEY, []));

  useDocumentTitle(hotel ? hotel.name : 'Hotel not found');

  useEffect(() => {
    setLoading(true);
    setRoomId(params.get('room') || '');
    const t = setTimeout(() => setLoading(false), 350);
    return () => clearTimeout(t);
  }, [id]);

  const nights = nightsBetween(stay.checkIn, stay.checkOut);
  const guests = stay.adults + stay.children;
  const room = hotel?.rooms.find((r) => r.id === roomId);
  const discount = hotel?.deal || 0;

  const pricing = useMemo(
    () => (room ? calculatePrice({ nightly: room.price, nights, rooms: stay.rooms, discountPct: discount }) : null),
    [room, nights, stay.rooms, discount],
  );

  const similar = useMemo(
    () => (hotel ? hotels.filter((h) => h.id !== hotel.id && (h.type === hotel.type || h.country === hotel.country)).slice(0, 3) : []),
    [hotel],
  );

  if (!hotel) return <NotFound />;

  const updateStay = (patch) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([k, v]) => next.set(k, String(v)));
    setParams(next, { replace: true });
    setError('');
  };

  const selectRoom = (rid) => {
    setRoomId(rid);
    setError('');
    const next = new URLSearchParams(params);
    next.set('room', rid);
    setParams(next, { replace: true });
  };

  const isFav = favorites.includes(hotel.id);
  const toggleFav = () => {
    const next = isFav ? favorites.filter((f) => f !== hotel.id) : [...favorites, hotel.id];
    setFavorites(next);
    storage.set(FAV_KEY, next);
    notify(isFav ? 'Removed from your saved hotels.' : 'Saved to your favourites.', 'info');
  };

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: hotel.name, url });
      else {
        navigator.clipboard?.writeText(url).catch(() => {});
        notify('Link copied to clipboard.', 'info');
      }
    } catch {
      /* user cancelled share sheet */
    }
  };

  const bookNow = () => {
    if (!room) {
      setError('Please select a room to continue.');
      document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (nights < 1) {
      setError('Please choose valid check-in and check-out dates.');
      return;
    }
    if (guests > room.maxGuests * stay.rooms) {
      setError(`This room fits ${room.maxGuests * stay.rooms} guests. Add rooms or choose a larger room.`);
      return;
    }
    const q = new URLSearchParams({
      room: room.id,
      checkIn: stay.checkIn,
      checkOut: stay.checkOut,
      adults: stay.adults,
      children: stay.children,
      rooms: stay.rooms,
    });
    navigate(`/booking/${hotel.id}?${q.toString()}`);
  };

  if (loading) {
    return (
      <div className="container-lux pb-24 pt-28">
        <Skeleton className="h-4 w-60" />
        <Skeleton className="mt-6 h-10 w-2/3" />
        <Skeleton className="mt-3 h-4 w-1/3" />
        <Skeleton className="mt-8 h-[340px] rounded-3xl sm:h-[440px] lg:h-[520px]" />
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
          <div className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
          <Skeleton className="h-80 rounded-3xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="pb-28 pt-24 lg:pb-24">
      <div className="container-lux">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 pt-4 text-xs text-ink-500">
          <Link to="/" className="hover:text-ink-900">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to={`/search?destination=${encodeURIComponent(hotel.city)}`} className="hover:text-ink-900">{hotel.city}</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-ink-900">{hotel.name}</span>
        </nav>

        <header className="mt-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <Stars count={hotel.stars} />
              <span className="rounded-full bg-ink-900 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">{hotel.type}</span>
              {hotel.deal && <span className="rounded-full bg-gold-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink-950">{hotel.deal}% off</span>}
            </div>
            <h1 className="mt-3 text-4xl font-semibold leading-tight text-ink-900 md:text-6xl">{hotel.name}</h1>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-500">
              <MapPin className="h-4 w-4 text-gold-600" /> {hotel.address}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <RatingBadge rating={hotel.rating} reviews={hotel.reviewsCount} />
            <button onClick={share} aria-label="Share this hotel" className="rounded-full border border-ink-200 bg-white p-3 transition hover:border-ink-900">
              <Share2 className="h-4 w-4" />
            </button>
            <button onClick={toggleFav} aria-label={isFav ? 'Remove from favourites' : 'Save to favourites'} aria-pressed={isFav} className="rounded-full border border-ink-200 bg-white p-3 transition hover:border-ink-900">
              <Heart className={cn('h-4 w-4', isFav && 'fill-red-500 text-red-500')} />
            </button>
          </div>
        </header>

        <div className="mt-8">
          <Gallery images={hotel.images} name={hotel.name} />
        </div>

        <div className="sticky top-[61px] z-30 -mx-4 mt-8 border-b border-ink-100 bg-ivory/95 px-4 backdrop-blur sm:mx-0 sm:px-0">
          <nav className="no-scrollbar flex gap-8 overflow-x-auto" aria-label="Hotel sections">
            {SECTIONS.map((s) => (
              <a key={s.id} href={`#${s.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }} className="shrink-0 border-b-2 border-transparent py-4 text-sm font-semibold text-ink-500 transition hover:border-gold-500 hover:text-ink-900">
                {s.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_380px]">
          <div className="min-w-0 space-y-20">
            <section id="overview" className="scroll-mt-36">
              <p className="eyebrow mb-3">Overview</p>
              <h2 className="text-3xl font-semibold text-ink-900 md:text-4xl">{hotel.tagline}</h2>
              <p className="mt-5 leading-relaxed text-ink-600">{hotel.description}</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  { icon: Clock, title: 'Check-in from 3:00 PM', text: 'Check-out until 12:00 PM' },
                  { icon: ShieldCheck, title: 'Flexible options', text: 'Free cancellation on select rooms' },
                  { icon: Info, title: 'Good to know', text: 'Children of all ages welcome' },
                ].map(({ icon: Icon, title, text }) => (
                  <div key={title} className="card-lux flex gap-3 p-4">
                    <Icon className="h-5 w-5 shrink-0 text-gold-600" />
                    <div>
                      <p className="text-sm font-semibold text-ink-900">{title}</p>
                      <p className="text-xs text-ink-500">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="rooms" className="scroll-mt-36">
              <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="eyebrow mb-3">Rooms & suites</p>
                  <h2 className="text-3xl font-semibold text-ink-900 md:text-4xl">Choose your room</h2>
                </div>
                <p className="text-sm text-ink-500">
                  Prices for {nights} {nights === 1 ? 'night' : 'nights'} · {stay.rooms} {stay.rooms === 1 ? 'room' : 'rooms'} · {guests} {guests === 1 ? 'guest' : 'guests'}
                </p>
              </div>
              <div className="space-y-5">
                {hotel.rooms.map((r) => (
                  <RoomCard key={r.id} room={r} selected={r.id === roomId} onSelect={selectRoom} nights={nights} rooms={stay.rooms} guests={guests} discount={discount} />
                ))}
              </div>
            </section>

            <section id="amenities" className="scroll-mt-36">
              <p className="eyebrow mb-3">Amenities</p>
              <h2 className="text-3xl font-semibold text-ink-900 md:text-4xl">Everything for an effortless stay</h2>
              <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
                {AMENITIES.map((a) => {
                  const has = hotel.amenities.includes(a.id);
                  return (
                    <div key={a.id} className={cn('flex items-center gap-3 rounded-2xl border p-4', has ? 'border-ink-100 bg-white' : 'border-dashed border-ink-100 bg-transparent opacity-45')}>
                      <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl', has ? 'bg-gold-50 text-gold-700' : 'bg-ink-50 text-ink-400')}>
                        <AmenityIcon id={a.id} className="h-5 w-5" />
                      </span>
                      <span className={cn('text-sm font-medium', has ? 'text-ink-900' : 'text-ink-400 line-through')}>{a.label}</span>
                    </div>
                  );
                })}
              </div>
            </section>

            <section id="reviews" className="scroll-mt-36">
              <p className="eyebrow mb-3">Guest reviews</p>
              <h2 className="mb-8 text-3xl font-semibold text-ink-900 md:text-4xl">What guests are saying</h2>
              <Reviews hotel={hotel} />
            </section>

            <section id="location" className="scroll-mt-36">
              <p className="eyebrow mb-3">Location</p>
              <h2 className="mb-8 text-3xl font-semibold text-ink-900 md:text-4xl">{hotel.city}, {hotel.country}</h2>
              <LocationMap hotel={hotel} />
            </section>
          </div>

          {/* Booking widget */}
          <aside id="book" className="scroll-mt-36">
            <div className="card-lux sticky top-36 p-6 shadow-luxe">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs text-ink-500">{room ? room.name : 'From'}</p>
                  <p className="text-3xl font-bold text-ink-900">
                    {formatPrice(Math.round((room?.price || Math.min(...hotel.rooms.map((r) => r.price))) * (1 - discount / 100)))}
                    <span className="text-sm font-medium text-ink-500"> / night</span>
                  </p>
                </div>
                {discount > 0 && <span className="rounded-full bg-gold-50 px-2.5 py-1 text-xs font-bold text-gold-800">Save {discount}%</span>}
              </div>

              <div className="mt-6 overflow-hidden rounded-2xl border border-ink-200">
                <div className="grid grid-cols-2 divide-x divide-ink-200">
                  <label className="block p-3">
                    <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-500"><CalendarDays className="h-3.5 w-3.5" /> Check-in</span>
                    <input
                      type="date"
                      value={stay.checkIn}
                      min={today()}
                      onChange={(e) => e.target.value && updateStay({ checkIn: e.target.value, checkOut: stay.checkOut <= e.target.value ? addDays(e.target.value, 1) : stay.checkOut })}
                      className="mt-1 w-full bg-transparent text-sm font-semibold focus:outline-none"
                    />
                  </label>
                  <label className="block p-3">
                    <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-500"><CalendarDays className="h-3.5 w-3.5" /> Check-out</span>
                    <input
                      type="date"
                      value={stay.checkOut}
                      min={addDays(stay.checkIn, 1)}
                      onChange={(e) => e.target.value && updateStay({ checkOut: e.target.value })}
                      className="mt-1 w-full bg-transparent text-sm font-semibold focus:outline-none"
                    />
                  </label>
                </div>
                <div className="border-t border-ink-200 p-3">
                  <GuestPicker adults={stay.adults} children={stay.children} rooms={stay.rooms} onChange={updateStay} />
                </div>
              </div>

              {pricing ? (
                <dl className="mt-6 space-y-2.5 text-sm">
                  <div className="flex justify-between text-ink-600">
                    <dt>{formatPrice(room.price)} × {nights} {nights === 1 ? 'night' : 'nights'} × {stay.rooms} {stay.rooms === 1 ? 'room' : 'rooms'}</dt>
                    <dd>{formatMoney(pricing.base)}</dd>
                  </div>
                  {pricing.discount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <dt>Special offer (−{discount}%)</dt>
                      <dd>−{formatMoney(pricing.discount)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between text-ink-600">
                    <dt>Taxes (12%)</dt>
                    <dd>{formatMoney(pricing.taxes)}</dd>
                  </div>
                  <div className="flex justify-between text-ink-600">
                    <dt>Service fee (4%)</dt>
                    <dd>{formatMoney(pricing.serviceFee)}</dd>
                  </div>
                  <div className="flex justify-between border-t border-ink-100 pt-3 text-base font-bold text-ink-900">
                    <dt>Total</dt>
                    <dd>{formatMoney(pricing.total)}</dd>
                  </div>
                </dl>
              ) : (
                <div className="mt-6 flex items-center gap-3 rounded-2xl bg-ink-50 p-4 text-sm text-ink-600">
                  <BedDouble className="h-5 w-5 shrink-0 text-gold-600" />
                  Select a room below to see your total price.
                </div>
              )}

              {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-700">{error}</p>}

              <Button onClick={bookNow} variant="gold" size="lg" className="mt-6 w-full">
                {room ? 'Book now' : 'Select a room'}
              </Button>
              <p className="mt-3 text-center text-xs text-ink-500">You won’t be charged — this is a demo reservation.</p>
            </div>
          </aside>
        </div>

        {similar.length > 0 && (
          <section className="mt-24">
            <p className="eyebrow mb-3">You may also like</p>
            <h2 className="mb-8 text-3xl font-semibold text-ink-900 md:text-4xl">Similar stays</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((h) => (
                <HotelCard key={h.id} hotel={h} query={`checkIn=${stay.checkIn}&checkOut=${stay.checkOut}&adults=${stay.adults}&children=${stay.children}&rooms=${stay.rooms}`} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile booking bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-100 bg-white/95 p-4 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-lg font-bold text-ink-900">{pricing ? formatMoney(pricing.total) : `From ${formatPrice(Math.round(Math.min(...hotel.rooms.map((r) => r.price)) * (1 - discount / 100)))}`}</p>
            <p className="text-xs text-ink-500">{pricing ? `${nights} nights · incl. taxes & fees` : 'per night'}</p>
          </div>
          <Button onClick={room ? bookNow : () => document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth' })} variant="gold">
            {room ? 'Book now' : 'Choose room'}
          </Button>
        </div>
      </div>
    </div>
  );
}
