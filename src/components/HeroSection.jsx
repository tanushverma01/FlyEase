import React from 'react';

const HeroSection = ({ title, subtitle, backgroundImage }) => {
    const handleExploreClick = () => {
        document.getElementById('image-gallery').scrollIntoView({ 
            behavior: 'smooth' 
        });
    };

    return (
        <section className="hero-section" style={{ backgroundImage: `url(${backgroundImage})` }}>
            <div className="hero-overlay">
                <div className="container">
                    <div className="hero-content">
                        <h1 className="hero-title">{title}</h1>
                        <p className="hero-subtitle">{subtitle}</p>
                        <button className="explore-btn" onClick={handleExploreClick}>
                            Explore Destination
                            <i className="fas fa-arrow-down"></i>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;