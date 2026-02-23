import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import hotels from "../data/hotels";
import { useAuth } from "../context/AuthContext";
import "./HotelDetail.css";

const HotelDetail = () => {
  const { id } = useParams();
  const hotel = hotels.find((h) => h.id === parseInt(id));
  const auth = useAuth();
  const navigate = useNavigate();
  const handleBook = () => {
    if (!auth.user) {
      navigate("/login");
    } else {
      navigate(`/booking/${hotel.id}`);
    }
  };
  if (!hotel) {
    return <div className="hotel-detail-container">Hotel not found.</div>;
  }
  return (
    <div className="hotel-detail-container">
      <h1>{hotel.name}</h1>
      <p className="hotel-city">{hotel.city}</p>
      <p className="hotel-description">{hotel.description}</p>

      <div className="gallery">
        {hotel.gallery.map((img, idx) => (
          <img key={idx} src={img} alt={`${hotel.name} ${idx + 1}`} />
        ))}
      </div>
      <h2>Facilities</h2>
      <ul className="facilities-list">
        {hotel.facilities.map((f, i) => (
          <li key={i}>{f}</li>
        ))}
      </ul>
      <button onClick={handleBook} className="book-now-btn">
        Book Now
      </button>
    </div>
  );
};

export default HotelDetail;