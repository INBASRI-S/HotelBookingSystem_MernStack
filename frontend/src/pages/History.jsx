import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import "./History.css";

const History = () => {
  const auth = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cancellingId, setCancellingId] = useState(null);
  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/bookings/user", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${auth.token}`,
          },
        });
        if (!response.ok) {
          throw new Error("Failed to fetch bookings");
        }
        const data = await response.json();
        setBookings(data);
      } catch (err) {
        setError(err.message);
        setBookings([]);
      } finally {
        setLoading(false);
      }
    };
    if (auth.token) {
      fetchBookings();
    }
  }, [auth.token]);
  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) {
      return;
    }
    setCancellingId(bookingId);
    try {
      const response = await fetch(`http://localhost:5000/api/bookings/${bookingId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${auth.token}`,
        },
      });
      if (!response.ok) {
        throw new Error("Failed to cancel booking");
      }
      setBookings(bookings.filter((b) => b._id !== bookingId));
    } catch (err) {
      alert("Error cancelling booking: " + err.message);
    } finally {
      setCancellingId(null);
    }
  };
  if (loading) {
    return (
      <div className="history-container">
        <h1>Booking History</h1>
        <p className="loading-msg">Loading your bookings...</p>
      </div>
    );
  }
  if (error) {
    return (
      <div className="history-container">
        <h1>Booking History</h1>
        <p className="error-msg">{error}</p>
      </div>
    );
  }
  return (
    <div className="history-container">
      <h1>Booking History</h1>
      {bookings.length === 0 ? (
        <p className="no-bookings">No bookings found</p>
      ) : (
        <ul>
          {bookings.map((booking) => (
            <li key={booking._id} className="booking-card">
              <div className="booking-info">
                <div className="hotel-section">
                  <span className="hotel-name">{booking.hotelName}</span>
                  <span className="booking-status" data-status={booking.status}>
                    {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                  </span>
                </div>
                <div className="dates">
                  <span className="date-label">Check-in:</span>
                  <span className="date-value">
                    {new Date(booking.checkinDate).toLocaleDateString()}
                  </span>
                  <span className="date-label">Check-out:</span>
                  <span className="date-value">
                    {new Date(booking.checkoutDate).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <div className="user-info">
                <h4>Guest Details</h4>
                <p><strong>Name:</strong> {booking.name}</p>
                <p><strong>Email:</strong> {booking.email}</p>
                <p><strong>Age:</strong> {booking.age}</p>
                <p><strong>Gender:</strong> {booking.gender}</p>
                <p><strong>Guests:</strong> {booking.numberOfGuests}</p>
                <p><strong>Meal Plan:</strong> {booking.mealPlan}</p>
                {booking.status !== "cancelled" && (
                  <button
                    className="cancel-btn"
                    onClick={() => handleCancelBooking(booking._id)}
                    disabled={cancellingId === booking._id}
                  >
                    {cancellingId === booking._id ? "Cancelling..." : "Cancel Booking"}
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default History;