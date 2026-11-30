# PowerSession – useState & useContext

Kleines React-19-/TypeScript-/Vite-6-Projekt, ohne Formularbibliothek und ohne Backend. Node.js 22 empfohlen.

## Start

```sh
npm install
npm run dev
```

`npm run build` führt TypeScript-Prüfung und Produktionsbuild aus.

## Architektur

`BookingProvider` ruft `useBookingForm()` genau einmal pro Provider-Instanz auf. Der Custom Hook besitzt den State und verarbeitet Änderungen, Validierung, Submit und Reset. Der Context stellt den Rückgabewert zur Verfügung. `BookingForm` und `BookingSummary` konsumieren ihn über `useBooking()`.

- `useState`: hält Eingabewerte als Objekt und den Status des Submit-Versuchs.
- `update`: generische Update-Funktion mit funktionalem Setter und immutable Update.
- `validate`: reine Funktion; prüft Pflichtfelder und die Beziehung zwischen Anreise und Abreise.
- `errors`, `isValid`, `nights`: Derived State, kein redundanter State und kein useEffect.
- `useContext`: gemeinsamer Zugriff, kein Prop Drilling. Bei geändertem Provider-Wert rendern Consumer erneut.
- `saved`: lokale Momentaufnahme einer gültigen Buchung, wird bei Änderungen verworfen.

Wichtig: Ein Custom Hook allein teilt keinen State. Würden beide Komponenten `useBookingForm()` selbst aufrufen, hätten sie separate Zustände.

## Cross-field Validation

Abreise muss strikt nach Anreise liegen. Wird die Anreise nachträglich verändert, wird auch die Abreise unmittelbar neu validiert. Sobald beide Datumsfelder befüllt sind, erscheint ein Datumsfehler direkt; andere Fehler erscheinen nach dem ersten Submit-Versuch. Der Submit-Button bleibt absichtlich aktiv, damit Teilnehmer die Validierung beobachten können. `noValidate` deaktiviert die native Submit-Validierung, nicht die eigene Validierungslogik.

## Übungen (ca. 15 Minuten)

1. Anreise 2027-01-10, Abreise 2027-01-09 eingeben: Fehler muss erscheinen. Abreise auf 2027-01-12 ändern: zwei Nächte. Anreise auf 2027-01-13 ändern: Fehler erscheint erneut.
2. Leeres Formular absenden: Pflichtfeldfehler. Gültiges Formular absenden: Erfolgsmeldung. Danach einen Wert ändern: Erfolgsmeldung verschwindet.
3. Neues Feld `rooms` (Anzahl Zimmer) hinzufügen. Cross-field-Regel: maximal zwei Gäste je Zimmer. Initialwert, Typ, UI, Validierung und Zusammenfassung ergänzen.
4. Optional: `BookingSummary` aus dem Provider verschieben und den Guard im Custom Hook beobachten.

Lösungshinweis zu 3: `if (values.guests > values.rooms * 2) errors.guests = 'Zu wenige Zimmer für die Gäste.';` Zimmer zusätzlich auf positive Ganzzahl prüfen.

Keine Persistenz, keine API und keine serverseitige Validierung: bewusst didaktisches Beispiel.
