import React from 'react';
import '../assets/styles/welcome.css';
import welcome from '../assets/images/project/project2.png'; // Replace with your image
import { useNavigate } from "react-router-dom";


const Welcome = () => {
    const navigate = useNavigate();
      const handleClick = () => {
    navigate("/about"); 
  };



  return (
    <section className="welcome">
      <div className="welcome-image">
        <img className='welcome-img' src={welcome} height={500} alt="Construction view" />
      </div>
      <div className="welcome-content">
        <h2 className='welcome-h2'>WELCOME TO STHAPATHI</h2>
        <p>
                                       We are a trusted <b> residential and commercial construction company </b> based in
         <b> Kanhangad, Kerala ,</b> with over <b> 20 years of experience </b> in the construction industry.
          At Sthapathi, we are committed to <b> quality, innovation, and timely completion,</b>
          ensuring complete satisfaction for every client.
          <br />
          <br />
          We specialize in <b>traditional, contemporary,and colonial-style homes,</b>offering <b>comprehensive interior design services</b>and
          expert <b>vasthu consultancy</b>. Our team combines deep architectural knowledge with hands-on execution to deliver elegant, functional,and personalized spaces.
          <br /><br />
          We are operating across <b>Kerala and other states in india,</b> we take pride in creating spaces that reflect our Clients' vision -built with integrity, craftsmanship, and care.
        </p>
        {/* <ul>
          <li>✅ Completing projects on time & following budget guidelines</li>
          <li>✅ Elevated quality of workmanship</li>
          <li>✅ Meeting diverse supplier requirements</li>
          <li>✅ Implementing appropriate safety precautions and procedures</li>
        </ul> */}
        <button className="contact-btn" onClick={handleClick}>GET IN TOUCH</button>
      </div>
    </section>
  );
};

export default Welcome;
