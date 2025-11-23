// src/components/BookingForm.jsx
import { useState } from "react";

export default function BookingForm({ onSubmit }) {
    const [formData, setFormData] = useState({
        date: "",
        time: "",
        guests: "",
        occasion: "",
    });

    const [errors, setErrors] = useState({});

    function handleChange(event) {
        const { name, value } = event.target;
        setFormData({ ...formData, [name]: value });
    }

    function validate() {
        let newErrors = {};

        if (!formData.date) newErrors.date = "Please select a date.";
        if (!formData.time) newErrors.time = "Please select a time.";
        if (formData.guests < 1 || formData.guests > 10) {
            newErrors.guests = "Guests must be between 1 and 10.";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (validate()) {
            onSubmit(formData);
        }
    }

    return (
        <form className="booking-form" onSubmit={handleSubmit}>
            <label>
                Choose date:
                <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                />
                {errors.date && <span className="error">{errors.date}</span>}
            </label>

            <label>
                Choose time:
                <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select time</option>
                    <option>17:00</option>
                    <option>18:00</option>
                    <option>19:00</option>
                    <option>20:00</option>
                </select>
                {errors.time && <span className="error">{errors.time}</span>}
            </label>

            <label>
                Number of guests:
                <input
                    type="number"
                    min="1"
                    max="10"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    required
                />
                {errors.guests && <span className="error">{errors.guests}</span>}
            </label>

            <label>
                Occasion:
                <select
                    name="occasion"
                    value={formData.occasion}
                    onChange={handleChange}
                >
                    <option value="">None</option>
                    <option value="Birthday">Birthday</option>
                    <option value="Anniversary">Anniversary</option>
                </select>
            </label>

            <button type="submit" className="submit-btn">
                Book Now
            </button>
        </form>
    );
}
