import {memo} from "react";
import {useBooking} from "../context/BookingContext";

export const MemoTestRendering = memo(function MemoTestRendering() {
    const {values} = useBooking();
    console.log("inside MemoTestRendering")
    return <div>

        das ist meine memo test rendering component. hat keinen zugriff auf die datenbank
    </div>
})