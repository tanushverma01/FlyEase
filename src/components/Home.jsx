import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  
  // Hero Section
  const heroImage = "https://images.pexels.com/photos/346286/panorama-miami-florida-water-346286.jpeg?cs=srgb&dl=pexels-pixabay-346286.jpg&fm=jpg";

  // Search Form State
  const [searchData, setSearchData] = useState({
    destination: "",
    duration: "",
    price: "",
  });

  const destinationIdMap = {
    "Bali": "1",
    "Swiss Alps Adventure": "2",
    "Thailand Islands": "3",
    "Vive La France": "4",
    "Maldives Luxury": "5",
    "Bella Italia": "6",
    "Japanese Heritage": "7",
    "Greek Island Hopping": "8",
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchData({ ...searchData, [name]: value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const selectedDestination = searchData.destination;
    const destinationId = destinationIdMap[selectedDestination];

    if (destinationId) {
      navigate(`/destination/${destinationId}`);
    } else {
      alert(`No route defined for ${selectedDestination}. Please select a valid destination.`);
    }
  };

  // Destinations data
  const destinations = [
    {
      id: 1,
      name: 'Bali, Indonesia',
      price: 'From ₹80,000',
      image: 'https://media.istockphoto.com/id/518355150/photo/ulun-danu-bratan-temple-at-sunrise-bali-indonesia.jpg?b=1&s=612x612&w=0&k=20&c=i11DAAgjrAOzfcO7voVnz87QSZakahbltd-YzH9jQRQ='
    },
    {
      id: 2,
      name: 'Thailand',
      price: 'From ₹90,000',
      image: 'https://images.pexels.com/photos/176400/pexels-photo-176400.jpeg?cs=srgb&dl=pexels-miroalt-176400.jpg&fm=jpg'
    },
    {
      id: 3,
      name: 'Maldives',
      price: 'From ₹70,000',
      image: 'https://images.pexels.com/photos/3601426/pexels-photo-3601426.jpeg?cs=srgb&dl=pexels-asadphoto-3601426.jpg&fm=jpg'
    },
    {
      id: 4,
      name: 'France',
      price: 'From ₹1,05,000',
      image: 'https://cdn.pixabay.com/video/2024/03/08/203403-921381908_tiny.jpg'
    },
    {
      id: 5,
      name: 'Switzerland',
      price: 'From ₹1,15,000',
      image: 'https://images.pexels.com/photos/6064571/pexels-photo-6064571.jpeg?cs=srgb&dl=pexels-cannontaler-6064571.jpg&fm=jpg'
    },
    {
      id: 6,
      name: 'Dubai, UAE',
      price: 'From ₹65,000',
      image: 'https://images.pexels.com/photos/33606674/pexels-photo-33606674.jpeg?cs=srgb&dl=pexels-lloyd-2155163292-33606674.jpg&fm=jpg'
    }
  ];

  // Why Choose Us section state and refs
  const [counters, setCounters] = useState({
    experience: 0,
    customers: 0,
    destinations: 0,
    support: 24,
  });
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef(null);

  const targetValues = {
    experience: 15,
    customers: 10000,
    destinations: 50,
    support: 24,
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            animateCounters();
          }
        });
      },
      { threshold: 0.6 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateCounters = () => {
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    Object.keys(targetValues).forEach((key) => {
      const target = targetValues[key];
      const increment = target / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setCounters((prev) => ({ ...prev, [key]: target }));
          clearInterval(timer);
        } else {
          setCounters((prev) => ({ ...prev, [key]: Math.floor(current) }));
        }
      }, stepDuration);
    });
  };

  const handleDestinationClick = (destination) => {
    alert(`Exploring ${destination}...`);
  };

  // Search Form Component
  const SearchForm = () => (
    <div className="search-form-wrapper">
      <form className="search-form" onSubmit={handleSearch}>
        <div className="form-group custom-select">
          <div className="input-content">
            <i className="fas fa-map-marker-alt"></i>
            <select
              name="destination"
              value={searchData.destination}
              onChange={handleInputChange}
              required
            >
              <option value="" disabled>Destination</option>
              <option value="Bali">Bali</option>
              <option value="Swiss Alps Adventure">Switzerland</option>
              <option value="Thailand Islands">Thailand</option>
              <option value="Vive La France">France</option>
              <option value="Maldives Luxury">Maldives</option>
              <option value="Bella Italia">Italy</option>
              <option value="Japanese Heritage">Japan</option>
              <option value="Greek Island Hopping">Greece</option>
            </select>
          </div>
        </div>

        <div className="form-group custom-select">
          <div className="input-content">
            <i className="fas fa-clock"></i>
            <select
              name="duration"
              value={searchData.duration}
              onChange={handleInputChange}
              required
            >
              <option value="" disabled>Duration</option>
              <option value="3 days">3 days</option>
              <option value="5 days">5 days</option>
              <option value="7 days">7 days</option>
              <option value="10 days">10 days</option>
              <option value="14 days">14 days</option>
              <option value="21 days">21 days</option>
            </select>
          </div>
        </div>

        <div className="form-group custom-select">
          <div className="input-content">
            <i className="fas fa-dollar-sign"></i>
            <select
              name="price"
              value={searchData.price}
              onChange={handleInputChange}
              required
            >
              <option value="" disabled>Price</option>
              <option value="₹20000+">₹20k+</option>
              <option value="₹30000+">₹30k+</option>
              <option value="₹50000+">₹50k+</option>
              <option value="₹80000+">₹80k+</option>
              <option value="₹100000+">₹100k+</option>
              <option value="₹120000+">₹120k+</option>
              <option value="₹150000+">₹150k+</option>
            </select>
          </div>
        </div>

        <button type="submit" className="search-btn">Search</button>
      </form>
    </div>
  );

  return (
    <div className="home-component">
      {/* Hero Slider Section */}
      <section className="hero-section">
        {/* Single Hero Image */}
        <div 
          className="hero-image"
          style={{ backgroundImage: `url(${heroImage})` }}
        ></div>

        {/* Hero Content */}
        <div className="hero-content-container">
          <div className="hero-content">
            <p>Get unforgettable pleasure with us</p>
            <h1>Explore The Beauty Of</h1>
            <h1>Whole World</h1>
            <SearchForm />
          </div>
        </div>
      </section>

      {/* Homepage Body Content */}
      <div className="homepage-body">
        {/* About Section */}
        <section className="about-section">
          <div className="container">
            <div className="about-content">
              <span className="section-subtitle">About Us</span>
              <h2>We Make Your Travel Dreams Come True</h2>
              <p>
                At <strong>BlueSky Travels</strong>, we turn your travel dreams into reality. 
                With over 15 years of experience, we craft unforgettable journeys filled with comfort, adventure, and joy.
              </p>
              <p>
                From romantic escapes to family vacations — our experts ensure every trip is smooth, personalized, and truly memorable.
              </p>

              <div className="about-features">
                <div className="feature">
                  <i className="fas fa-globe-americas"></i>
                  <span>Worldwide Destinations</span>
                </div>
                <div className="feature">
                  <i className="fas fa-user-tie"></i>
                  <span>Professional Tour Guides</span>
                </div>
                <div className="feature">
                  <i className="fas fa-tags"></i>
                  <span>Affordable Pricing Packages</span>
                </div>
                <div className="feature">
                  <i className="fas fa-headset"></i>
                  <span>24/7 Customer Support</span>
                </div>
              </div>

              <button className="learn-more-btn">Learn More</button>
            </div>
          </div>
        </section>

        {/* Destinations Section */}
        <section className="destinations-section">
          <div className="container">
            <div className="section-header">
              <span className="section-subtitle">Popular Destinations</span>
              <h2>Top Travel Destinations</h2>
              <p>Explore the world's most sought-after travel destinations</p>
            </div>
            <div className="destinations-grid">
              {destinations.map((destination) => (
                <div 
                  key={destination.id} 
                  className="destination-card"
                  onClick={() => handleDestinationClick(destination.name)}
                >
                  <div className="destination-image">
                    <img src={destination.image} alt={destination.name} />
                    <div className="destination-overlay">
                      <div className="destination-info">
                        <h3>{destination.name}</h3>
                        <span className="price">{destination.price}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="why-choose-section" ref={sectionRef}>
          <div className="container">
            <div className="why-choose-inner">
              <div className="why-text">
                <span className="section-subtitle">Why Choose Us</span>
                <h2>We Make Your Travel Dreams Come True</h2>
                <p>
                  With years of experience and thousands of satisfied customers, we
                  are your trusted travel partner.
                </p>
              </div>

              <div className="stats-boxes">
                <div className="stat-box">
                  <h3>{counters.experience}+</h3>
                  <p>Years Experience</p>
                </div>
                <div className="stat-box">
                  <h3>{counters.customers.toLocaleString()}+</h3>
                  <p>Happy Customers</p>
                </div>
                <div className="stat-box">
                  <h3>{counters.destinations}+</h3>
                  <p>Destinations</p>
                </div>
                <div className="stat-box">
                  <h3>{counters.support}/7</h3>
                  <p>Support</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;