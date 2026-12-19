import { Link } from 'react-router-dom';
import { cn } from '../../utils/helpers';

export default function Logo({ light = false, className }) {
  return (
    <Link to="/" className={cn('group flex items-center gap-2.5', className)} aria-label="LUXORA Hotels home">
      <span className={cn('flex h-9 w-9 items-center justify-center rounded-xl transition-colors', light ? 'bg-white/10 ring-1 ring-white/30' : 'bg-ink-900')}>
        <svg viewBox="0 0 64 64" className="h-5 w-5" aria-hidden="true">
          <path d="M20 14h6v28h18v6H20z" fill="#cfa95f" />
          <circle cx="44" cy="20" r="4.5" fill="#cfa95f" />
        </svg>
      </span>
      <span className="leading-none">
        <span className={cn('block font-display text-2xl font-semibold tracking-[0.18em]', light ? 'text-white' : 'text-ink-900')}>LUXORA</span>
        <span className={cn('block text-[9px] font-semibold uppercase tracking-[0.45em]', light ? 'text-gold-300' : 'text-gold-600')}>Hotels</span>
      </span>
    </Link>
  );
}
