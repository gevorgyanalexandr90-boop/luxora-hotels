import { useParams } from 'react-router-dom';
import { CheckCircle2, CalendarPlus, Printer, CalendarDays, Users, BedDouble, Mail, MapPin, FileX2 } from 'lucide-react';
import Button from '../components/ui/Button';
import SmartImage from '../components/ui/SmartImage';
import EmptyState from '../components/ui/EmptyState';
import { useBookings } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { downloadICS } from '../utils/calendar';
import { formatDate, formatMoney } from '../utils/helpers';

export default function Confirmation() {
  const { bookingId } = useParams();
  const { getBooking } = useBookings();
  const { user } = useAuth();
  const booking = getBooking(bookingId);
  useDocumentTitle('Reservation confirmed');

  if (!booking) {
    return (
      <div className="container-lux pb-24 pt-32">
        <EmptyState icon={FileX2} title="Reservation not found" text="This reservation doesn’t exist in this browser. Demo bookings are stored locally on the device where they were made." action={<Button to="/search">Browse hotels</Button>} />
      </div>
    );
  }

  const cancelled = booking.status === 'cancelled';

  return (
    <div className="pb-24 pt-28">
      <div className="container-lux max-w-4xl">
        <div className="animate-fade-up text-center">
          <span className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full ${cancelled ? 'bg-ink-100 text-ink-500' : 'bg-gold-50 text-gold-600'}`}>
            <CheckCircle2 className="h-10 w-10" />
          </span>
          <p className="eyebrow mt-6">{cancelled ? 'Reservation cancelled' : 'Reservation confirmed'}</p>
          <h1 className="mt-3 text-4xl font-semibold text-ink-900 md:text-5xl">
            {cancelled ? 'This stay has been cancelled' : `Thank you, ${booking.guest.firstName}!`}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-ink-500">
            {cancelled
              ? 'You can find this reservation in your booking history.'
              : `Your stay at ${booking.hotelName} is reserved. Keep your confirmation number handy — this demo saves the booking in your browser; no email is sent and no payment is taken.`}
          </p>
          <p className="mt-6 inline-flex items-center gap-3 rounded-full border border-dashed border-gold-400 bg-white px-5 py-2.5 text-sm">
            <span className="text-ink-500">Confirmation no.</span>
            <span className="font-bold tracking-widest text-ink-900">{booking.id}</span>
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-luxe md:grid md:grid-cols-[300px_1fr]">
          <SmartImage photo={booking.hotelImage} width={700} alt={booking.hotelName} className="h-56 md:h-full" />
          <div className="p-6 md:p-8">
            <h2 className="text-3xl font-semibold text-ink-900">{booking.hotelName}</h2>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-500"><MapPin className="h-4 w-4 text-gold-600" /> {booking.hotelAddress}</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="flex gap-3">
                <CalendarDays className="h-5 w-5 text-gold-600" />
                <div className="text-sm">
                  <p className="font-semibold text-ink-900">{formatDate(booking.checkIn, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })} → {formatDate(booking.checkOut, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</p>
                  <p className="text-ink-500">{booking.nights} {booking.nights === 1 ? 'night' : 'nights'} · check-in from 3:00 PM</p>
                </div>
              </div>
              <div className="flex gap-3">
                <BedDouble className="h-5 w-5 text-gold-600" />
                <div className="text-sm">
                  <p className="font-semibold text-ink-900">{booking.roomName}</p>
                  <p className="text-ink-500">{booking.rooms} {booking.rooms === 1 ? 'room' : 'rooms'} · {booking.refundable ? 'Free cancellation' : 'Non-refundable rate'}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Users className="h-5 w-5 text-gold-600" />
                <div className="text-sm">
                  <p className="font-semibold text-ink-900">{booking.guest.firstName} {booking.guest.lastName}</p>
                  <p className="text-ink-500">{booking.adults} adults{booking.children ? `, ${booking.children} children` : ''}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Mail className="h-5 w-5 text-gold-600" />
                <div className="min-w-0 text-sm">
                  <p className="truncate font-semibold text-ink-900">{booking.guest.email}</p>
                  <p className="text-ink-500">{booking.guest.phone}</p>
                </div>
              </div>
            </div>
            {booking.guest.requests && (
              <p className="mt-5 rounded-2xl bg-ink-50 p-4 text-sm text-ink-600"><span className="font-semibold text-ink-900">Special requests: </span>{booking.guest.requests}</p>
            )}
            <dl className="mt-6 space-y-2 border-t border-ink-100 pt-5 text-sm">
              <div className="flex justify-between text-ink-600"><dt>Room charges</dt><dd>{formatMoney(booking.pricing.base)}</dd></div>
              {booking.pricing.discount > 0 && <div className="flex justify-between text-emerald-700"><dt>Special offer</dt><dd>−{formatMoney(booking.pricing.discount)}</dd></div>}
              {booking.promo && <div className="flex justify-between text-emerald-700"><dt>Promo {booking.promo.code}</dt><dd>−{formatMoney(booking.promo.amount)}</dd></div>}
              <div className="flex justify-between text-ink-600"><dt>Taxes & fees</dt><dd>{formatMoney(booking.pricing.taxes + booking.pricing.serviceFee)}</dd></div>
              <div className="flex justify-between pt-2 text-lg font-bold text-ink-900"><dt>Total</dt><dd>{formatMoney(booking.pricing.total)}</dd></div>
            </dl>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-center gap-3 print:hidden sm:flex-row">
          {!cancelled && (
            <Button variant="outline" onClick={() => downloadICS(booking)}>
              <CalendarPlus className="h-4 w-4" /> Add to calendar
            </Button>
          )}
          <Button variant="outline" onClick={() => window.print()}>
            <Printer className="h-4 w-4" /> Print confirmation
          </Button>
          {user ? <Button to="/dashboard">Go to my reservations</Button> : <Button to={`/auth?mode=register&email=${encodeURIComponent(booking.guest.email)}`}>Create account to manage</Button>}
        </div>
      </div>
    </div>
  );
}
