import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import hotels from "../data/hotels";
import "./BookingForm.css";

const BookingForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const auth = useAuth();
  const hotel = hotels.find((h) => h.id === parseInt(id));
  const [form, setForm] = useState({
    name: "",
    age: "",
    email: "",
    gender: "",
    checkin: "",
    checkout: "",
    guests: 1,
    meals: "",
    specialrequest: "",
    payment: "",
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);
  const getTodayDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };
  const todayDate = getTodayDate();
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${auth.token}`,
        },
        body: JSON.stringify({
          hotelId: hotel.id,
          hotelName: hotel.name,
          name: form.name,
          age: parseInt(form.age),
          email: form.email,
          gender: form.gender,
          checkinDate: form.checkin,
          checkoutDate: form.checkout,
          numberOfGuests: parseInt(form.guests),
          mealPlan: form.meals,
          specialRequest: form.specialrequest,
          paymentMethod: form.payment,
        }),
      });
      if (!response.ok) {
        throw new Error("Booking failed");
      }
      const data = await response.json();
      setSuccess("Booking confirmed! Redirecting to history...");
      setTimeout(() => navigate("/history"), 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <h2>Hotel Booking Form</h2>
      <div className="form-row">
        <div className="form-group">
          <input name="name" placeholder="Enter your full name" onChange={handleChange} required />
        </div>
        <div className="form-group">
          <input name="age" type="number" placeholder="Enter your age" min="18" onChange={handleChange} required />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <input name="email" type="email" placeholder="Enter your email" onChange={handleChange} required />
        </div>
        <div className="form-group">
          <select name="gender" onChange={handleChange} required>
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Check-in Date</label>
          <input name="checkin" type="date" min={todayDate} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Check-out Date</label>
          <input name="checkout" type="date" min={form.checkin || todayDate} onChange={handleChange} required />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <input name="guests" type="number" min="1" placeholder="Enter number of guests" onChange={handleChange} required />
        </div>
        <div className="form-group">
          <select name="meals" onChange={handleChange} required>
            <option value="">Select Meal Plan</option>
            <option value="breakfast">Breakfast Only</option>
            <option value="half-board">Half Board</option>
            <option value="full-board">Full Board</option>
            <option value="all-inclusive">All Inclusive</option>
          </select>
        </div>
      </div>
      <div className="form-group">
        <textarea 
          name="specialrequest" 
          placeholder="Enter any special requests (Optional)" 
          rows="3"
          onChange={handleChange}
        ></textarea>
      </div>
      <div className="form-group">
        <select name="payment" onChange={handleChange} required>
          <option value="">Select Payment Method</option>
          <option value="credit-card">Credit Card</option>
          <option value="debit-card">Debit Card</option>
          <option value="paypal">PayPal</option>
          <option value="bank-transfer">Bank Transfer</option>
          <option value="wallet">Digital Wallet</option>
        </select>
      </div>
      {error && <p className="error-msg">{error}</p>}
      {success && <p className="success-msg">{success}</p>}
      <button type="submit" disabled={loading}>
        {loading ? "Processing..." : "Confirm Booking"}
      </button>
    </form>
  );
};

export default BookingForm;