import React from "react";
import { Link } from "react-router-dom";
import HotelCard from "../components/HotelCard";
import hotels from "../data/hotels";
import "./HotelList.css";

const HotelList = () => {
  return (
    <div className="hotel-list">
      <h1>Hotels</h1>
      <div className="hotel-grid">
        {hotels.map((hotel) => (
          <Link key={hotel.id} to={`/hotel/${hotel.id}`} className="hotel-link">
            <HotelCard hotel={hotel} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HotelList;