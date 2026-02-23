import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="home-wrapper">
      <div className="welcome-section">
        <div className="content-box">
          <h1>Welcome to Luxury Stays</h1>
          <p>Find and book the best hotels at affordable prices.</p>
          <button onClick={() => navigate("/login")}>
            Book Now
          </button>
        </div>
      </div>
      <div className="experience-row left">
        <div className="experience-box">
          <p>
            Experience luxury and comfort with our seamless hotel booking
            service. Discover top-rated hotels at unbeatable prices,
            from beachfront resorts to cozy city stays.
          </p>
        </div>
      </div>
      <div className="experience-row right">
        <div className="experience-box">
          <p>
            Escape to a world of luxury and comfort with breathtaking
            views, world-class amenities, and exceptional hospitality.
            Book now and create unforgettable memories!
          </p>
        </div>
      </div>
    </div>
  );
}