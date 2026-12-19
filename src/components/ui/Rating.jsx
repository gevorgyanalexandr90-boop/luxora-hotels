import { Star } from 'lucide-react';
import { cn, ratingLabel } from '../../utils/helpers';

export function Stars({ count = 5, size = 'h-3.5 w-3.5', className }) {
  return (
    <div className={cn('flex items-center gap-0.5', className)} aria-label={`${count} star hotel`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className={cn(size, 'fill-gold-500 text-gold-500')} />
      ))}
    </div>
  );
}

export function RatingBadge({ rating, reviews, compact = false, className }) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <span className="rounded-lg bg-ink-900 px-2 py-1 text-xs font-bold text-white">{rating.toFixed(1)}</span>
      <div className="leading-tight">
        <p className="text-sm font-semibold text-ink-900">{ratingLabel(rating)}</p>
        {!compact && reviews != null && (
          <p className="text-xs text-ink-500">{reviews.toLocaleString()} reviews</p>
        )}
      </div>
    </div>
  );
}
