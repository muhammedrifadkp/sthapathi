import React from 'react';
import '../../assets/styles/footer.css';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        {/* About Section */}
        <div className="footer-about">
          <h3>About Us</h3>
          <p>
            We are a creative construction company providing quality design,
            engineering, and ready-to-occupy buildings with trust and innovation.
          </p>
        </div>

        {/* Quick Links Section */}
        <div className="footer-contact links">
          <h3>Quick Links</h3>
          <div className="footer-ul">
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              {/* <li><Link to="/services">Services</Link></li> */}
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
        </div>

        {/* Contact Section */}
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Place: Kanhangad, Kerala</p>  
          <p>Email: sthapathiconstraction@gmail.com</p>
          <p>Phone: +91 98765 43210 /
            8848968571
          </p>
          

          <div className="footer-social">
            <a href="https://www.facebook.com/STHAPATHICONSULTANTS" target="_blank" rel="noopener noreferrer">
              <FaFacebookF />
            </a>
            <a href="https://www.instagram.com/sthapathi_khd?utm_source=ig_web_button_share_sheet&igsh=OHBkamJvbG1oZ2N2" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>
            {/* <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <FaLinkedinIn />
            </a> */}
            {/* <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <FaTwitter />
            </a> */}
          </div>
        </div>
      </div>

      {/* Footer Bottom Line */}
      <p className="footer-bottom">
        &copy; {new Date().getFullYear()} Sthapathi Architect's & Builders. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
