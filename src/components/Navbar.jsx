import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false)
  }

  const handleLogoClick = () => {
    setIsMobileMenuOpen(false)
    // Navigation to home is handled by the NavLink
  }

  return (
    <nav className="main-nav">
      <div className="container nav-container">
        <div className="logo">
          <NavLink to="/" onClick={handleLogoClick} className="logo-link">
            <img src="/PICS/Logo.jpg" alt="FlyEase Logo" className="logo-img" />
            <div className="logo-text">
              <h2>FlyEase</h2>
            </div>
          </NavLink>
        </div>

        <ul className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          
          <li><NavLink to="/" onClick={handleLinkClick}>Home</NavLink></li>
          <li><NavLink to="/about" onClick={handleLinkClick}>About Us</NavLink></li>
          <li><NavLink to="/destinations" onClick={handleLinkClick}>Destination & Tours</NavLink></li>
          <li><NavLink to="/book-now" onClick={handleLinkClick}>Book Now</NavLink></li>
          
          <li><NavLink to="/contact" onClick={handleLinkClick}>Contact Us</NavLink></li>
        </ul>

        <div className="nav-actions">
          <NavLink to="/auth" className="login-btn">Login/Register</NavLink>
          <button className="mobile-menu-toggle" onClick={toggleMobileMenu}>
            <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar