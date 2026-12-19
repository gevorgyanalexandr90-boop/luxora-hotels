import { useMemo, useRef, useState } from 'react';
import { MapPin, Building2 } from 'lucide-react';
import { hotels } from '../../data/hotels';
import useClickOutside from '../../hooks/useClickOutside';

const OPTIONS = (() => {
  const cities = [...new Map(hotels.map((h) => [h.city, { type: 'city', label: h.city, sub: h.country }])).values()];
  const props = hotels.map((h) => ({ type: 'hotel', label: h.name, sub: `${h.city}, ${h.country}`, id: h.id }));
  return [...cities, ...props];
})();

export default function DestinationInput({ value, onChange, onSelectHotel }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const ref = useRef(null);
  useClickOutside(ref, () => setOpen(false), open);

  const matches = useMemo(() => {
    const q = value.trim().toLowerCase();
    const list = q
      ? OPTIONS.filter((o) => o.label.toLowerCase().includes(q) || o.sub.toLowerCase().includes(q))
      : OPTIONS.filter((o) => o.type === 'city');
    return list.slice(0, 7);
  }, [value]);

  const choose = (opt) => {
    setOpen(false);
    if (opt.type === 'hotel' && onSelectHotel) onSelectHotel(opt.id);
    else onChange(opt.label);
  };

  const onKeyDown = (e) => {
    if (!open || !matches.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => (a + 1) % matches.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => (a - 1 + matches.length) % matches.length);
    } else if (e.key === 'Enter' && active >= 0) {
      e.preventDefault();
      choose(matches[active]);
    }
  };

  return (
    <div className="relative" ref={ref}>
      <label className="flex items-center gap-3">
        <MapPin className="h-5 w-5 shrink-0 text-gold-600" />
        <span className="min-w-0 flex-1">
          <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink-500">Destination</span>
          <input
            type="text"
            value={value}
            onChange={(e) => {
              onChange(e.target.value);
              setOpen(true);
              setActive(-1);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={onKeyDown}
            placeholder="Where are you going?"
            autoComplete="off"
            role="combobox"
            aria-expanded={open}
            aria-autocomplete="list"
            className="w-full bg-transparent text-sm font-semibold text-ink-900 placeholder:font-normal placeholder:text-ink-400 focus:outline-none"
          />
        </span>
      </label>
      {open && matches.length > 0 && (
        <ul role="listbox" className="absolute left-0 z-30 mt-4 w-[min(22rem,calc(100vw-2.5rem))] animate-fade-up overflow-hidden rounded-2xl border border-ink-100 bg-white py-2 shadow-luxe">
          {!value.trim() && <li className="px-4 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-ink-400">Popular destinations</li>}
          {matches.map((opt, i) => (
            <li key={`${opt.type}-${opt.label}`} role="option" aria-selected={i === active}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(opt)}
                className={`flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-ink-50 ${i === active ? 'bg-ink-50' : ''}`}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold-50 text-gold-700">
                  {opt.type === 'city' ? <MapPin className="h-4 w-4" /> : <Building2 className="h-4 w-4" />}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-ink-900">{opt.label}</span>
                  <span className="block truncate text-xs text-ink-500">{opt.sub}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
