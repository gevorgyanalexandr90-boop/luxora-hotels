import { Link } from 'react-router-dom';
import { MapPin, ArrowUpRight } from 'lucide-react';
import SmartImage from '../ui/SmartImage';
import AmenityIcon from '../ui/AmenityIcon';
import { Stars, RatingBadge } from '../ui/Rating';
import { AMENITIES } from '../../data/hotels';
import { cn, formatPrice } from '../../utils/helpers';

const amenityLabel = (id) => AMENITIES.find((a) => a.id === id)?.label || id;

export default function HotelCard({ hotel, layout = 'grid', query = '', nights }) {
  const href = `/hotels/${hotel.id}${query ? `?${query}` : ''}`;
  const dealPrice = hotel.deal ? Math.round(hotel.price * (1 - hotel.deal / 100)) : hotel.price;
  const list = layout === 'list';

  return (
    <article className={cn('group card-lux overflow-hidden transition duration-500 hover:-translate-y-1 hover:shadow-luxe', list && 'md:flex')}>
      <Link to={href} className={cn('relative block', list ? 'md:w-80 md:shrink-0' : '')} aria-label={`View ${hotel.name}`}>
        <SmartImage
          photo={hotel.images[0]}
          width={800}
          alt={hotel.name}
          className={cn(list ? 'h-60 md:h-full md:min-h-[260px]' : 'h-64')}
          imgClassName="transition duration-700 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink-900 backdrop-blur">
            {hotel.type}
          </span>
          {hotel.deal && (
            <span className="rounded-full bg-gold-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink-950">-{hotel.deal}%</span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Stars count={hotel.stars} />
            <h3 className="mt-2 truncate text-2xl font-semibold text-ink-900">
              <Link to={href} className="hover:text-gold-700">{hotel.name}</Link>
            </h3>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-500">
              <MapPin className="h-3.5 w-3.5 text-gold-600" /> {hotel.city}, {hotel.country}
            </p>
          </div>
        </div>

        {list && <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink-500">{hotel.tagline}</p>}

        <div className="mt-4 flex flex-wrap gap-2">
          {hotel.amenities.slice(0, list ? 5 : 3).map((a) => (
            <span key={a} className="inline-flex items-center gap-1.5 rounded-full bg-ink-50 px-2.5 py-1 text-xs text-ink-600" title={amenityLabel(a)}>
              <AmenityIcon id={a} className="h-3.5 w-3.5 text-gold-600" /> {amenityLabel(a)}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-end justify-between gap-4 border-t border-ink-100 pt-5 mt-5">
          <RatingBadge rating={hotel.rating} reviews={hotel.reviewsCount} />
          <div className="text-right">
            {hotel.deal && <p className="text-xs text-ink-400 line-through">{formatPrice(hotel.price)}</p>}
            <p className="text-2xl font-bold text-ink-900">
              {formatPrice(dealPrice)}
              <span className="text-xs font-medium text-ink-500"> / night</span>
            </p>
            {nights > 0 && <p className="text-xs text-ink-500">{formatPrice(dealPrice * nights)} for {nights} {nights === 1 ? 'night' : 'nights'}</p>}
          </div>
        </div>

        {list && (
          <Link
            to={href}
            className="mt-4 inline-flex items-center justify-center gap-2 self-end rounded-full bg-ink-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gold-600"
          >
            View rooms <ArrowUpRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </article>
  );
}
