import React, { useState, useEffect } from 'react';
import '../../assets/styles/nav.css';
import { FaFacebookF, FaTwitter, FaPinterestP, FaRss, FaInstagram, FaPhone, FaHome, FaBars, FaTimes } from 'react-icons/fa';
import logo from '../../assets/images/nav-logo.png';
import { NavLink, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false); // 👉 NEW STATE
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 👇 Close dropdown when mobile menu closes
  useEffect(() => {
    if (!menuOpen) setDropdownOpen(false);
  }, [menuOpen]);

  return (
    <header className={scrolled ? 'scrolled' : ''}>
      {/* Top Info Bar */}
      <div className="top-bar">
        <div className="left-info">
          <FaHome />
          <span>Kanhangad, Kerala</span>
          <span className="divider">|</span>
          <FaPhone />
          <span>+91 9526652240 / 8848968571</span>
        </div>
        <div className="right-info">
          <span>Follow us:</span>
          <FaFacebookF />
          <FaInstagram />
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`main-navbar ${menuOpen ? 'open' : ''}`}>
        <div className="logo">
          <img src={logo} alt="Logo" />
        </div>

        {/* Hamburger Menu */}
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

        {/* Navigation Links */}
        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {isAdmin ? (
            <>
              <li><NavLink to="/admin" onClick={() => setMenuOpen(false)}>DASHBOARD</NavLink></li>
            </>
          ) : (
            <>
              <li><NavLink to="/" onClick={() => setMenuOpen(false)}>HOME</NavLink></li>
              <li><NavLink to="/about" onClick={() => setMenuOpen(false)}>ABOUT</NavLink></li>

              {/* 🔽 SERVICES Dropdown with class toggle */}
              <li className={`dropdown ${dropdownOpen ? 'open' : ''}`}>
                <span onClick={() => setDropdownOpen(!dropdownOpen)}>SERVICES</span>
                <ul className="dropdown-menu">
                  <li><NavLink to="/design" onClick={() => setMenuOpen(false)}>FULL CONSTRUCTION CONTRACTS</NavLink></li>
                  <li><NavLink to="/interior" onClick={() => setMenuOpen(false)}>DESIGN AND BUILD INTERIOR DESIGN</NavLink></li>
                  <li><NavLink to="/vasthushasthra" onClick={() => setMenuOpen(false)}>VASTHU SHASTHRA</NavLink></li>
                  <li><NavLink to="/waterproofing" onClick={() => setMenuOpen(false)}>AQUA FIX WATER PROOFING SOLUTIONS</NavLink></li>
                  <li><NavLink to="/floorcoating" onClick={() => setMenuOpen(false)}>FLOOR COATINGS</NavLink></li>

                </ul>
              </li>

              <li><NavLink to="/gallery" onClick={() => setMenuOpen(false)}>GALLERY</NavLink></li>
              <li><NavLink to="/career" onClick={() => setMenuOpen(false)}>CAREER</NavLink></li>

              <li><NavLink to="/contact" onClick={() => setMenuOpen(false)}>CONTACT</NavLink></li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
