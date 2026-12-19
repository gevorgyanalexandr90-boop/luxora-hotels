import { MapPin, Navigation } from 'lucide-react';

export default function LocationMap({ hotel }) {
  const [lat, lng] = hotel.coords;
  const d = 0.012;
  const bbox = `${lng - d * 1.6},${lat - d},${lng + d * 1.6},${lat + d}`;
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${lat},${lng}`;
  const directions = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=15/${lat}/${lng}`;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="overflow-hidden rounded-3xl border border-ink-100 shadow-card">
        <iframe title={`Map showing ${hotel.name}`} src={src} className="h-[340px] w-full lg:h-[400px]" loading="lazy" />
      </div>
      <div className="card-lux p-6">
        <p className="flex items-start gap-2 text-sm font-semibold text-ink-900">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" /> {hotel.address}
        </p>
        <h4 className="mb-3 mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-ink-500">What’s nearby</h4>
        <ul className="divide-y divide-ink-100 text-sm">
          {hotel.nearby.map(([place, dist]) => (
            <li key={place} className="flex justify-between gap-4 py-2.5">
              <span className="text-ink-700">{place}</span>
              <span className="shrink-0 font-medium text-ink-900">{dist}</span>
            </li>
          ))}
        </ul>
        <a href={directions} target="_blank" rel="noreferrer noopener" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-700 hover:text-ink-900">
          <Navigation className="h-4 w-4" /> Open larger map
        </a>
      </div>
    </div>
  );
}
