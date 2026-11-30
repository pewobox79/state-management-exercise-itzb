import { useBooking } from '../context/BookingContext';
import {MemoTestRendering} from "./MemoTestRendering";

export function BookingSummary() {
  const { values, nights, isValid, saved } = useBooking();
  return <aside>
    <h2>Live-Zusammenfassung</h2>
    <MemoTestRendering/>
    <dl><dt>Name</dt><dd>{values.name || '–'}</dd><dt>Anreise</dt><dd>{values.arrival || '–'}</dd><dt>Abreise</dt><dd>{values.departure || '–'}</dd><dt>Gäste</dt><dd>{values.guests || '–'}</dd><dt>Nächte</dt><dd>{nights || '–'}</dd></dl>
    <p className={isValid ? 'valid' : 'hint'}>{isValid ? 'Formular ist gültig.' : 'Formular ist noch nicht gültig.'}</p>
    <div role="status">{saved && <p className="valid">Buchungsdaten erfolgreich geprüft (lokale Simulation).</p>}</div>
    <h3>Context-Daten (live)</h3><pre>{JSON.stringify(values, null, 2)}</pre>
  </aside>;
}
