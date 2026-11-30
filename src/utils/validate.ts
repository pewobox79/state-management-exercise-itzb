import {Booking, Errors} from "../hooks/useBookingForm";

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