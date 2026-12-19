import { CalendarDays, Users, BedDouble, MapPin, Star } from 'lucide-react';
import SmartImage from '../ui/SmartImage';
import { formatDate, formatMoney } from '../../utils/helpers';

export default function BookingSummary({ hotel, room, stay, nights, pricing, promo, discountPct, children }) {
  const guests = stay.adults + stay.children;
  return (
    <div className="card-lux overflow-hidden">
      <SmartImage photo={hotel.images[0]} width={700} alt={hotel.name} className="h-44" />
      <div className="p-6">
        <div className="flex items-center gap-1">
          {Array.from({ length: hotel.stars }).map((_, i) => (
            <Star key={i} className="h-3 w-3 fill-gold-500 text-gold-500" />
          ))}
        </div>
        <h3 className="mt-2 text-2xl font-semibold text-ink-900">{hotel.name}</h3>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-500"><MapPin className="h-3.5 w-3.5" /> {hotel.city}, {hotel.country}</p>

        <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-ink-50 p-4 text-sm">
          <div>
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-500"><CalendarDays className="h-3.5 w-3.5" /> Check-in</p>
            <p className="mt-1 font-semibold text-ink-900">{formatDate(stay.checkIn, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</p>
            <p className="text-xs text-ink-500">From 3:00 PM</p>
          </div>
          <div>
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-500"><CalendarDays className="h-3.5 w-3.5" /> Check-out</p>
            <p className="mt-1 font-semibold text-ink-900">{formatDate(stay.checkOut, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</p>
            <p className="text-xs text-ink-500">Until 12:00 PM</p>
          </div>
        </div>

        <ul className="mt-4 space-y-2 text-sm text-ink-700">
          <li className="flex items-center gap-2"><BedDouble className="h-4 w-4 text-gold-600" /> {room.name} × {stay.rooms}</li>
          <li className="flex items-center gap-2">
            <Users className="h-4 w-4 text-gold-600" /> {stay.adults} {stay.adults === 1 ? 'adult' : 'adults'}
            {stay.children > 0 && `, ${stay.children} ${stay.children === 1 ? 'child' : 'children'}`} · {guests} total
          </li>
        </ul>

        {children}

        <dl className="mt-6 space-y-2.5 border-t border-ink-100 pt-5 text-sm">
          <div className="flex justify-between text-ink-600">
            <dt>{formatMoney(room.price)} × {nights} {nights === 1 ? 'night' : 'nights'} × {stay.rooms}</dt>
            <dd>{formatMoney(pricing.base)}</dd>
          </div>
          {pricing.discount > 0 && (
            <div className="flex justify-between text-emerald-700">
              <dt>Special offer (−{discountPct}%)</dt>
              <dd>−{formatMoney(pricing.discount)}</dd>
            </div>
          )}
          {promo?.amount > 0 && (
            <div className="flex justify-between text-emerald-700">
              <dt>Promo {promo.code}</dt>
              <dd>−{formatMoney(promo.amount)}</dd>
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
          <div className="flex items-end justify-between border-t border-ink-100 pt-4">
            <dt className="text-base font-bold text-ink-900">Total</dt>
            <dd className="text-right">
              <span className="block text-2xl font-bold text-ink-900">{formatMoney(pricing.total)}</span>
              <span className="text-xs text-ink-500">USD · includes taxes & fees</span>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
