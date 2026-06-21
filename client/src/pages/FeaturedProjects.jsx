import React from 'react';
import '../assets/styles/FeaturedProjects.css';

import img1 from '../assets/images/project/project1.png';
import img2 from '../assets/images/project/project2.png';
import img3 from '../assets/images/project/project3.png';
import img4 from '../assets/images/project/project4.png';
import background from '../assets/images/project/background.jpg';
import { useNavigate } from 'react-router-dom';


const FeaturedProjects = () => {
    const navigate = useNavigate();
      const handleHomeClick = () => {
    navigate('/gallery');
  };

  return (
    <section
      className="featured-projects"
      style={{ backgroundImage: `url(${background})` }}
    >
      <div className="overlay">
        <h2 className="title">ALL PROJECT</h2>
        <div className="divider-icon">🏠</div>

        <div className="project-gallery">
          {[img1, img2, img3, img4].map((img, i) => (
            <div className="project-card" key={i}>
              <img src={img} alt={`Project ${i + 1}`} />
            </div>
          ))}
        </div>

        <button className="all-projects-btn"onClick={handleHomeClick}>ALL PROJECTS</button>
      </div>
    </section>
  );


};

export default FeaturedProjects;
