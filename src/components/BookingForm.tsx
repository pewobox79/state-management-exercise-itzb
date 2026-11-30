import {useBooking} from '../context/BookingContext';
import type {Booking} from '../hooks/useBookingForm';

export function BookingForm() {
    const {values, errors, attempted, update, submit, reset} = useBooking();

    function errorFor(key: keyof Booking) {
        return attempted || (key === 'departure' && values.arrival && values.departure)
            ? errors[key] : undefined;
    }

    return (
        <form noValidate onSubmit={ event => {
            event.preventDefault();
            submit();
        } }>
            <h2>Buchungsdaten</h2>
            <label htmlFor="name">Name</label>
            <input id="name" value={ values.name } onChange={ e => update('name', e.target.value) }
                   aria-invalid={ !!errorFor('name') } aria-describedby="name-error"/>
            <p className="error" id="name-error">{ errorFor('name') }</p>
            <label htmlFor="arrival">Anreise</label>
            <input id="arrival" type="date" value={ values.arrival } onChange={ e => update('arrival', e.target.value) }
                   aria-invalid={ !!errorFor('arrival') } aria-describedby="arrival-error"/>
            <p className="error" id="arrival-error">{ errorFor('arrival') }</p>
            <label htmlFor="departure">Abreise</label>
            <input id="departure" type="date" value={ values.departure }
                   onChange={ e => update('departure', e.target.value) } aria-invalid={ !!errorFor('departure') }
                   aria-describedby="departure-error"/>
            <p className="error" id="departure-error" aria-live="polite">{ errorFor('departure') }</p>
            <label htmlFor="guests">Gäste</label>
            <input id="guests" type="number" min="1" max="6" value={ values.guests || '' }
                   onChange={ e => update('guests', Number(e.target.value)) } aria-invalid={ !!errorFor('guests') }
                   aria-describedby="guests-error"/>
            <p className="error" id="guests-error">{ errorFor('guests') }</p>
            <div className="actions">
                <button type="submit">Buchung prüfen</button>
                <button type="button" className="secondary" onClick={ reset }>Zurücksetzen</button>
            </div>
        </form>
    );
}
