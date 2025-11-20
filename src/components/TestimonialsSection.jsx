import React, { useState, useEffect } from 'react';
import './TestimonialsSection.css'; // ✅ Import CSS here

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      location: 'New York, USA',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=60&h=60&q=80',
      rating: 5,
      text: 'FlyEase made our honeymoon absolutely perfect! From booking to the actual trip, everything was seamless. The attention to detail and personalized service exceeded our expectations.',
      trip: 'Maldives Honeymoon Package'
    },
    {
      id: 2,
      name: 'Mike Chen',
      location: 'San Francisco, USA',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=60&h=60&q=80',
      rating: 5,
      text: 'Professional service and great value for money. They took care of everything and made our vacation stress-free. The tour guides were knowledgeable and friendly.',
      trip: 'Japan Cultural Tour'
    },
    {
      id: 3,
      name: 'Emily Davis',
      location: 'London, UK',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=60&h=60&q=80',
      rating: 5,
      text: 'Best travel agency ever! They helped us plan the perfect family vacation. Every detail was perfect, and the kids had an amazing time. Highly recommended!',
      trip: 'Bali Family Adventure'
    },
    {
      id: 4,
      name: 'David Rodriguez',
      location: 'Madrid, Spain',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=60&h=60&q=80',
      rating: 5,
      text: 'Amazing experience! The tour was well organized and our guide was incredibly knowledgeable. The destinations were breathtaking and the accommodations were top-notch.',
      trip: 'European Grand Tour'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const goToSlide = (index) => setCurrentSlide(index);
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="section-header">
          <h2>What Our Travelers Say</h2>
          <p>Real experiences from real travelers who chose FlyEase for their adventures</p>
        </div>

        <div className="testimonials-slider">
          <div className="testimonials-container">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`testimonial-slide ${index === currentSlide ? 'active' : ''}`}
                tabIndex={index === currentSlide ? 0 : -1} 
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${testimonials.length}`}
              >
                <div className="testimonial-content">
                  <div className="testimonial-text">
                    <div className="quote-icon">
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-10zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                      </svg>
                    </div>
                    <p>"{testimonial.text}"</p>
                    <div className="trip-info">
                      <span>{testimonial.trip}</span>
                    </div>
                  </div>
                  
                  <div className="testimonial-author">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="author-image"
                      onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/60x60/ecf9ff/012f4c?text=P" }}
                    />
                    <div className="author-info">
                      <h4>{testimonial.name}</h4>
                      <p>{testimonial.location}</p>
                      <div className="rating">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                          </svg>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="slider-controls">
            <button onClick={prevSlide} className="slider-btn prev-btn" aria-label="Previous testimonial">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
              </svg>
            </button>
            <button onClick={nextSlide} className="slider-btn next-btn" aria-label="Next testimonial">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
              </svg>
            </button>
          </div>

          <div className="slider-dots">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`dot ${index === currentSlide ? 'active' : ''}`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
