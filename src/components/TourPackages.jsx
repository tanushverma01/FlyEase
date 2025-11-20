import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; 
const TourPackages = () => {
        const navigate = useNavigate();
    const tourPackages = [
        {
            id: 1,
            image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            destination: 'Bali Paradise',
            description: 'Experience the magical beauty of Bali with pristine beaches, ancient temples, and vibrant culture. Perfect for relaxation and adventure.',
            price: 80000,
            currency: '₹',
            days: 7,
            nights: 6,
            maxPeople: 10
        },
        {
            id: 2,
            image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            destination: 'Swiss Alps Adventure',
            description: 'Breathtaking mountain views, crystal-clear lakes, and charming villages await you in the heart of Switzerland.',
            price: 115000,
            currency: '₹',
            days: 5,
            nights: 4,
            maxPeople: 8
        },
        {
            id: 3,
            image: 'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            destination: 'Thailand Islands',
            description: 'From the serene temples of Chiang Mai to the turquoise waters of Phuket, Thailand offers an unforgettable journey.',
            price: 96000,
            currency: '₹',
            days: 10,
            nights: 9,
            maxPeople: 12
        },
        {
            id: 4,
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSldwR7RTUYwMvYM1BYXLYavtdQbVkshb1JCg&s',
            destination: 'Vive La France',
            description: 'Experience a masterpiece: the art of the Louvre, the history of Notre-Dame, and the romance of the Eiffel Tower.',
            price: 105000,
            currency: '₹',
            days: 6,
            nights: 5,
            maxPeople: 15
        },
        {
            id: 5,
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrNfeVofuWaB0hx3LySSNOyr1ZIi3mJnDrfg&s',
            destination: 'Maldives Luxury',
            description: 'Ultimate tropical paradise with overwater bungalows, crystal-clear lagoons, and world-class diving experiences.',
            price: 165000,
            currency: '₹',
            days: 4,
            nights: 3,
            maxPeople: 6
        },
        {
            id: 6,
            image: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            destination: 'Bella Italia',
            description: 'Discover a tapestry of cultures and flavors, where breathtaking architecture meets Mediterranean charm.',
            price: 70000,
            currency: '₹',
            days: 8,
            nights: 7,
            maxPeople: 10
        },
        {
            id: 7,
            image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            destination: 'Japanese Heritage',
            description: 'Immerse in ancient traditions, cherry blossoms, and modern marvels in the Land of the Rising Sun.',
            price: 125000,
            currency: '₹',
            days: 9,
            nights: 8,
            maxPeople: 12
        },
        {
            id: 8,
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlY_KyFyNeihf2QTPbHL5hbjI-Gdpld0G3pA&s',
            destination: 'Greek Island Hopping',
            description: 'White-washed buildings, blue domes, and stunning sunsets in the magical Greek islands.',
            price: 88000,
            currency: '₹',
            days: 7,
            nights: 6,
            maxPeople: 10
        },
        {
            id: 9,
            image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            destination: 'Australian Outback',
            description: 'Explore the rugged beauty of the Outback, from Uluru to the Great Barrier Reef.',
            price: 142000,
            currency: '₹',
            days: 11,
            nights: 10,
            maxPeople: 8
        },
        {
            id: 10,
            image: 'https://images.unsplash.com/photo-1580651315530-69c8e0026377?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            destination: 'Dubai Extravaganza',
            description: 'Luxury shopping, ultramodern architecture, and a lively nightlife scene in this desert paradise.',
            price: 95000,
            currency: '₹',
            days: 5,
            nights: 4,
            maxPeople: 8
        },
        {
            id: 11,
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRw5bnoOkUwNUYHeQvSmo3m7iC4ZGUCKJRYYg&s',
            destination: 'Canadian Rockies',
            description: 'Majestic mountains, emerald lakes, and abundant wildlife in the heart of Canadian wilderness.',
            price: 135000,
            currency: '₹',
            days: 8,
            nights: 7,
            maxPeople: 10
        },
        {
            id: 12,
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShnZHqTQVt0p_KWdcFSL2tx5ssYDquviKqZA&s',
            destination: 'Egyptian Wonders',
            description: 'Walk in the footsteps of pharaohs and explore ancient pyramids and temples along the Nile.',
            price: 78000,
            currency: '₹',
            days: 7,
            nights: 6,
            maxPeople: 15
        }
    ];

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        const cards = document.querySelectorAll('.package-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'all 0.6s cubic-bezier(0.23, 1, 0.320, 1)';
            card.style.transitionDelay = `${(index % 3) * 0.1}s`;
            observer.observe(card);
        });

        return () => observer.disconnect();
    }, []);
    const handleCardClick = (pkgId) => {
        navigate(`/destination/${pkgId}`);
    };
    const handleBookNow = (e, pkgId) => {
        e.stopPropagation();
        window.location.href = 'BookNow.html';
    };

    return (
        <div className="packages-section">
            <div className="container">
                <div className="section-header">
                    <h1 className="section-title">Popular Tour Packages</h1>
                    <p className="section-subtitle">
                        Discover amazing destinations with our carefully curated travel packages. 
                        From exotic beaches to mountain adventures, find your perfect getaway.
                    </p>
                </div>

                <div className="packages-grid">
                    {tourPackages.map(pkg => (
                        <div 
                            key={pkg.id} 
                            className="package-card"
                            onClick={() => handleCardClick(pkg.id)}
                            style={{ cursor: 'pointer' }}
                        >
                            <img src={pkg.image} alt={pkg.destination} className="card-image" loading="lazy" />
                            <div className="card-content">
                                <h3 className="destination-name">{pkg.destination}</h3>
                                <p className="description">{pkg.description}</p>
                                <div className="package-meta">
                                    <div className="meta-item">
                                        <i className="fas fa-calendar-alt"></i>
                                        {pkg.days}D / {pkg.nights}N
                                    </div>
                                    <div className="meta-item">
                                        <i className="fas fa-users"></i>
                                        Max People: {pkg.maxPeople}
                                    </div>
                                </div>
                                <div className="price-section">
                                    <div className="price-details">
                                        <div className="price">
                                            {pkg.currency}{pkg.price.toLocaleString()}
                                        </div>
                                        <span className="price-label">per person</span>
                                    </div>
                                    <button 
                                        className="book-btn" 
                                        onClick={(e) => handleBookNow(e, pkg.id)}
                                    >
                                        <span>Book Now</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TourPackages;