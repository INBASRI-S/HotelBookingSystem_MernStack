import React from "react";
import { useParams } from "react-router-dom";
import BookingForm from "../components/BookingForm";
import "./Booking.css";

const Booking = () => {
  const { id } = useParams();
  return (
    <div className="booking-container">
      <BookingForm />
    </div>
  );
};

export default Booking;