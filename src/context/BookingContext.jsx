import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { storage, uid, today } from '../utils/helpers';

const BOOKINGS_KEY = 'luxora.bookings';

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState(() => storage.get(BOOKINGS_KEY, []));

  const persist = (updater) => {
    setBookings((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      storage.set(BOOKINGS_KEY, next);
      return next;
    });
  };

  const addBooking = useCallback((data) => {
    const booking = {
      ...data,
      id: uid('LX'),
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };
    persist((prev) => [booking, ...prev]);
    return booking;
  }, []);

  const cancelBooking = useCallback((id) => {
    persist((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'cancelled', cancelledAt: new Date().toISOString() } : b)),
    );
  }, []);

  /** Adds two sample reservations (one upcoming, one past) for the demo account, once. */
  const seedDemoBookings = useCallback((user, samples) => {
    persist((prev) => (prev.some((b) => b.userId === user.id && b.demo) ? prev : [...samples, ...prev]));
  }, []);

  const getBooking = useCallback((id) => bookings.find((b) => b.id === id), [bookings]);

  /** Bookings that belong to a signed-in user (by account id or the email used at checkout). */
  const getUserBookings = useCallback(
    (user) =>
      user
        ? bookings.filter((b) => b.userId === user.id || b.guest?.email?.toLowerCase() === user.email)
        : [],
    [bookings],
  );

  const value = useMemo(
    () => ({ bookings, addBooking, cancelBooking, getBooking, getUserBookings, seedDemoBookings }),
    [bookings, addBooking, cancelBooking, getBooking, getUserBookings, seedDemoBookings],
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

/** A reservation is "upcoming" while it is confirmed and its check-out date has not passed. */
export const isUpcoming = (b) => b.status === 'confirmed' && b.checkOut >= today();

export const useBookings = () => {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBookings must be used within BookingProvider');
  return ctx;
};
