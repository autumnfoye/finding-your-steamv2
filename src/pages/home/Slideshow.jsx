// Thank you google
import React, { useState, useEffect } from 'react';

const images = [
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDC_r8RefWVY3qd_zuhlmJ0mZuPjWx2XqSY_MqejO8wA&s=10',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9SLJAuNKJCI4S2MrdiKmYe35NjZ9iSLDVoKx3zoCZYw&s=10',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJhbNI_E-Hw5wOtz1vBVmmBADXpx3kz1R47UNaU-ILLg&s=10',
];

export default function Slideshow() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  // Optional: Auto-play every 3 seconds
  useEffect(() => {
    const timer = setInterval(nextSlide, 3000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  return (
    <div className="slideshow-container">
      <button className="nav-btn prev" onClick={prevSlide}>&#10094;</button>
      <img 
        src={images[currentIndex]} 
        alt={`Slide ${currentIndex + 1}`} 
        width="350px"
        height="250px"
        className="slide-image" 
      />
      <button className="nav-btn next" onClick={nextSlide}>&#10095;</button>
      
      <div className="dots">
        {images.map((_, idx) => (
          <span
            key={idx}
            className={`dot ${currentIndex === idx ? 'active' : ''}`}
            onClick={() => setCurrentIndex(idx)}
          />
        ))}
      </div>
    </div>
  );
}
