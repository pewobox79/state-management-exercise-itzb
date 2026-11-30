import {BookingProvider} from './context/BookingContext';
import {BookingForm} from './components/BookingForm';
import {BookingSummary} from './components/BookingSummary';
export default function App() {
    return <BookingProvider>
        <main>
            <header><p className="eyebrow">React PowerSession · State Management</p><h1>Buchungsformular</h1><p>useState
                · Custom Hook · useContext · Cross-field Validation</p></header>
            <div className="layout"><BookingForm/>
                <BookingSummary/></div>
        </main>
    </BookingProvider>;
}
