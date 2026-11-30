import { useState } from 'react';

export type Booking = {
  name: string;
  arrival: string;
  departure: string;
  guests: number;
};
export type Errors = Partial<Record<keyof Booking, string>>;
const initialValues: Booking = { name: '', arrival: '', departure: '', guests: 1 };

// Pure function: validates individual fields and relationships between fields.
export function validate(values: Booking): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = 'Bitte Namen eingeben.';
  if (!values.arrival) errors.arrival = 'Bitte Anreise auswählen.';
  if (!values.departure) errors.departure = 'Bitte Abreise auswählen.';
  // Native date inputs provide YYYY-MM-DD. ISO dates can be compared directly.
  if (values.arrival && values.departure && values.departure <= values.arrival) {
    errors.departure = 'Die Abreise muss nach der Anreise liegen.';
  }
  if (!Number.isInteger(values.guests) || values.guests < 1 || values.guests > 6) {
    errors.guests = 'Bitte 1 bis 6 Gäste angeben.';
  }
  return errors;
}

export function useBookingForm() {
  const [values, setValues] = useState<Booking>(initialValues);
  const [attempted, setAttempted] = useState(false);
  const [saved, setSaved] = useState<Booking | null>(null);

  // Derived state: recalculated from the current snapshot, not stored separately.
  const errors = validate(values);
  const isValid = Object.keys(errors).length === 0;
  const nights = values.arrival && values.departure && values.departure > values.arrival
    ? (Date.parse(values.departure) - Date.parse(values.arrival)) / 86_400_000 : 0;

  function update<K extends keyof Booking>(key: K, value: Booking[K]) {
    setValues(prev => ({ ...prev, [key]: value }));
    setSaved(null);
  }

  function submit() {
    setAttempted(true);
    if (!isValid) return false;
    setSaved({ ...values }); // local demonstration, no API
    return true;
  }

  function reset() {
    setValues(initialValues);
    setAttempted(false);
    setSaved(null);
  }

  return { values, errors, isValid, attempted, nights, saved, update, submit, reset };
}
