import React from 'react';
import { Link } from 'react-router-dom';

const Navigation = () => {
    return (
        <nav className="main-nav">
            <div className="nav-container">
                <div className="logo">
                    <Link to="/" className="logo-link">
                        <img src="/PICS/Logo.jpg" alt="FlyEase Logo" className="logo-img" />
                        <div className="logo-text">
                            <h2>FlyEase</h2>
                        </div>
                    </Link>
                </div>
                <ul className="nav-menu">
                    <li><Link to="/">Home</Link></li>
                    <li><a href="/about">About Us</a></li>
                    <li><Link to="/destinations">Destinations & Tours</Link></li>
                    <li><a href="/book-now">Book Now</a></li>
                    <li><a href="/contact">Contact Us</a></li>
                </ul>
                <div className="nav-actions">
                    <a href="/login" className="login-btn">Login/Register</a>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;