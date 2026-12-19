// Royalty-free photography served by Unsplash (https://unsplash.com/license).
// Images are requested at the size each component needs to keep pages fast.
export const unsplash = (id, width = 1200, quality = 80) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=${quality}`;

export const IMG = {
  // Hotels & resorts
  resortPool: '1566073771259-6a8506099945',
  nightFacade: '1542314831-068cd1dbfeeb',
  palmPool: '1520250497591-112f2f40a3f4',
  modernTower: '1551882547-ff40c63fe5fa',
  infinityPool: '1571896349842-33c89424de2d',
  resortLagoon: '1540541338287-41700207dee6',
  classicFacade: '1549294413-26f195200c16',
  tropicalResort: '1596394516093-501ba68a0ba6',
  lobby: '1564501049412-61c2a3083791',
  poolLoungers: '1522798514-97ceb8c4f1c8',
  hotelExterior: '1584132967334-10e028bd69f7',
  // Rooms
  roomKing: '1582719478250-c89cae4dc85b',
  roomSuite: '1618773928121-c32242e63f39',
  roomDeluxe: '1611892440504-42a792e24d32',
  roomTwin: '1590490360182-c33d57733427',
  roomClassic: '1578683010236-d716f9a3f461',
  roomView: '1445019980597-93fa8acb246c',
  roomBright: '1505693416388-ac5ce068fe85',
  roomModern: '1631049307264-da0ec9d70304',
  roomLounge: '1455587734955-081b22074882',
  // Destinations
  paris: '1502602898657-3e91760cbb34',
  santorini: '1570077188670-e3a8d69ac5ff',
  dubai: '1512453979798-5ea266f8880c',
  bali: '1537996194471-e657df975ab4',
  maldives: '1514282401047-d79a71a590e8',
  tokyo: '1540959733332-eab4deabeeaf',
  newYork: '1496442226666-8d4d0e62e6e9',
  kyoto: '1493976040374-85c8e12f0c0e',
};
