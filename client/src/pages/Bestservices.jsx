import React from 'react';
import '../assets/styles/bestservices.css';
import service1 from '../assets/images/project/project6.png';
import service2 from '../assets/images/project/interior.jpg';
import service3 from '../assets/images/service/vasthushasthra.webp';
import service4 from '../assets/images/project/floor.png';
import service5 from '../assets/images/project/water.png';

import { useNavigate } from 'react-router-dom';

const BestServices = () => {
  const navigate = useNavigate();

  return (
    <section className="services-section">
      <h2 className="section-title">BEST SERVICES</h2>
      <p className="section-subtitle">
        Construction Services offers a full range of construction services from initial design
        to project completion.
      </p>

      <div className="services-grid">
        <div
          className="service-card"
          onClick={() => navigate('/design')} // 🔹 Link to Design & Build
          style={{ cursor: 'pointer' }}
        >
          <img src={service1} alt="Design & Build" />
          <div className="service-info">
            <span>FULL CONSTRACTION CONTRACTS</span>
            <span className="arrow">&gt;</span>
          </div>
        </div>

        <div
          className="service-card"
          onClick={() => navigate('/interior')} // 🔹 Link to Interior
          style={{ cursor: 'pointer' }}
        >
          <img src={service2} alt="Interior Design" />
          <div className="service-info">
            <span>DESIGN AND BUILD INTERIOR DESIGN</span>
            <span className="arrow">&gt;</span>
          </div>
        </div>

        <div
          className="service-card"
          onClick={() => navigate('/vasthushasthra  ')} // 🔹 Link to Vasthu
          style={{ cursor: 'pointer' }}
        >
          <img src={service3} alt="Vasthu Consultancy" />
          <div className="service-info">
            <span>VASTHU CONSULTANCY</span>
            <span className="arrow">&gt;</span>
          </div>
        </div>
         <div
          className="service-card"
          onClick={() => navigate('/waterproofing ')} // 🔹 Link to Vasthu
          style={{ cursor: 'pointer' }}
        >
          <img src={service4} alt="Vasthu Consultancy" />
          <div className="service-info">
            <span>WATERPROOFING SOLUTION</span>
            <span className="arrow">&gt;</span>
          </div>
        </div>
         <div
          className="service-card"
          onClick={() => navigate('/floorcoating  ')} // 🔹 Link to Vasthu
          style={{ cursor: 'pointer' }}
        >
          <img src={service5} alt="Vasthu Consultancy" />
          <div className="service-info">
            <span>FLOOR COATING</span>
            <span className="arrow">&gt;</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BestServices;
