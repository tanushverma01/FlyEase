import React, { useState } from 'react'
import './Contact.css'

const Contact = () => {
  const contactInfo = [
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
      ),
      title: 'Visit Our Office',
      details: ['SCO 123, Sector 17', 'Chandigarh, India', 'PIN: 160017'],
      action: 'Get Directions'
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
        </svg>
      ),
      title: 'Call Us',
      details: ['+91 172 4001234', '+91 172 4001235', 'Mon-Sat: 9AM-8PM'],
      action: 'Call Now'
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
        </svg>
      ),
      title: 'Email Us',
      details: ['info@flyease.com', 'support@flyease.com', 'We reply within 24 hours'],
      action: 'Send Email'
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      ),
      title: 'Emergency Support',
      details: ['+91 98765 43210', '24/7 Emergency Line', 'For urgent travel assistance'],
      action: 'Emergency Call'
    }
  ]

  const faqs = [
    {
      question: 'How do I book a trip with FlyEase?',
      answer: 'You can book a trip by filling out our booking form, calling us directly, or visiting our office. Our travel consultants will help you plan the perfect itinerary based on your preferences and budget.'
    },
    {
      question: 'What is included in your tour packages?',
      answer: 'Our tour packages typically include accommodation, transportation, guided tours, and some meals. Specific inclusions vary by package and are clearly listed in each tour description.'
    },
    {
      question: 'Can I customize my travel itinerary?',
      answer: 'Absolutely! We specialize in creating personalized travel experiences. Our consultants will work with you to customize your itinerary according to your interests, budget, and time constraints.'
    },
    {
      question: 'What is your cancellation policy?',
      answer: 'Our cancellation policy varies depending on the type of booking and timing. Generally, cancellations made 30+ days in advance receive full refunds, while later cancellations may incur fees. Please check specific terms for your booking.'
    },
    {
      question: 'Do you provide travel insurance?',
      answer: 'Yes, we highly recommend travel insurance and can help you choose the right coverage for your trip. We work with reputable insurance providers to offer comprehensive protection.'
    },
    {
      question: 'What documents do I need for international travel?',
      answer: 'Requirements vary by destination, but typically include a valid passport, visa (if required), and vaccination certificates. We provide detailed documentation checklists for all our international packages.'
    }
  ]

  const [openFaq, setOpenFaq] = useState(null)

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleContactChange = (e) => {
    const { name, value } = e.target
    setContactForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleContactSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      alert('Message sent successfully! We will get back to you soon.')
      setContactForm({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      })
    } catch (error) {
      alert('Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="hero-background">
          <img 
            src="https://plus.unsplash.com/premium_photo-1675842663249-a8b70103dbaa?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y29udGFjdCUyMHVzfGVufDB8fDB8fHww&fm=jpg&q=60&w=3000" 
            alt="Contact us"
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>
        
        <div className="container">
          <div className="hero-content text-center">
            <h1>Get In Touch</h1>
            <p>Ready to start your next adventure? We're here to help you plan the perfect trip</p>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="section contact-info-section">
        <div className="container">
          <div className="section-header text-center">
            <h2>How to Reach Us</h2>
            <p>Multiple ways to connect with our travel experts</p>
          </div>
          
          <div className="contact-info-grid">
            {contactInfo.map((info, index) => (
              <div key={index} className="contact-info-card">
                <div className="contact-icon">
                  {info.icon}
                </div>
                <h3>{info.title}</h3>
                <div className="contact-details">
                  {info.details.map((detail, idx) => (
                    <p key={idx}>{detail}</p>
                  ))}
                </div>
                <button className="contact-action-btn">
                  {info.action}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="section contact-form-section">
        <div className="container">
          <div className="section-header text-center">
            <h2>Send Us a Message</h2>
            <p>Have a question or need assistance? We'd love to hear from you</p>
          </div>
          
          <div className="contact-form-container">
            <form onSubmit={handleContactSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-col">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={contactForm.name}
                      onChange={handleContactChange}
                      className="form-input"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                </div>
                
                <div className="form-col">
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={contactForm.email}
                      onChange={handleContactChange}
                      className="form-input"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-col">
                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={contactForm.phone}
                      onChange={handleContactChange}
                      className="form-input"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>
                
                <div className="form-col">
                  <div className="form-group">
                    <label htmlFor="subject" className="form-label">Subject *</label>
                    <select
                      id="subject"
                      name="subject"
                      value={contactForm.subject}
                      onChange={handleContactChange}
                      className="form-select"
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="booking">Booking Assistance</option>
                      <option value="support">Customer Support</option>
                      <option value="feedback">Feedback</option>
                      <option value="partnership">Partnership</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={contactForm.message}
                  onChange={handleContactChange}
                  className="form-textarea"
                  placeholder="Tell us how we can help you..."
                  rows="6"
                  required
                />
              </div>

              <button 
                type="submit" 
                className="btn btn-primary contact-submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <div className="spinner"></div>
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section faq-section">
        <div className="container">
          <div className="section-header text-center">
            <h2>Frequently Asked Questions</h2>
            <p>Find answers to common questions about our services</p>
          </div>
          
          <div className="faq-container">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item">
                <button 
                  className={`faq-question ${openFaq === index ? 'active' : ''}`}
                  onClick={() => toggleFaq(index)}
                >
                  <span>{faq.question}</span>
                  <svg 
                    width="24" 
                    height="24" 
                    viewBox="0 0 24 24" 
                    fill="currentColor"
                    className={`faq-icon ${openFaq === index ? 'rotated' : ''}`}
                  >
                    <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
                  </svg>
                </button>
                <div className={`faq-answer ${openFaq === index ? 'open' : ''}`}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section map-section">
        <div className="container">
          <div className="section-header text-center">
            <h2>Visit Our Office</h2>
            <p>Come meet our team in person for personalized travel planning</p>
          </div>
          
          <div className="map-container">
            <div className="map-placeholder">
              <div className="map-content">
                <div className="map-icon">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                </div>
                <h3>FlyEase Travel Office</h3>
                <p>SCO 123, Sector 17<br />Chandigarh, India 160017</p>
                <div className="office-hours">
                  <h4>Office Hours</h4>
                  <p>Monday - Saturday: 9:00 AM - 8:00 PM<br />Sunday: 10:00 AM - 6:00 PM</p>
                </div>
                <button className="btn btn-primary">Get Directions</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-content text-center">
            <h2>Ready to Plan Your Dream Trip?</h2>
            <p>Our travel experts are standing by to help you create unforgettable memories</p>
            <div className="cta-buttons">
              <a href="tel:+911724001234" className="btn btn-primary btn-lg">
                Call Now
              </a>
              <a href="#contact-form" className="btn btn-secondary btn-lg">
                Send Message
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact