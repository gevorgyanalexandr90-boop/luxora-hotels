import { nightsBetween, today } from './helpers';

/**
 * Demo promo codes (also shown in the "Special offers" section of the home page).
 * Each rule returns a discount amount for the given stay, or an error message.
 */
const PROMOS = {
  EARLY20: {
    label: 'Early Escape — 20% off',
    apply: ({ hotel, checkIn, subtotal }) => {
      if (!['Dubai', 'Paris'].includes(hotel.city)) return { error: 'EARLY20 is valid for hotels in Dubai and Paris.' };
      if (nightsBetween(today(), checkIn) < 30) return { error: 'EARLY20 requires check-in at least 30 days from today.' };
      return { amount: subtotal * 0.2 };
    },
  },
  ISLAND4: {
    label: 'Island Time — 4th night free',
    apply: ({ hotel, nights, nightly, rooms }) => {
      if (!['Maldives', 'Bali', 'Santorini'].includes(hotel.city)) return { error: 'ISLAND4 is valid in the Maldives, Bali and Santorini.' };
      if (nights < 4) return { error: 'ISLAND4 requires a stay of 4 nights or more.' };
      return { amount: nightly * rooms * Math.floor(nights / 4) };
    },
  },
  UNWIND: {
    label: 'Spa Weekend — $150 credit',
    apply: ({ hotel, subtotal }) => {
      if (hotel.type !== 'Spa Retreat') return { error: 'UNWIND is valid at Spa Retreat properties.' };
      return { amount: Math.min(150, subtotal) };
    },
  },
};

export const evaluatePromo = (code, ctx) => {
  const key = String(code || '').trim().toUpperCase();
  if (!key) return null;
  const promo = PROMOS[key];
  if (!promo) return { code: key, error: 'This code isn’t recognised.' };
  const result = promo.apply(ctx);
  if (result.error) return { code: key, error: result.error };
  return { code: key, label: promo.label, amount: Math.round(result.amount * 100) / 100 };
};
