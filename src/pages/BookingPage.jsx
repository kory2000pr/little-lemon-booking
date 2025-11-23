// src/pages/BookingPage.jsx
import { useState } from "react";
import BookingForm from "../components/BookingForm";
import ConfirmedBooking from "../components/ConfirmedBooking";

export default function BookingPage() {
    const [submitted, setSubmitted] = useState(false);

    function handleBooking(formData) {
        console.log("Booking submitted:", formData);
        setSubmitted(true);
    }

    return (
        <section className="booking-page">
            <h2>Book a Table</h2>

            {submitted ? (
                <ConfirmedBooking />
            ) : (
                <BookingForm onSubmit={handleBooking} />
            )}
        </section>
    );
}
