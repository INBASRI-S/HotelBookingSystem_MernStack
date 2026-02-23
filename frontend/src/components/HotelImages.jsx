import React from "react";
import "./HotelImages.css";

const HotelImages = ({ images }) => {
  return (
    <div className="image-grid">
      {images.map((img, i) => (
        <img key={i} src={img} alt={`hotel-${i}`} />
      ))}
    </div>
  );
};

export default HotelImages;