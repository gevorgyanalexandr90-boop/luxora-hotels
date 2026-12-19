import { BedDouble, Maximize2, Users, Check, BadgeCheck } from 'lucide-react';
import SmartImage from '../ui/SmartImage';
import { cn, formatPrice } from '../../utils/helpers';

export default function RoomCard({ room, selected, onSelect, nights, rooms, guests, discount = 0 }) {
  const nightly = Math.round(room.price * (1 - discount / 100));
  const capacity = room.maxGuests * rooms;
  const fits = guests <= capacity;

  return (
    <div
      className={cn(
        'overflow-hidden rounded-2xl border bg-white transition md:flex',
        selected ? 'border-gold-500 shadow-luxe ring-2 ring-gold-500/30' : 'border-ink-100 shadow-card hover:border-ink-300',
      )}
    >
      <SmartImage photo={room.image} width={600} alt={room.name} className="h-52 md:h-auto md:w-64 md:shrink-0" />
      <div className="flex flex-1 flex-col gap-4 p-5 md:flex-row md:p-6">
        <div className="flex-1">
          <h4 className="text-2xl font-semibold text-ink-900">{room.name}</h4>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-500">
            <span className="flex items-center gap-1.5"><Maximize2 className="h-4 w-4" /> {room.size} m²</span>
            <span className="flex items-center gap-1.5"><BedDouble className="h-4 w-4" /> {room.beds}</span>
            <span className="flex items-center gap-1.5"><Users className="h-4 w-4" /> Up to {room.maxGuests} guests</span>
          </div>
          <ul className="mt-4 grid gap-1.5 text-sm text-ink-600 sm:grid-cols-2">
            {room.features.map((f) => (
              <li key={f} className="flex items-center gap-2"><Check className="h-4 w-4 text-gold-600" /> {f}</li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
            {room.refundable ? (
              <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700"><BadgeCheck className="h-3.5 w-3.5" /> Free cancellation</span>
            ) : (
              <span className="rounded-full bg-ink-50 px-2.5 py-1 text-ink-600">Non-refundable · best rate</span>
            )}
            {room.left <= 2 && <span className="rounded-full bg-red-50 px-2.5 py-1 text-red-700">Only {room.left} left</span>}
          </div>
        </div>
        <div className="flex flex-row items-end justify-between gap-3 border-t border-ink-100 pt-4 md:w-44 md:flex-col md:items-end md:border-l md:border-t-0 md:pl-6 md:pt-0">
          <div className="md:text-right">
            {discount > 0 && <p className="text-xs text-ink-400 line-through">{formatPrice(room.price)}</p>}
            <p className="text-2xl font-bold text-ink-900">{formatPrice(nightly)}</p>
            <p className="text-xs text-ink-500">per room / night</p>
            {nights > 0 && (
              <p className="mt-1 text-xs font-semibold text-ink-700">
                {formatPrice(nightly * nights * rooms)} total · {nights}n × {rooms}r
              </p>
            )}
          </div>
          <div className="flex flex-col items-end gap-1">
            <button
              type="button"
              onClick={() => onSelect(room.id)}
              disabled={!fits}
              aria-pressed={selected}
              className={cn(
                'rounded-full px-5 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40',
                selected ? 'bg-gold-500 text-ink-950' : 'bg-ink-900 text-white hover:bg-gold-600',
              )}
            >
              {selected ? 'Selected' : 'Select room'}
            </button>
            {!fits && <p className="max-w-[11rem] text-right text-[11px] text-red-600">Fits {capacity} guests — add rooms</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
