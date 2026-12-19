import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CalendarCheck, History, User, Heart, MapPin, CalendarDays, BedDouble, Users, XCircle, Eye, Luggage, Moon, Wallet, Mail, Phone, Building, Save, LogOut,
} from 'lucide-react';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import SmartImage from '../components/ui/SmartImage';
import EmptyState from '../components/ui/EmptyState';
import HotelCard from '../components/hotel/HotelCard';
import { useAuth } from '../context/AuthContext';
import { useBookings, isUpcoming } from '../context/BookingContext';
import { useToast } from '../context/ToastContext';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { hotels } from '../data/hotels';
import { cn, formatDate, formatMoney, initials, isPhone, nightsBetween, storage, today } from '../utils/helpers';

const TABS = [
  { id: 'reservations', label: 'My reservations', icon: CalendarCheck },
  { id: 'history', label: 'Booking history', icon: History },
  { id: 'saved', label: 'Saved hotels', icon: Heart },
  { id: 'profile', label: 'Profile', icon: User },
];

const STATUS = {
  confirmed: 'bg-emerald-50 text-emerald-700',
  completed: 'bg-ink-100 text-ink-700',
  cancelled: 'bg-red-50 text-red-700',
};

const statusOf = (b) => (b.status === 'cancelled' ? 'cancelled' : b.checkOut < today() ? 'completed' : 'confirmed');

function ReservationCard({ booking, onCancel }) {
  const status = statusOf(booking);
  const daysUntil = nightsBetween(today(), booking.checkIn);
  return (
    <article className="card-lux overflow-hidden md:flex">
      <SmartImage photo={booking.hotelImage} width={600} alt={booking.hotelName} className="h-48 md:h-auto md:w-60 md:shrink-0" />
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className={cn('rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider', STATUS[status])}>{status}</span>
              {status === 'confirmed' && daysUntil > 0 && <span className="text-xs font-medium text-gold-700">In {daysUntil} {daysUntil === 1 ? 'day' : 'days'}</span>}
              {status === 'confirmed' && daysUntil === 0 && <span className="text-xs font-medium text-gold-700">Current stay</span>}
            </div>
            <h3 className="mt-2 text-2xl font-semibold text-ink-900">
              <Link to={`/hotels/${booking.hotelId}`} className="hover:text-gold-700">{booking.hotelName}</Link>
            </h3>
            <p className="flex items-center gap-1.5 text-sm text-ink-500"><MapPin className="h-3.5 w-3.5 text-gold-600" /> {booking.hotelCity}, {booking.hotelCountry}</p>
          </div>
          <div className="text-right">
            <p className="text-xl font-bold text-ink-900">{formatMoney(booking.pricing.total)}</p>
            <p className="text-xs text-ink-500">Ref. {booking.id}</p>
          </div>
        </div>
        <div className="mt-4 grid gap-3 text-sm text-ink-600 sm:grid-cols-3">
          <span className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-gold-600" /> {formatDate(booking.checkIn, { day: 'numeric', month: 'short' })} – {formatDate(booking.checkOut)}</span>
          <span className="flex items-center gap-2"><BedDouble className="h-4 w-4 text-gold-600" /> {booking.roomName}{booking.rooms > 1 ? ` × ${booking.rooms}` : ''}</span>
          <span className="flex items-center gap-2"><Users className="h-4 w-4 text-gold-600" /> {booking.adults + booking.children} guests · {booking.nights} nights</span>
        </div>
        {booking.status === 'cancelled' && booking.cancelledAt && (
          <p className="mt-3 text-xs text-ink-500">Cancelled on {formatDate(booking.cancelledAt.slice(0, 10))}</p>
        )}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-ink-100 pt-4">
          <Button to={`/booking/confirmation/${booking.id}`} variant="outline" size="sm">
            <Eye className="h-3.5 w-3.5" /> View details
          </Button>
          {status === 'confirmed' && (
            <Button variant="ghost" size="sm" className="text-red-600 hover:bg-red-50" onClick={() => onCancel(booking)}>
              <XCircle className="h-3.5 w-3.5" /> Cancel reservation
            </Button>
          )}
          {status !== 'confirmed' && (
            <Button to={`/hotels/${booking.hotelId}`} variant="ghost" size="sm">Book again</Button>
          )}
        </div>
      </div>
    </article>
  );
}

function ProfileForm({ user, onSave }) {
  const [form, setForm] = useState({ name: user.name, phone: user.phone || '', city: user.city || '' });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const dirty = form.name !== user.name || form.phone !== (user.phone || '') || form.city !== (user.city || '');

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (form.name.trim().length < 2) er.name = 'Please enter your full name.';
    if (form.phone && !isPhone(form.phone)) er.phone = 'Please enter a valid phone number.';
    setErrors(er);
    if (Object.keys(er).length) return;
    setSaving(true);
    setTimeout(() => {
      onSave({ name: form.name.trim(), phone: form.phone.trim(), city: form.city.trim() });
      setSaving(false);
    }, 500);
  };

  const field = (key, label, Icon, props = {}) => (
    <label className="block">
      <span className="label-lux">{label}</span>
      <span className="relative block">
        <Icon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
        <input
          value={form[key]}
          onChange={(e) => {
            setForm((f) => ({ ...f, [key]: e.target.value }));
            setErrors((x) => ({ ...x, [key]: undefined }));
          }}
          className={cn('input-lux pl-11', errors[key] && 'input-error')}
          aria-invalid={Boolean(errors[key])}
          {...props}
        />
      </span>
      {errors[key] && <span role="alert" className="mt-1.5 block text-xs font-medium text-red-600">{errors[key]}</span>}
    </label>
  );

  return (
    <form onSubmit={submit} noValidate className="card-lux p-6 md:p-8">
      <h2 className="text-2xl font-semibold text-ink-900">Profile information</h2>
      <p className="mt-1 text-sm text-ink-500">These details pre-fill your next reservation.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {field('name', 'Full name', User, { autoComplete: 'name' })}
        <label className="block">
          <span className="label-lux">Email address</span>
          <span className="relative block">
            <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            <input value={user.email} disabled className="input-lux cursor-not-allowed bg-ink-50 pl-11 text-ink-500" />
          </span>
        </label>
        {field('phone', 'Phone number', Phone, { type: 'tel', placeholder: '+1 555 010 2030', autoComplete: 'tel' })}
        {field('city', 'Home city', Building, { placeholder: 'e.g. London', autoComplete: 'address-level2' })}
      </div>
      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-xs text-ink-400">Member since {formatDate(user.createdAt?.slice(0, 10), { month: 'long', year: 'numeric' })}</p>
        <Button type="submit" loading={saving} disabled={!dirty}>
          <Save className="h-4 w-4" /> Save changes
        </Button>
      </div>
    </form>
  );
}

export default function Dashboard() {
  const { user, updateProfile, logout } = useAuth();
  const { getUserBookings, cancelBooking } = useBookings();
  const { notify } = useToast();
  const [params, setParams] = useSearchParams();
  const tab = TABS.some((t) => t.id === params.get('tab')) ? params.get('tab') : 'reservations';
  const [toCancel, setToCancel] = useState(null);
  const [cancelling, setCancelling] = useState(false);
  const [historyFilter, setHistoryFilter] = useState('all');
  useDocumentTitle('My dashboard');

  const all = getUserBookings(user);
  const upcoming = useMemo(() => all.filter(isUpcoming).sort((a, b) => a.checkIn.localeCompare(b.checkIn)), [all]);
  const history = useMemo(
    () =>
      all
        .filter((b) => !isUpcoming(b))
        .filter((b) => historyFilter === 'all' || statusOf(b) === historyFilter)
        .sort((a, b) => b.checkIn.localeCompare(a.checkIn)),
    [all, historyFilter],
  );
  const favorites = useMemo(() => {
    const ids = storage.get('luxora.favorites', []);
    return hotels.filter((h) => ids.includes(h.id));
  }, [tab]);

  const stats = useMemo(() => {
    const active = all.filter((b) => b.status !== 'cancelled');
    return {
      trips: active.length,
      nights: active.reduce((s, b) => s + b.nights, 0),
      spent: active.reduce((s, b) => s + b.pricing.total, 0),
      upcoming: upcoming.length,
    };
  }, [all, upcoming]);

  const setTab = (id) => {
    const p = new URLSearchParams(params);
    if (id === 'reservations') p.delete('tab');
    else p.set('tab', id);
    setParams(p, { replace: true });
  };

  const confirmCancel = () => {
    setCancelling(true);
    setTimeout(() => {
      cancelBooking(toCancel.id);
      notify(`Reservation ${toCancel.id} at ${toCancel.hotelName} was cancelled.`);
      setCancelling(false);
      setToCancel(null);
    }, 700);
  };

  const STAT_CARDS = [
    { label: 'Upcoming stays', value: stats.upcoming, icon: Luggage },
    { label: 'Total trips', value: stats.trips, icon: CalendarCheck },
    { label: 'Nights booked', value: stats.nights, icon: Moon },
    { label: 'Total value', value: formatMoney(stats.spent).replace(/\.\d+$/, ''), icon: Wallet },
  ];

  return (
    <div className="pb-24 pt-24">
      <div className="bg-ink-950 pb-24 pt-12">
        <div className="container-lux flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-500 text-xl font-bold text-ink-950">{initials(user.name)}</span>
            <div>
              <p className="eyebrow text-gold-300">My account</p>
              <h1 className="text-4xl font-semibold text-white">Hello, {user.name.split(' ')[0]}</h1>
              <p className="text-sm text-ink-400">{user.email}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button to="/search" variant="gold">Plan a new stay</Button>
            <Button variant="light" onClick={logout} aria-label="Sign out"><LogOut className="h-4 w-4" /></Button>
          </div>
        </div>
      </div>

      <div className="container-lux -mt-14">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STAT_CARDS.map(({ label, value, icon: Icon }) => (
            <div key={label} className="card-lux flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-50 text-gold-700 sm:h-11 sm:w-11"><Icon className="h-5 w-5" /></span>
              <div className="min-w-0">
                <p className="text-xl font-bold text-ink-900 sm:text-2xl">{value}</p>
                <p className="text-xs text-ink-500">{label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[240px_1fr]">
          <nav className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:px-0" aria-label="Dashboard sections">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                aria-current={tab === id ? 'page' : undefined}
                className={cn(
                  'flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition',
                  tab === id ? 'bg-ink-900 text-white' : 'bg-white text-ink-600 hover:bg-ink-50 lg:bg-transparent',
                )}
              >
                <Icon className="h-4 w-4" /> {label}
                {id === 'reservations' && upcoming.length > 0 && (
                  <span className={cn('ml-auto rounded-full px-2 text-[10px] font-bold', tab === id ? 'bg-gold-500 text-ink-950' : 'bg-gold-100 text-gold-800')}>{upcoming.length}</span>
                )}
              </button>
            ))}
          </nav>

          <section className="min-w-0 animate-fade-in" key={tab}>
            {tab === 'reservations' && (
              <div className="space-y-5">
                <h2 className="text-3xl font-semibold text-ink-900">Upcoming reservations</h2>
                {upcoming.length ? (
                  upcoming.map((b) => <ReservationCard key={b.id} booking={b} onCancel={setToCancel} />)
                ) : (
                  <EmptyState icon={Luggage} title="No upcoming stays" text="When you book a hotel it will appear here, ready to manage or cancel." action={<Button to="/search">Find your next stay</Button>} />
                )}
              </div>
            )}

            {tab === 'history' && (
              <div className="space-y-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <h2 className="text-3xl font-semibold text-ink-900">Booking history</h2>
                  <div className="flex gap-2">
                    {['all', 'completed', 'cancelled'].map((f) => (
                      <button key={f} onClick={() => setHistoryFilter(f)} aria-pressed={historyFilter === f} className={cn('chip capitalize', historyFilter === f ? 'chip-active' : 'hover:border-ink-400')}>
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
                {history.length ? (
                  history.map((b) => <ReservationCard key={b.id} booking={b} onCancel={setToCancel} />)
                ) : (
                  <EmptyState icon={History} title="Nothing here yet" text="Past and cancelled reservations will be listed here." />
                )}
              </div>
            )}

            {tab === 'saved' && (
              <div>
                <h2 className="mb-5 text-3xl font-semibold text-ink-900">Saved hotels</h2>
                {favorites.length ? (
                  <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    {favorites.map((h) => <HotelCard key={h.id} hotel={h} />)}
                  </div>
                ) : (
                  <EmptyState icon={Heart} title="No saved hotels" text="Tap the heart on any hotel page to save it for later." action={<Button to="/search">Browse hotels</Button>} />
                )}
              </div>
            )}

            {tab === 'profile' && (
              <ProfileForm
                key={user.name + user.phone + user.city}
                user={user}
                onSave={(updates) => {
                  updateProfile(updates);
                  notify('Your profile has been updated.');
                }}
              />
            )}
          </section>
        </div>
      </div>

      <Modal
        open={Boolean(toCancel)}
        onClose={() => !cancelling && setToCancel(null)}
        title="Cancel this reservation?"
        footer={
          <>
            <Button variant="outline" onClick={() => setToCancel(null)} disabled={cancelling}>Keep reservation</Button>
            <Button variant="danger" onClick={confirmCancel} loading={cancelling}>Yes, cancel</Button>
          </>
        }
      >
        {toCancel && (
          <>
            <p>
              You’re about to cancel <strong className="text-ink-900">{toCancel.roomName}</strong> at <strong className="text-ink-900">{toCancel.hotelName}</strong> for{' '}
              {formatDate(toCancel.checkIn)} – {formatDate(toCancel.checkOut)}.
            </p>
            <p className="mt-3 rounded-xl bg-ink-50 p-3 text-xs">
              {toCancel.refundable
                ? 'This rate includes free cancellation.'
                : 'This was a non-refundable rate.'}{' '}
              As this is a demo, no charges or refunds are processed.
            </p>
          </>
        )}
      </Modal>
    </div>
  );
}
