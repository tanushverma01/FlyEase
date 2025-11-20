import React, { useState } from 'react';

const ContentTabs = ({ overview, highlights, travelTips, bestTime }) => {
    const [activeTab, setActiveTab] = useState('overview');

    const tabs = [
        { id: 'overview', label: 'Overview', icon: 'fas fa-info-circle' },
        { id: 'highlights', label: 'Highlights', icon: 'fas fa-star' },
        { id: 'travelTips', label: 'Travel Tips', icon: 'fas fa-lightbulb' },
        { id: 'bestTime', label: 'Best Time', icon: 'fas fa-calendar-alt' }
    ];

    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, i) => (
            <i 
                key={i} 
                className={`fas fa-star ${i < rating ? 'active' : ''}`}
            ></i>
        ));
    };

    return (
        <section className="content-section">
            <div className="container">
                {/* Tab Navigation */}
                <div className="tab-navigation">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            <i className={tab.icon}></i>
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                <div className="tab-content">
                    {/* Overview Tab */}
                    {activeTab === 'overview' && (
                        <div className="tab-panel active">
                            <div className="content-grid">
                                <div className="content-main">
                                    <h3>About {overview.quickFacts.country}</h3>
                                    <p>{overview.description}</p>
                                </div>
<div className="content-sidebar">
    <div className="quick-facts">
        <h4>Quick Facts</h4>
        <div className="fact-item">
            <i className="fas fa-globe"></i>
            <span><strong>Country:</strong> {overview.quickFacts.country}</span>
        </div>
        <div className="fact-item">
            <i className="fas fa-language"></i>
            <span><strong>Language:</strong> {overview.quickFacts.language}</span>
        </div>
        <div className="fact-item">
            <i className="fas fa-money-bill"></i>
            <span><strong>Currency:</strong> {overview.quickFacts.currency}</span>
        </div>
        <div className="fact-item">
            <i className="fas fa-clock"></i>
            <span><strong>Time Zone:</strong> {overview.quickFacts.timeZone}</span>
        </div>
        <div className="fact-item">
            <i className="fas fa-heart"></i>
            <span><strong>Best For:</strong> {overview.quickFacts.bestFor}</span>
        </div>
    </div>
    
    {/* MOVE THIS OUTSIDE THE quick-facts div and fix the comment */}
    <div className="package-booking-info">
        <h4>Package Details</h4>
        <div className="package-meta">
            <div className="meta-item">
                <i className="fas fa-calendar"></i>
                <span>{overview.packageInfo.days} Days / {overview.packageInfo.nights} Nights</span>
            </div>
            <div className="meta-item">
                <i className="fas fa-users"></i>
                <span>Max {overview.packageInfo.maxPeople} People</span>
            </div>
            <div className="meta-item">
                <i className="fas fa-tag"></i>
                <span>Price: {overview.packageInfo.currency}{overview.packageInfo.price.toLocaleString()}</span>
            </div>
        </div>
        <button className="book-now-main-btn" onClick={() => window.location.href = 'BookNow.html'}>
            Book This Package
        </button>
    </div>
</div>
                            </div>
                        </div>
                    )}

                    {/* Highlights Tab */}
                    {activeTab === 'highlights' && (
                        <div className="tab-panel active">
                            <div className="highlights-grid">
                                {highlights.map((highlight, index) => (
                                    <div key={index} className="highlight-card">
                                        <div className="highlight-icon">
                                            <i className={highlight.icon}></i>
                                        </div>
                                        <h4>{highlight.title}</h4>
                                        <p>{highlight.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Travel Tips Tab */}
                    {activeTab === 'travelTips' && (
                        <div className="tab-panel active">
                            <div className="tips-grid">
                                {travelTips.map((tip, index) => (
                                    <div key={index} className="tip-card">
                                        <div className="tip-icon">
                                            <i className={tip.icon}></i>
                                        </div>
                                        <div className="tip-content">
                                            <h4>{tip.title}</h4>
                                            <p>{tip.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Best Time Tab */}
                    {activeTab === 'bestTime' && (
                        <div className="tab-panel active">
                            <div className="season-cards">
                                {bestTime.map((season, index) => (
                                    <div key={index} className="season-card">
                                        <div className="season-header">
                                            <h4>{season.season}</h4>
                                            <div className="season-rating">
                                                {renderStars(season.rating)}
                                            </div>
                                        </div>
                                        <div className="season-period">{season.period}</div>
                                        <p>{season.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default ContentTabs;