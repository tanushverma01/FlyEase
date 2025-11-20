import React from 'react'
import { Link } from 'react-router-dom';
import './About.css'

const About = () => {
  const teamMembers = [
    {
      id: 1,
      name: 'Sarah Johnson',
      position: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300',
      bio: 'With over 15 years in the travel industry, Sarah founded FlyEase to make travel accessible and memorable for everyone.',
      specialties: ['Luxury Travel', 'Adventure Tours', 'Cultural Experiences']
    },
    {
      id: 2,
      name: 'Michael Chen',
      position: 'Head of Operations',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300',
      bio: 'Michael ensures every trip runs smoothly with his expertise in logistics and customer service excellence.',
      specialties: ['Operations Management', 'Customer Service', 'Quality Assurance']
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      position: 'Travel Consultant',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300',
      bio: 'Emily specializes in creating personalized itineraries that match each traveler\'s unique preferences and dreams.',
      specialties: ['Custom Itineraries', 'Family Travel', 'Honeymoon Planning']
    },
    {
      id: 4,
      name: 'David Thompson',
      position: 'Adventure Guide',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300',
      bio: 'David leads our adventure tours with his extensive knowledge of outdoor activities and safety protocols.',
      specialties: ['Adventure Travel', 'Trekking', 'Wildlife Tours']
    }
  ]

  const values = [
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ),
      title: 'Excellence',
      description: 'We strive for excellence in every aspect of our service, from planning to execution.'
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 1L3 5V11C3 16.55 6.84 21.74 12 23C17.16 21.74 21 16.55 21 11V5L12 1M10 17L6 13L7.41 11.59L10 14.17L16.59 7.58L18 9L10 17Z"/>
        </svg>
      ),
      title: 'Trust',
      description: 'Building lasting relationships through transparency, reliability, and honest communication.'
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      ),
      title: 'Innovation',
      description: 'Continuously improving our services with new technologies and creative solutions.'
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
      ),
      title: 'Sustainability',
      description: 'Committed to responsible tourism that preserves destinations for future generations.'
    }
  ]

  const achievements = [
    { number: '15+', label: 'Years of Experience' },
    { number: '6,000+', label: 'Happy Travelers' },
    { number: '25+', label: 'Destinations Covered' },
    { number: '98%', label: 'Customer Satisfaction' },
    { number: '24/7', label: 'Customer Support' },
    { number: '60+', label: 'Tour Packages' }
  ]

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-background">
          <img 
            src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920" 
            alt="About FlyEase"
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>
        
        <div className="container">
          <div className="hero-content text-center">
            <h1>About FlyEase</h1>
            <p>Your trusted travel partner for unforgettable adventures around the world</p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section story-section">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2>Our Story</h2>
              <p>
                Founded in 2008, FlyEase began as a small travel agency with a big dream: 
                to make extraordinary travel experiences accessible to everyone. What started 
                as a passion project by travel enthusiasts has grown into a trusted name in 
                the travel industry.
              </p>
              <p>
                Over the years, we've helped thousands of travelers discover new cultures, 
                create lasting memories, and explore the beauty of our world. Our commitment 
                to personalized service and attention to detail has made us a preferred choice 
                for travelers seeking authentic and meaningful experiences.
              </p>
              <p>
                Today, we continue to innovate and expand our offerings while staying true 
                to our core values of excellence, trust, and sustainability. Every journey 
                we plan is crafted with care, ensuring that your travel dreams become reality.
              </p>
            </div>
            
            <div className="story-image">
              <img 
                src="https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?w=600" 
                alt="Our journey"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section values-section">
        <div className="container">
          <div className="section-header text-center">
            <h2>Our Values</h2>
            <p>The principles that guide everything we do</p>
          </div>
          
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">
                  {value.icon}
                </div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section team-section">
        <div className="container">
          <div className="section-header text-center">
            <h2>Meet Our Team</h2>
            <p>The passionate professionals behind your perfect travel experience</p>
          </div>
          
          <div className="team-grid">
            {teamMembers.map((member) => (
              <div key={member.id} className="team-card">
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <p className="team-position">{member.position}</p>
                  <p className="team-bio">{member.bio}</p>
                  <div className="team-specialties">
                    {member.specialties.map((specialty, index) => (
                      <span key={index} className="specialty-tag">
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="section achievements-section">
        <div className="container">
          <div className="section-header text-center">
            <h2>Our Achievements</h2>
            <p>Numbers that reflect our commitment to excellence</p>
          </div>
          
          <div className="achievements-grid">
            {achievements.map((achievement, index) => (
              <div key={index} className="achievement-card">
                <div className="achievement-number">{achievement.number}</div>
                <div className="achievement-label">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section mission-section">
        <div className="container">
          <div className="mission-content">
            <div className="mission-text">
              <h2>Our Mission</h2>
              <p>
                To inspire and enable people to explore the world by providing exceptional 
                travel experiences that create lasting memories, foster cultural understanding, 
                and contribute to sustainable tourism practices.
              </p>
              
              <h3>What We Believe</h3>
              <ul className="belief-list">
                <li>Travel has the power to transform lives and broaden perspectives</li>
                <li>Every traveler deserves personalized attention and care</li>
                <li>Sustainable tourism benefits both travelers and destinations</li>
                <li>Cultural exchange enriches both visitors and local communities</li>
                <li>Quality service should be accessible to all types of travelers</li>
              </ul>
            </div>
            
            <div className="mission-stats">
              <div className="stat-card">
                <h3>15+ Years</h3>
                <p>Of travel expertise and industry knowledge</p>
              </div>
              <div className="stat-card">
                <h3>50+ Countries</h3>
                <p>Destinations we've explored and recommend</p>
              </div>
              <div className="stat-card">
                <h3>24/7 Support</h3>
                <p>Always here when you need us most</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-content text-center">
            <h2>Ready to Plan Your Next Adventure?</h2>
            <p>Contact our travel specialists today for a personalized itinerary.</p>
            <div className="cta-buttons">
              <Link to="/destinations" className="btn btn-primary btn-lg">Explore Packages</Link>
              <Link to="/contact" className="btn btn-secondary btn-lg">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About