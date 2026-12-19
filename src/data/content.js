import { IMG } from './images';

export const destinations = [
  { city: 'Paris', country: 'France', image: IMG.paris, blurb: 'Timeless elegance' },
  { city: 'Santorini', country: 'Greece', image: IMG.santorini, blurb: 'Caldera sunsets' },
  { city: 'Dubai', country: 'UAE', image: IMG.dubai, blurb: 'Desert glamour' },
  { city: 'Bali', country: 'Indonesia', image: IMG.bali, blurb: 'Jungle serenity' },
  { city: 'Maldives', country: 'Maldives', image: IMG.maldives, blurb: 'Overwater bliss' },
  { city: 'Tokyo', country: 'Japan', image: IMG.tokyo, blurb: 'Neon & tradition' },
  { city: 'New York', country: 'USA', image: IMG.newYork, blurb: 'The city that never sleeps' },
  { city: 'Kyoto', country: 'Japan', image: IMG.kyoto, blurb: 'Temples & tea' },
];

export const offers = [
  {
    id: 'early-escape',
    title: 'Early Escape',
    discount: 'Up to 20% off',
    description: 'Plan 30 days ahead and enjoy preferred rates at participating hotels in Dubai and Paris.',
    image: IMG.resortPool,
    code: 'EARLY20',
    link: '/search?deals=1',
  },
  {
    id: 'island-time',
    title: 'Island Time',
    discount: '4th night free',
    description: 'Stay longer in the Maldives, Bali or Santorini and let the extra night be on us.',
    image: IMG.resortLagoon,
    code: 'ISLAND4',
    link: '/search?type=Resort',
  },
  {
    id: 'spa-weekend',
    title: 'Spa Weekend',
    discount: '$150 spa credit',
    description: 'Restore body and mind with a spa credit at our wellness retreats in Kyoto and Marrakech.',
    image: IMG.poolLoungers,
    code: 'UNWIND',
    link: '/search?type=Spa%20Retreat',
  },
];

// Sample testimonials used for demonstration purposes in this portfolio project.
export const testimonials = [
  {
    name: 'Isabella Chen',
    role: 'Travel photographer',
    rating: 5,
    text: 'LUXORA made planning our honeymoon effortless. The filters helped us find a caldera suite in Santorini in minutes, and every detail matched the listing.',
  },
  {
    name: 'James Whitmore',
    role: 'Frequent business traveller',
    rating: 5,
    text: 'Clean interface, honest pricing and no surprises at checkout. Managing and cancelling reservations from the dashboard is genuinely simple.',
  },
  {
    name: 'Amara Okafor',
    role: 'Family holiday planner',
    rating: 5,
    text: 'Comparing family suites across three destinations was so easy. I love that taxes and fees are shown upfront before I commit.',
  },
];

export const perks = [
  { title: 'Handpicked hotels', text: 'Every property is reviewed for design, service and location.' },
  { title: 'Transparent pricing', text: 'Taxes and fees are shown upfront — no surprises at checkout.' },
  { title: 'Flexible stays', text: 'Manage or cancel reservations anytime from your dashboard.' },
  { title: 'Concierge care', text: 'Our travel specialists are ready to help, day or night.' },
];
