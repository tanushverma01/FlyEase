import React, { useState } from 'react'
import './NewsletterSection.css'

const NewsletterSection = () => {
  const [email, setEmail] = useState('')

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!email.trim()) {
      alert('Please enter your email address')
      return
    }

    if (!validateEmail(email)) {
      alert('Please enter a valid email address')
      return
    }

    alert('Thank you for subscribing to our newsletter!')
    setEmail('')
  }

  return (
    <section className="newsletter-section">
      <div className="container">
        <div className="newsletter-content">
          <div className="newsletter-text">
            <h2>Subscribe To Our Newsletter</h2>
            <p>Get the latest travel deals and destination updates delivered to your inbox</p>
          </div>
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <input 
              type="email" 
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="newsletter-btn">Subscribe</button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default NewsletterSection
