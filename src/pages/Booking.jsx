import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ChevronLeft, Lock, User, Mail, Phone, Tag, CheckCircle2, Info, LogIn, Building2 } from 'lucide-react';
import BookingSummary from '../components/hotel/BookingSummary';
import { readSearchParams } from '../components/search/SearchForm';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import { getHotelById } from '../data/hotels';
import { useAuth } from '../context/AuthContext';
import { useBookings } from '../context/BookingContext';
import { useToast } from '../context/ToastContext';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { evaluatePromo } from '../utils/promos';
import { calculatePrice, cn, isEmail, isPhone, nightsBetween } from '../utils/helpers';

const COUNTRIES = ['United States', 'United Kingdom', 'Canada', 'Australia', 'France', 'Germany', 'Italy', 'Spain', 'United Arab Emirates', 'Japan', 'Armenia', 'India', 'Brazil', 'Other'];
const ARRIVAL = ['I don’t know yet', '12:00 – 15:00', '15:00 – 18:00', '18:00 – 21:00', '21:00 – 00:00', 'After midnight'];

function Field({ label, error, icon: Icon, children, optional }) {
  return (
    <label className="block">
      <span className="label-lux">
        {label} {optional && <span className="font-normal normal-case tracking-normal text-ink-400">(optional)</span>}
      </span>
      <span className="relative block">
        {Icon && <Icon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />}
        {children}
      </span>
      {error && <span role="alert" className="mt-1.5 block text-xs font-medium text-red-600">{error}</span>}
    </label>
  );
}

export default function Booking() {
  const { hotelId } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addBooking } = useBookings();
  const { notify } = useToast();
  useDocumentTitle('Complete your booking');

  const hotel = getHotelById(hotelId);
  const room = hotel?.rooms.find((r) => r.id === params.get('room'));
  const stay = readSearchParams(params);
  const nights = nightsBetween(stay.checkIn, stay.checkOut);
  const guests = stay.adults + stay.children;

  const [firstName, ...rest] = (user?.name || '').split(' ');
  const [form, setForm] = useState({
    firstName: firstName || '',
    lastName: rest.join(' '),
    email: user?.email || '',
    phone: user?.phone || '',
    country: COUNTRIES[0],
    arrival: ARRIVAL[0],
    requests: '',
    agree: false,
  });
  const [errors, setErrors] = useState({});
  const [promoInput, setPromoInput] = useState('');
  const [promo, setPromo] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const discountPct = hotel?.deal || 0;
  const basePricing = useMemo(
    () => (room ? calculatePrice({ nightly: room.price, nights, rooms: stay.rooms, discountPct }) : null),
    [room, nights, stay.rooms, discountPct],
  );
  const pricing = useMemo(
    () => (room ? calculatePrice({ nightly: room.price, nights, rooms: stay.rooms, discountPct, credit: promo?.amount || 0 }) : null),
    [room, nights, stay.rooms, discountPct, promo],
  );

  if (!hotel || !room || nights < 1) {
    return (
      <div className="container-lux pb-24 pt-32">
        <EmptyState
          icon={Building2}
          title="We couldn’t load this booking"
          text="The hotel, room or dates in this link are missing or invalid. Please choose your room again."
          action={<Button to={hotel ? `/hotels/${hotel.id}` : '/search'}>{hotel ? 'Back to hotel' : 'Browse hotels'}</Button>}
        />
      </div>
    );
  }

  const capacityOk = guests <= room.maxGuests * stay.rooms;

  const set = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const applyPromo = () => {
    const result = evaluatePromo(promoInput, {
      hotel,
      checkIn: stay.checkIn,
      nights,
      nightly: room.price * (1 - discountPct / 100),
      rooms: stay.rooms,
      subtotal: basePricing.subtotal,
    });
    if (!result) return;
    if (result.error) {
      setPromo(null);
      setErrors((er) => ({ ...er, promo: result.error }));
    } else {
      setPromo(result);
      setErrors((er) => ({ ...er, promo: undefined }));
      notify(`${result.label} applied.`);
    }
  };

  const validate = () => {
    const e = {};
    if (form.firstName.trim().length < 2) e.firstName = 'Please enter your first name.';
    if (form.lastName.trim().length < 2) e.lastName = 'Please enter your last name.';
    if (!isEmail(form.email)) e.email = 'Please enter a valid email address.';
    if (!isPhone(form.phone)) e.phone = 'Please enter a valid phone number (7–20 digits).';
    if (form.requests.length > 500) e.requests = 'Please keep requests under 500 characters.';
    if (!form.agree) e.agree = 'Please accept the booking conditions to continue.';
    if (!capacityOk) e.capacity = `This room fits up to ${room.maxGuests * stay.rooms} guests.`;
    return e;
  };

  const submit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      setTimeout(() => document.querySelector('[aria-invalid="true"]')?.focus(), 0);
      notify('Please review the highlighted fields.', 'error');
      return;
    }
    setSubmitting(true);
    // Simulate a reservation request; in production this would call a booking API.
    setTimeout(() => {
      const booking = addBooking({
        userId: user?.id || null,
        hotelId: hotel.id,
        hotelName: hotel.name,
        hotelCity: hotel.city,
        hotelCountry: hotel.country,
        hotelImage: hotel.images[0],
        hotelAddress: hotel.address,
        roomId: room.id,
        roomName: room.name,
        refundable: room.refundable,
        checkIn: stay.checkIn,
        checkOut: stay.checkOut,
        nights,
        adults: stay.adults,
        children: stay.children,
        rooms: stay.rooms,
        nightly: room.price,
        pricing,
        promo: promo ? { code: promo.code, label: promo.label, amount: promo.amount } : null,
        discountPct,
        guest: {
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          email: form.email.trim().toLowerCase(),
          phone: form.phone.trim(),
          country: form.country,
          arrival: form.arrival,
          requests: form.requests.trim(),
        },
      });
      setSubmitting(false);
      navigate(`/booking/confirmation/${booking.id}`, { replace: true });
    }, 1200);
  };

  const inputCls = (field, icon = true) => cn('input-lux', icon && 'pl-11', errors[field] && 'input-error');

  return (
    <div className="pb-24 pt-24">
      <div className="container-lux">
        <Link to={`/hotels/${hotel.id}?${params.toString()}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-600 hover:text-ink-900">
          <ChevronLeft className="h-4 w-4" /> Back to {hotel.name}
        </Link>

        <ol className="mt-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-wider" aria-label="Booking progress">
          <li className="flex items-center gap-2 text-ink-400"><CheckCircle2 className="h-4 w-4 text-gold-600" /> Select room</li>
          <li className="h-px w-8 bg-ink-200" />
          <li className="flex items-center gap-2 text-ink-900"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-ink-900 text-[10px] text-white">2</span> Guest details</li>
          <li className="h-px w-8 bg-ink-200" />
          <li className="flex items-center gap-2 text-ink-400"><span className="flex h-5 w-5 items-center justify-center rounded-full border border-ink-300 text-[10px]">3</span> Confirmation</li>
        </ol>

        <h1 className="mt-6 text-4xl font-semibold text-ink-900 md:text-5xl">Complete your reservation</h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_400px]">
          <form onSubmit={submit} noValidate className="space-y-8">
            {!user && (
              <div className="flex flex-col gap-3 rounded-2xl border border-gold-200 bg-gold-50 p-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="flex items-center gap-3 text-sm text-ink-700">
                  <LogIn className="h-5 w-5 shrink-0 text-gold-700" />
                  Sign in to book faster and manage this reservation from your dashboard.
                </p>
                <Button to={`/auth?redirect=${encodeURIComponent(`/booking/${hotel.id}?${params.toString()}`)}`} variant="outline" size="sm">
                  Sign in
                </Button>
              </div>
            )}

            <section className="card-lux p-6 md:p-8">
              <h2 className="text-2xl font-semibold text-ink-900">Guest information</h2>
              <p className="mt-1 text-sm text-ink-500">Enter details as they appear on the lead guest’s ID.</p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <Field label="First name" error={errors.firstName} icon={User}>
                  <input value={form.firstName} onChange={set('firstName')} className={inputCls('firstName')} autoComplete="given-name" aria-invalid={Boolean(errors.firstName)} />
                </Field>
                <Field label="Last name" error={errors.lastName} icon={User}>
                  <input value={form.lastName} onChange={set('lastName')} className={inputCls('lastName')} autoComplete="family-name" aria-invalid={Boolean(errors.lastName)} />
                </Field>
                <Field label="Email address" error={errors.email} icon={Mail}>
                  <input type="email" value={form.email} onChange={set('email')} className={inputCls('email')} autoComplete="email" placeholder="you@example.com" aria-invalid={Boolean(errors.email)} />
                </Field>
                <Field label="Phone number" error={errors.phone} icon={Phone}>
                  <input type="tel" value={form.phone} onChange={set('phone')} className={inputCls('phone')} autoComplete="tel" placeholder="+1 555 010 2030" aria-invalid={Boolean(errors.phone)} />
                </Field>
                <Field label="Country of residence">
                  <select value={form.country} onChange={set('country')} className="input-lux">
                    {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </Field>
                <Field label="Estimated arrival">
                  <select value={form.arrival} onChange={set('arrival')} className="input-lux">
                    {ARRIVAL.map((a) => <option key={a}>{a}</option>)}
                  </select>
                </Field>
                <div className="sm:col-span-2">
                  <Field label="Special requests" optional error={errors.requests}>
                    <textarea
                      value={form.requests}
                      onChange={set('requests')}
                      rows={4}
                      maxLength={520}
                      placeholder="e.g. high floor, late check-in, anniversary celebration…"
                      className={cn('input-lux resize-none', errors.requests && 'input-error')}
                      aria-invalid={Boolean(errors.requests)}
                    />
                  </Field>
                  <p className="mt-1 text-right text-xs text-ink-400">{form.requests.length}/500</p>
                </div>
              </div>
            </section>

            <section className="card-lux p-6 md:p-8">
              <h2 className="text-2xl font-semibold text-ink-900">Payment</h2>
              <div className="mt-4 flex gap-3 rounded-2xl bg-ink-50 p-5 text-sm text-ink-600">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                <div>
                  <p className="font-semibold text-ink-900">Demo checkout — no payment is taken</p>
                  <p className="mt-1">
                    This portfolio project has no payment gateway or hotel connection. Your reservation is saved in this browser only so you can explore the full booking flow.
                  </p>
                </div>
              </div>
              <ul className="mt-5 space-y-2 text-sm text-ink-600">
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-gold-600" /> {room.refundable ? 'Free cancellation up to 48 hours before check-in' : 'Non-refundable rate — demo cancellations are still allowed'}</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-gold-600" /> Total shown includes 12% taxes and a 4% service fee</li>
              </ul>
            </section>

            <section className="card-lux p-6 md:p-8">
              <label className="flex cursor-pointer items-start gap-3 text-sm text-ink-700">
                <input type="checkbox" checked={form.agree} onChange={set('agree')} className="mt-0.5 h-4 w-4 accent-ink-900" aria-invalid={Boolean(errors.agree)} />
                <span>
                  I confirm the guest details are correct and I understand this is a demonstration booking with no real reservation or payment.
                </span>
              </label>
              {errors.agree && <p role="alert" className="mt-2 text-xs font-medium text-red-600">{errors.agree}</p>}
              {errors.capacity && <p role="alert" className="mt-2 text-xs font-medium text-red-600">{errors.capacity}</p>}

              <Button type="submit" variant="primary" size="lg" loading={submitting} className="mt-6 w-full">
                <Lock className="h-4 w-4" /> {submitting ? 'Confirming reservation…' : 'Confirm reservation'}
              </Button>
            </section>
          </form>

          <aside>
            <div className="sticky top-24">
              <BookingSummary hotel={hotel} room={room} stay={stay} nights={nights} pricing={pricing} promo={promo} discountPct={discountPct}>
                <div className="mt-5">
                  <p className="label-lux">Promo code</p>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                      <input
                        value={promoInput}
                        onChange={(e) => {
                          setPromoInput(e.target.value.toUpperCase());
                          setErrors((er) => ({ ...er, promo: undefined }));
                        }}
                        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), applyPromo())}
                        placeholder="e.g. EARLY20"
                        className={cn('input-lux py-2.5 pl-10 uppercase', errors.promo && 'input-error')}
                        aria-label="Promo code"
                      />
                    </div>
                    {promo ? (
                      <button type="button" onClick={() => { setPromo(null); setPromoInput(''); }} className="rounded-xl border border-ink-200 px-4 text-sm font-semibold text-ink-700 hover:border-ink-900">
                        Remove
                      </button>
                    ) : (
                      <button type="button" onClick={applyPromo} disabled={!promoInput.trim()} className="rounded-xl bg-ink-900 px-4 text-sm font-semibold text-white hover:bg-ink-800 disabled:opacity-40">
                        Apply
                      </button>
                    )}
                  </div>
                  {errors.promo && <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">{errors.promo}</p>}
                  {promo && <p className="mt-1.5 text-xs font-medium text-emerald-700">{promo.label} applied</p>}
                </div>
              </BookingSummary>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
