import React from 'react'
import Home from '../components/Home' // Import from components folder
import TestimonialsSection from '../components/TestimonialsSection'
import NewsletterSection from '../components/NewsletterSection'

const HomePage = () => {
  return (
    <div className="home-page">
      <Home />
      <TestimonialsSection />
      <NewsletterSection />
    </div>
  )
}

export default HomePage