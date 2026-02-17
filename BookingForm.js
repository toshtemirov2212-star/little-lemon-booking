import { useState } from "react";
import { validateForm } from "../utils/validation";

function BookingForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: "",
    occasion: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      onSuccess();
    }
  };

  return (
    <form onSubmit={handleSubmit} aria-label="Booking form">
      <label htmlFor="date">Date</label>
      <input
        id="date"
        name="date"
        type="date"
        value={formData.date}
        onChange={handleChange}
        required
      />
      {errors.date && <p role="alert">{errors.date}</p>}

      <label htmlFor="time">Time</label>
      <input
        id="time"
        name="time"
        type="time"
        value={formData.time}
        onChange={handleChange}
        required
      />
      {errors.time && <p role="alert">{errors.time}</p>}

      <label htmlFor="guests">Guests</label>
      <input
        id="guests"
        name="guests"
        type="number"
        min="1"
        max="10"
        value={formData.guests}
        onChange={handleChange}
        required
      />
      {errors.guests && <p role="alert">{errors.guests}</p>}

      <label htmlFor="occasion">Occasion</label>
      <select
        id="occasion"
        name="occasion"
        value={formData.occasion}
        onChange={handleChange}
      >
        <option value="">Select</option>
        <option value="Birthday">Birthday</option>
        <option value="Anniversary">Anniversary</option>
      </select>

      <button type="submit">Reserve</button>
    </form>
  );
}

export default BookingForm;
