import React from "react";
function BookingConfirmation({ data }) {
  return (
    <section aria-label="Booking Confirmation">
      <h2>Reservation Confirmed!</h2>
      <p>Thank you for booking a table at Little Lemon. Here are your details:</p>
      <ul>
        <li><strong>Date:</strong> {data.date}</li>
        <li><strong>Time:</strong> {data.time}</li>
        <li><strong>Guests:</strong> {data.guests}</li>
        <li><strong>Occasion:</strong> {data.occasion || "N/A"}</li>
      </ul>
    </section>
  );
}
export default BookingConfirmation;
