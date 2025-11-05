import React, { useState } from "react";

function BookingForm({ onConfirm }) {
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: "",
    occasion: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.date) newErrors.date = "Please select a date.";
    if (!formData.time) newErrors.time = "Please select a time.";
    if (!formData.guests || formData.guests < 1)
      newErrors.guests = "Please enter a valid number of guests.";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      onConfirm(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} aria-label="Booking Form">
      <h2>Book a Table</h2>
      <label htmlFor="date">Date:</label>
      <input id="date" type="date" name="date" value={formData.date} onChange={handleChange} aria-required="true" />
      {errors.date && <p className="error">{errors.date}</p>}

      <label htmlFor="time">Time:</label>
      <input id="time" type="time" name="time" value={formData.time} onChange={handleChange} aria-required="true" />
      {errors.time && <p className="error">{errors.time}</p>}

      <label htmlFor="guests">Guests:</label>
      <input id="guests" type="number" name="guests" min="1" max="10" value={formData.guests} onChange={handleChange} aria-required="true" />
      {errors.guests && <p className="error">{errors.guests}</p>}

      <label htmlFor="occasion">Occasion:</label>
      <select id="occasion" name="occasion" value={formData.occasion} onChange={handleChange}>
        <option value="">Select an occasion</option>
        <option value="birthday">Birthday</option>
        <option value="anniversary">Anniversary</option>
        <option value="other">Other</option>
      </select>
      <button type="submit">Reserve Table</button>
    </form>
  );
}
export default BookingForm;
