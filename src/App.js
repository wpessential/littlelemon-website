import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import BookingForm from "./components/BookingForm";
import BookingConfirmation from "./components/BookingConfirmation";

function App() {
  const [confirmed, setConfirmed] = useState(false);
  const [formData, setFormData] = useState(null);

  const handleConfirm = (data) => {
    setFormData(data);
    setConfirmed(true);
  };

  return (
    <>
      <Header />
      <main className="container">
        {!confirmed ? (
          <BookingForm onConfirm={handleConfirm} />
        ) : (
          <BookingConfirmation data={formData} />
        )}
      </main>
      <Footer />
    </>
  );
}

export default App;
