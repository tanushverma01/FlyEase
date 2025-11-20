import React, { useState } from "react";
import "./BookNow.css";

const BookNow = () => {
  const [bookingData, setBookingData] = useState({
    destination: "",
    duration: "",
    price: "",
    name: "",
    email: "",
    phone: "",
    travelers: "",
    specialRequests: "",
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingData({ ...bookingData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('http://localhost:3001/book_trip', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData)
      });

      const data = await response.json();
      
      if (response.ok) {
        alert("Booking submitted successfully! We'll contact you soon.");
        // Reset form after successful submission
        setBookingData({
          destination: "",
          duration: "",
          price: "",
          name: "",
          email: "",
          phone: "",
          travelers: "",
          specialRequests: "",
        });
      } else {
        alert(data.error || "Booking submission failed!");
      }
    } catch (error) {
      console.error('Error:', error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="book-now-page">
      {/* Hero Section */}
      <section className="book-now-hero">
        <div className="hero-background">
          <img
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920"
            alt="Book Now"
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>

        <div className="container">
          <div className="hero-content text-center">
            <h1>Book Your Dream Vacation</h1>
            <p>Fill out the form below to start planning your perfect getaway</p>
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="section booking-section">
        <div className="container">
          <div className="booking-content">
            <div className="booking-form-container">
              <h2>Booking Details</h2>
              <form className="booking-form" onSubmit={handleSubmit}>
                {/* Trip Preferences */}
                <div className="form-section">
                  <h3>Trip Preferences</h3>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="destination">Destination</label>
                      <div className="input-content">
                        <i className="fas fa-map-marker-alt"></i>
                        <select
                          id="destination"
                          name="destination"
                          value={bookingData.destination}
                          onChange={handleInputChange}
                          required
                        >
                          <option value="" disabled>Select Destination</option>
                          <option value="Thailand">Thailand</option>
                          <option value="Bali">Bali</option>
                          <option value="Maldives">Maldives</option>
                          <option value="Dubai">Dubai</option>
                          <option value="Philippines">Philippines</option>
                          <option value="Vietnam">Vietnam</option>
                        </select>
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="duration">Duration</label>
                      <div className="input-content">
                        <i className="fas fa-clock"></i>
                        <select
                          id="duration"
                          name="duration"
                          value={bookingData.duration}
                          onChange={handleInputChange}
                          required
                        >
                          <option value="" disabled>Select Duration</option>
                          <option value="1 Week">1 Week</option>
                          <option value="2 Weeks">2 Weeks</option>
                          <option value="1 Month">1 Month</option>
                        </select>
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="price">Budget Range</label>
                      <div className="input-content">
                        <i className="fas fa-dollar-sign"></i>
                        <select
                          id="price"
                          name="price"
                          value={bookingData.price}
                          onChange={handleInputChange}
                          required
                        >
                          <option value="" disabled>Select Budget</option>
                          <option value="₹10000+">₹10000+</option>
                          <option value="₹20000+">₹20000+</option>
                          <option value="₹30000+">₹30000+</option>
                          <option value="₹50000+">₹50000+</option>
                          <option value="₹80000+">₹80000+</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Personal Information */}
                <div className="form-section">
                  <h3>Personal Information</h3>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name</label>
                      <div className="input-content">
                        <i className="fas fa-user"></i>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={bookingData.name}
                          onChange={handleInputChange}
                          placeholder="Enter your full name"
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="email">Email Address</label>
                      <div className="input-content">
                        <i className="fas fa-envelope"></i>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={bookingData.email}
                          onChange={handleInputChange}
                          placeholder="Enter your email"
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="phone">Phone Number</label>
                      <div className="input-content">
                        <i className="fas fa-phone"></i>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={bookingData.phone}
                          onChange={handleInputChange}
                          placeholder="Enter your phone number"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="travelers">Number of Travelers</label>
                      <div className="input-content">
                        <i className="fas fa-users"></i>
                        <select
                          id="travelers"
                          name="travelers"
                          value={bookingData.travelers}
                          onChange={handleInputChange}
                          required
                        >
                          <option value="" disabled>Select Travelers</option>
                          <option value="1">1 Person</option>
                          <option value="2">2 People</option>
                          <option value="3">3 People</option>
                          <option value="4">4 People</option>
                          <option value="5+">5+ People</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="specialRequests">Special Requests</label>
                    <textarea
                      id="specialRequests"
                      name="specialRequests"
                      value={bookingData.specialRequests}
                      onChange={handleInputChange}
                      placeholder="Any special requirements or preferences..."
                      rows="4"
                    ></textarea>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="form-actions">
                  <button 
                    type="submit" 
                    className="submit-btn"
                    disabled={loading}
                  >
                    <i className="fas fa-paper-plane"></i>
                    {loading ? 'Submitting...' : 'Submit Booking Request'}
                  </button>
                </div>
              </form>
            </div>

            {/* Info Sidebar */}
            <div className="booking-info">
              <div className="info-card">
                <h3>Why Book With Us?</h3>
                <ul>
                  <li><i className="fas fa-check"></i> Personalized itineraries</li>
                  <li><i className="fas fa-check"></i> 24/7 customer support</li>
                  <li><i className="fas fa-check"></i> Best price guarantee</li>
                  <li><i className="fas fa-check"></i> Flexible cancellation</li>
                  <li><i className="fas fa-check"></i> Expert travel consultants</li>
                </ul>
              </div>

              <div className="info-card">
                <h3>Need Help?</h3>
                <p>Our travel experts are here to help you plan the perfect trip.</p>
                <div className="contact-info">
                  <p><i className="fas fa-phone"></i> +1 (555) 123-4567</p>
                  <p><i className="fas fa-envelope"></i> bookings@flyease.com</p>
                  <p><i className="fas fa-clock"></i> Mon-Fri: 9AM-6PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BookNow;