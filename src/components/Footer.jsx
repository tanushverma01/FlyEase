import React from 'react'
import './Footer.css'

const Footer = () => {
  const instagramImages = [
    'https://media.istockphoto.com/id/518355150/photo/ulun-danu-bratan-temple-at-sunrise-bali-indonesia.jpg?b=1&s=612x612&w=0&k=20&c=i11DAAgjrAOzfcO7voVnz87QSZakahbltd-YzH9jQRQ=',
    'https://images.pexels.com/photos/2408962/pexels-photo-2408962.jpeg?cs=srgb&dl=pexels-vinayak-khithani-2408962.jpg&fm=jpg',
    'https://images.pexels.com/photos/3601426/pexels-photo-3601426.jpeg?cs=srgb&dl=pexels-asadphoto-3601426.jpg&fm=jpg',
    'https://images.pexels.com/photos/176400/pexels-photo-176400.jpeg?cs=srgb&dl=pexels-miroalt-176400.jpg&fm=jpg',
    'https://images.pexels.com/photos/6064571/pexels-photo-6064571.jpeg?cs=srgb&dl=pexels-cannontaler-6064571.jpg&fm=jpg',
    'https://images.pexels.com/photos/33606674/pexels-photo-33606674.jpeg?cs=srgb&dl=pexels-lloyd-2155163292-33606674.jpg&fm=jpg'
  ]

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <img src="/PICS/Logo1.jpg" className="logo-img" alt="FlyEase Logo" />
              <div className="logo-text">
                <h3>FlyEase</h3>
                <span>Explore World</span>
              </div>
            </div>
            <p>Your trusted travel partner for unforgettable adventures around the world.</p>
            <div className="social-links">
              <a href="#"><i className="fab fa-facebook"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-youtube"></i></a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#destinations">Destinations&Tours</a></li>
              <li><a href="#book">Book Now</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <div className="contact-item">
                <i className="fas fa-map-marker-alt"></i>
                <span>SCO 123, Sector 17, Chandigarh, India</span>
              </div>
              <div className="contact-item">
                <i className="fas fa-phone"></i>
                <span>+91 172 4001234</span>
              </div>
              <div className="contact-item">
                <i className="fas fa-envelope"></i>
                <span>info@FlyEase.com</span>
              </div>
            </div>
          </div>

          <div className="footer-section">
            <h4>Instagram Post</h4>
            <div className="instagram-grid">
              {instagramImages.map((image, index) => (
                <a key={index} href="#" className="insta-item">
                  <img src={image} alt={`Instagram ${index + 1}`} />
                  <div className="overlay">
                    <i className="fab fa-instagram"></i>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 FlyEase Travel Agency. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
