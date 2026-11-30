import { useState } from 'react';
import {validate} from "../utils/validate";

export type Booking = {
  name: string;
  arrival: string;
  departure: string;
  guests: number;
};
export type Errors = Partial<Record<keyof Booking, string>>;
const initialValues: Booking = { name: '', arrival: '', departure: '', guests: 1 };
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
    console.log("values inside update", values)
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
