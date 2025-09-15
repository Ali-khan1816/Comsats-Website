import React, { useState, useEffect } from 'react';
import './Navbar.css';
import logo7 from '../../assets/logo7.png';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scroll, setScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScroll(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scroll ? 'navbarclass' : ''}`}>
      {/* logo (left) */}
      <div className="logo-wrap">
        <img src={logo7} alt="COMSATS" className="logo" />
      </div>

      {/* nav links (desktop + mobile) */}
      <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
        <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
        <li><a href="#program" onClick={() => setMenuOpen(false)}>Program</a></li>
        <li><a href="#about" onClick={() => setMenuOpen(false)}>About Us</a></li>
        <li><a href="#campus" onClick={() => setMenuOpen(false)}>Campus</a></li>
        <li><a href="#testimonails" onClick={() => setMenuOpen(false)}>Testimonials</a></li>
        <li>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            <button className="btn">Contact Us</button>
          </a>
        </li>
      </ul>

      {/* hamburger (now at right) */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-expanded={menuOpen}
        aria-label="Toggle menu"
      >
        {menuOpen ? '✖' : '☰'}
      </button>
    </nav>
  );
};

export default Navbar;
