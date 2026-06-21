import React from 'react';
import '../../assets/styles/adminfooter.css';

const Footer = () => {
  return (
    <footer className="admin-footer">
      <div className="footer-content">
        <p>&copy; {new Date().getFullYear()} Admin Panel. All rights reserved.</p>
        <div className="footer-links">
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
