import { createContext, useContext, type ReactNode } from 'react';
import { useBookingForm } from '../hooks/useBookingForm';

type BookingContextValue = ReturnType<typeof useBookingForm>;
const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  // Exactly one hook instance per provider: shared source of truth.
  const form = useBookingForm();
  return <BookingContext.Provider value={form}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) throw new Error('useBooking benötigt einen BookingProvider.');
  return context;
}
