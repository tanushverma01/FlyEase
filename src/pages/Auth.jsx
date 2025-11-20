import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Auth.css';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    agreeToTerms: false
  });
  const [loading, setLoading] = useState(false);

  // Background slideshow effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 5);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      if (isLogin) {
        // Handle login
        const response = await fetch('http://localhost:3001/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password
          })
        });

        const data = await response.json();
        
        if (response.ok) {
          alert('Login successful! Welcome back to FlyEase!');
          console.log('User data:', data.user);
          // You can store user data in context or localStorage here
        } else {
          alert(data.error || 'Login failed!');
        }
      } else {
        // Handle registration
        if (formData.password !== formData.confirmPassword) {
          alert('Passwords do not match!');
          setLoading(false);
          return;
        }
        if (!formData.agreeToTerms) {
          alert('Please agree to the terms and conditions!');
          setLoading(false);
          return;
        }

        const response = await fetch('http://localhost:3001/sign_up', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            password: formData.password,
            phone: formData.phone,
            agreeToTerms: formData.agreeToTerms
          })
        });

        const data = await response.json();
        
        if (response.ok) {
          alert('Registration successful! Welcome to FlyEase!');
          // Reset form after successful registration
          setFormData({
            firstName: '',
            lastName: '',
            email: '',
            password: '',
            confirmPassword: '',
            phone: '',
            agreeToTerms: false
          });
        } else {
          alert(data.error || 'Registration failed!');
        }
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    // Reset form data when switching modes
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      phone: '',
      agreeToTerms: false
    });
  };

  return (
    <div className="auth-page">
      {/* Hero Section */}
      <section className="auth-hero">
        <div className="hero-background">
          <div className="background-slideshow">
            <div className={`slide ${currentSlide === 0 ? 'active' : ''}`}>
              <img 
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
                alt="Mountain Adventure"
                className="hero-image"
              />
            </div>
            <div className={`slide ${currentSlide === 1 ? 'active' : ''}`}>
              <img 
                src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
                alt="Tropical Beach"
                className="hero-image"
              />
            </div>
            <div className={`slide ${currentSlide === 2 ? 'active' : ''}`}>
              <img 
                src="https://images.unsplash.com/photo-1502602898536-47ad22581b52?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
                alt="European City"
                className="hero-image"
              />
            </div>
            <div className={`slide ${currentSlide === 3 ? 'active' : ''}`}>
              <img 
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
                alt="Desert Landscape"
                className="hero-image"
              />
            </div>
            <div className={`slide ${currentSlide === 4 ? 'active' : ''}`}>
              <img 
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
                alt="Forest Adventure"
                className="hero-image"
              />
            </div>
          </div>
          <div className="hero-overlay"></div>
        </div>
        
        <div className="container">
          <div className="hero-content text-center">
            <h1>{isLogin ? 'Welcome Back' : 'Join FlyEase'}</h1>
            <p>{isLogin ? 'Sign in to your account to continue your journey' : 'Create your account and start exploring the world'}</p>
          </div>
        </div>
      </section>

      {/* Auth Section */}
      <section className="section auth-section">
        <div className="auth-container">
          <div className="auth-form-container">
            <div className="auth-header">
              <div className="auth-tabs">
                <button 
                  className={`tab-btn ${isLogin ? 'active' : ''}`}
                  onClick={() => setIsLogin(true)}
                >
                  <i className="fas fa-sign-in-alt"></i>
                  Sign In
                </button>
                <button 
                  className={`tab-btn ${!isLogin ? 'active' : ''}`}
                  onClick={() => setIsLogin(false)}
                >
                  <i className="fas fa-user-plus"></i>
                  Sign Up
                </button>
              </div>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName">First Name</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required={!isLogin}
                      placeholder="Enter your first name"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="lastName">Last Name</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required={!isLogin}
                      placeholder="Enter your last name"
                    />
                  </div>
                </div>
              )}

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your email address"
                />
              </div>

              {!isLogin && (
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required={!isLogin}
                    placeholder="Enter your phone number"
                  />
                </div>
              )}

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your password"
                />
              </div>

              {!isLogin && (
                <div className="form-group">
                  <label htmlFor="confirmPassword">Confirm Password</label>
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    required={!isLogin}
                    placeholder="Confirm your password"
                  />
                </div>
              )}

              {!isLogin && (
                <div className="form-group checkbox-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="agreeToTerms"
                      checked={formData.agreeToTerms}
                      onChange={handleInputChange}
                      required={!isLogin}
                    />
                    <span className="checkmark"></span>
                    I agree to the <Link to="/terms">Terms and Conditions</Link> and <Link to="/privacy">Privacy Policy</Link>
                  </label>
                </div>
              )}

              <button 
                type="submit" 
                className="btn btn-primary btn-lg auth-submit-btn"
                disabled={loading}
              >
                <i className={`fas ${isLogin ? 'fa-sign-in-alt' : 'fa-user-plus'}`}></i>
                {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')}
              </button>

              {isLogin && (
                <div className="auth-options">
                  <Link to="/forgot-password" className="forgot-password">
                    Forgot your password?
                  </Link>
                </div>
              )}
            </form>

            <div className="auth-divider">
              <span>or</span>
            </div>

            <div className="social-auth">
              <button className="social-btn google-btn">
                <i className="fab fa-google"></i>
                Continue with Google
              </button>
              <button className="social-btn facebook-btn">
                <i className="fab fa-facebook-f"></i>
                Continue with Facebook
              </button>
            </div>

            <div className="auth-footer">
              <p>
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button type="button" onClick={toggleMode} className="toggle-mode">
                  {isLogin ? 'Sign Up' : 'Sign In'}
                </button>
              </p>
            </div>
          </div>

          <div className="auth-benefits">
            <div className="benefit-card">
              <div className="benefit-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h4>Secure & Safe</h4>
              <p>Your personal information is protected with bank-level security.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <i className="fas fa-bolt"></i>
              </div>
              <h4>Quick Booking</h4>
              <p>Save your preferences for faster bookings and personalized recommendations.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <i className="fas fa-gift"></i>
              </div>
              <h4>Exclusive Deals</h4>
              <p>Get access to member-only discounts and special travel offers.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Auth;