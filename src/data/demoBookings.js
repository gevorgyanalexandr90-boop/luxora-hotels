import { getHotelById } from './hotels';
import { addDays, calculatePrice, today } from '../utils/helpers';

const make = (user, hotelId, roomIndex, startOffset, nights, id, status = 'confirmed') => {
  const hotel = getHotelById(hotelId);
  const room = hotel.rooms[roomIndex];
  const checkIn = addDays(today(), startOffset);
  const [firstName, ...rest] = user.name.split(' ');
  return {
    id,
    demo: true,
    userId: user.id,
    status,
    createdAt: new Date(Date.now() - 86400000 * 20).toISOString(),
    hotelId,
    hotelName: hotel.name,
    hotelCity: hotel.city,
    hotelCountry: hotel.country,
    hotelImage: hotel.images[0],
    hotelAddress: hotel.address,
    roomId: room.id,
    roomName: room.name,
    refundable: room.refundable,
    checkIn,
    checkOut: addDays(checkIn, nights),
    nights,
    adults: 2,
    children: 0,
    rooms: 1,
    nightly: room.price,
    discountPct: hotel.deal || 0,
    promo: null,
    pricing: calculatePrice({ nightly: room.price, nights, rooms: 1, discountPct: hotel.deal || 0 }),
    guest: { firstName, lastName: rest.join(' '), email: user.email, phone: user.phone, country: 'United Kingdom', arrival: '15:00 – 18:00', requests: '' },
  };
};

export const buildDemoBookings = (user) => [
  make(user, 'azure-cliff-santorini', 1, 24, 4, 'LX-DEMO01'),
  make(user, 'hanami-house-kyoto', 0, -70, 3, 'LX-DEMO02'),
];
