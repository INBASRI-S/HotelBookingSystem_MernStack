import React from "react";
import "./About.css";

export default function About() {
  return (
    <div className="about-page">
      <div className="about-card">
        <h1 className="about-title">About Luxury Stays</h1>
        <p className="about-text">
          Welcome to <strong>Luxury Stays</strong>, your trusted platform for
          finding the perfect stay. Whether you're traveling for business,
          leisure, or a family vacation, we provide a seamless hotel booking
          experience with a vast selection of accommodations worldwide.
          <br /><br />
          Our mission is to make hotel reservations easy, fast, and affordable.
          We partner with top-rated hotels to offer exclusive deals and a
          hassle-free booking process.
        </p>
        <div className="features">
          <h2>Why Choose Us?</h2>
          <ul>
            <li>Best price guarantee</li>
            <li>Wide range of hotels & resorts</li>
            <li>Easy and secure booking</li>
            <li>24/7 customer support</li>
          </ul>
        </div>
        <div className="contact">
          <h2>Contact Us</h2>
          <p>Email: luxurystays@hotelbooking.com</p>
          <p>Phone: 6369944205</p>
        </div>
      </div>
    </div>
  );
}