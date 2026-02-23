import React from "react";
import { Link } from "react-router-dom";
import "./HotelCard.css";

const HotelCard = ({ hotel }) => {
  return (
    <div className="hotel-card">
      <img src={hotel.image} alt={hotel.name} />
      <h2>{hotel.name}</h2>
      <p className="hotel-location">{hotel.city}</p>
      <p className="hotel-price">${hotel.price} / night</p>
    </div>
  );
};

export default HotelCard;