import React from 'react';
import slide1 from '../assets/images/project/project3.png';
import slide2 from '../assets/images/project/interior2.jpg';
import slide3 from '../assets/images/project/project6.png';
import '../assets/styles/hero.css'; // Import custom styles

function Hero() {
  return (
    <div>
      <div
        id="carouselExampleControls"
        className="carousel slide carousel-fade"
        data-bs-ride="carousel"
        data-bs-interval="3000" // Auto-slide every 3 seconds
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={slide1} className="d-block w-100" alt="slide 1" />
            <div className="carousel-caption d-block">
              <h2>Welcome to Our Construction World</h2>
              <p>Design | Build | Deliver</p>
            </div>
          </div>

          <div className="carousel-item">
            <img src={slide2} className="d-block w-100" alt="slide 2" />
            <div className="carousel-caption d-block">
              <h2>Innovative Designs</h2>
              <p>Modern architecture for modern times.</p>
            </div>
          </div>

          <div className="carousel-item">
            <img src={slide3} className="d-block w-100" alt="slide 3" />
            <div className="carousel-caption d-block">
              <h2>We Build Dreams</h2>
              <p>Bringing your ideas to life with precision.</p>
            </div>
          </div>
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleControls"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true" />
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleControls"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true" />
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
}

export default Hero;
  