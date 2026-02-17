import React, { useState } from "react";
import Header from "./components/Header";
import BookingForm from "./components/BookingForm";
import ConfirmedBooking from "./components/ConfirmedBooking";
import "./App.css";

function App() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  return (
    <>
      <Header />
      <main>
        {isSubmitted ? (
          <ConfirmedBooking />
        ) : (
          <BookingForm onSuccess={() => setIsSubmitted(true)} />
        )}
      </main>
    </>
  );
}

export default App;
