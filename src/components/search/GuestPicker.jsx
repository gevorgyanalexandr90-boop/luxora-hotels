import { useRef, useState } from 'react';
import { Users, ChevronDown } from 'lucide-react';
import Counter from '../ui/Counter';
import useClickOutside from '../../hooks/useClickOutside';
import { cn } from '../../utils/helpers';

export default function GuestPicker({ adults, children, rooms, onChange, className, dark = false }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useClickOutside(ref, () => setOpen(false), open);

  const guests = adults + children;
  const update = (field, value) => {
    const next = { adults, children, rooms, [field]: value };
    // Never allow more rooms than adults — each room needs at least one adult.
    if (next.rooms > next.adults) next.rooms = next.adults;
    onChange(next);
  };

  return (
    <div className={cn('relative', className)} ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={cn('flex w-full items-center gap-3 text-left', dark ? 'text-white' : 'text-ink-900')}
      >
        <Users className="h-5 w-5 shrink-0 text-gold-600" />
        <span className="min-w-0 flex-1">
          <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink-500">Guests & rooms</span>
          <span className="block truncate text-sm font-semibold">
            {guests} {guests === 1 ? 'guest' : 'guests'} · {rooms} {rooms === 1 ? 'room' : 'rooms'}
          </span>
        </span>
        <ChevronDown className={cn('h-4 w-4 text-ink-400 transition', open && 'rotate-180')} />
      </button>
      {open && (
        <div role="dialog" aria-label="Choose guests and rooms" className="absolute right-0 z-30 mt-4 w-[min(20rem,calc(100vw-2.5rem))] animate-fade-up rounded-2xl border border-ink-100 bg-white p-5 shadow-luxe">
          <div className="divide-y divide-ink-100">
            <Counter label="Adults" hint="Ages 13+" value={adults} min={1} max={12} onChange={(v) => update('adults', v)} />
            <Counter label="Children" hint="Ages 0–12" value={children} min={0} max={8} onChange={(v) => update('children', v)} />
            <Counter label="Rooms" hint="Max one room per adult" value={rooms} min={1} max={Math.min(6, adults)} onChange={(v) => update('rooms', v)} />
          </div>
          <button type="button" onClick={() => setOpen(false)} className="mt-4 w-full rounded-full bg-ink-900 py-2.5 text-sm font-semibold text-white hover:bg-ink-800">
            Done
          </button>
        </div>
      )}
    </div>
  );
}
