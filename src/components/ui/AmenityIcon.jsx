import { Wifi, Waves, Sparkles, Dumbbell, UtensilsCrossed, Wine, Car, Umbrella, Plane, PawPrint, Coffee, ConciergeBell, Check } from 'lucide-react';

const MAP = {
  wifi: Wifi,
  pool: Waves,
  spa: Sparkles,
  gym: Dumbbell,
  restaurant: UtensilsCrossed,
  bar: Wine,
  parking: Car,
  beach: Umbrella,
  airport: Plane,
  pets: PawPrint,
  breakfast: Coffee,
  concierge: ConciergeBell,
};

export default function AmenityIcon({ id, className = 'h-4 w-4' }) {
  const Icon = MAP[id] || Check;
  return <Icon className={className} />;
}
