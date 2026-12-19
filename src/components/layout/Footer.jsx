import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import Logo from './Logo';
import { getCities } from '../../data/hotels';

const SocialIcon = ({ label, href, path }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer noopener"
    aria-label={label}
    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-ink-300 transition hover:border-gold-400 hover:text-gold-400"
  >
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d={path} />
    </svg>
  </a>
);

const SOCIALS = [
  { label: 'Instagram', href: 'https://instagram.com', path: 'M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 7a5 5 0 100 10 5 5 0 000-10zm0 8.2a3.2 3.2 0 110-6.4 3.2 3.2 0 010 6.4zM17.3 5.5a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4z' },
  { label: 'Facebook', href: 'https://facebook.com', path: 'M13.5 22v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V22h3.4z' },
  { label: 'X', href: 'https://x.com', path: 'M17.8 3h3.1l-6.8 7.7 8 10.3h-6.3l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z' },
  { label: 'LinkedIn', href: 'https://linkedin.com', path: 'M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9.5h4V21H3V9.5zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5z' },
];

export default function Footer() {
  const cities = getCities().slice(0, 6);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink-950 text-ink-300">
      <div className="container-lux grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-400">
            A curated collection of the world’s most remarkable hotels, resorts and villas — chosen for design, service and sense of place.
          </p>
          <div className="mt-6 flex gap-3">
            {SOCIALS.map((s) => (
              <SocialIcon key={s.label} {...s} />
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-white">Explore</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/search" className="hover:text-gold-400">All hotels</Link></li>
            <li><Link to="/search?deals=1" className="hover:text-gold-400">Special offers</Link></li>
            <li><Link to="/search?type=Resort" className="hover:text-gold-400">Resorts</Link></li>
            <li><Link to="/search?type=Villa" className="hover:text-gold-400">Private villas</Link></li>
            <li><Link to="/search?type=Spa%20Retreat" className="hover:text-gold-400">Spa retreats</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-white">Destinations</h4>
          <ul className="space-y-3 text-sm">
            {cities.map((city) => (
              <li key={city}>
                <Link to={`/search?destination=${encodeURIComponent(city)}`} className="hover:text-gold-400">{city}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-white">Account & Contact</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/dashboard" className="hover:text-gold-400">My reservations</Link></li>
            <li><Link to="/auth" className="hover:text-gold-400">Sign in / Register</Link></li>
            <li className="flex items-center gap-3 pt-2"><Mail className="h-4 w-4 text-gold-500" /> <a href="mailto:concierge@luxora-hotels.example" className="hover:text-gold-400">concierge@luxora-hotels.example</a></li>
            <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-gold-500" /> +1 (555) 010-2030</li>
            <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-gold-500" /> Worldwide · 24/7 concierge</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-lux flex flex-col gap-3 py-6 text-xs text-ink-500 md:flex-row md:items-center md:justify-between">
          <p>© {year} LUXORA Hotels. Portfolio demo — no real reservations or payments are processed.</p>
          <p>Photography via Unsplash · Built with React, Vite & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
