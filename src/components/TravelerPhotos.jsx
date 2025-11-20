import React, { useEffect } from 'react';

const TravelerPhotos = () => {
    const travelerPhotos = [
        {
            id: 1,
            image: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=800',
            traveler: {
                name: 'Emma Thompson',
                avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100',
                location: 'New York'
            },
            likes: 342,
            comments: 28
        },
        {
            id: 2,
            image: 'https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=800',
            traveler: {
                name: 'James Wilson',
                avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100',
                location: 'London'
            },
            likes: 528,
            comments: 45
        },
        {
            id: 3,
            image: 'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=800',
            traveler: {
                name: 'Sofia Rodriguez',
                avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
                location: 'Madrid'
            },
            likes: 419,
            comments: 33
        },
        {
            id: 4,
            image: 'https://images.pexels.com/photos/1371360/pexels-photo-1371360.jpeg?auto=compress&cs=tinysrgb&w=800',
            traveler: {
                name: 'Alex Chen',
                avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=100',
                location: 'Singapore'
            },
            likes: 276,
            comments: 19
        },
        {
            id: 5,
            image: 'https://images.pexels.com/photos/1209978/pexels-photo-1209978.jpeg?auto=compress&cs=tinysrgb&w=800',
            traveler: {
                name: 'Maya Patel',
                avatar: 'https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=100',
                location: 'Mumbai'
            },
            likes: 634,
            comments: 52
        },
        {
            id: 6,
            image: 'https://images.pexels.com/photos/1525041/pexels-photo-1525041.jpeg?auto=compress&cs=tinysrgb&w=800',
            traveler: {
                name: 'Lucas Anderson',
                avatar: 'https://images.pexels.com/photos/432059/pexels-photo-432059.jpeg?auto=compress&cs=tinysrgb&w=100',
                location: 'Sydney'
            },
            likes: 387,
            comments: 24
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

        const cards = document.querySelectorAll('.photo-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'all 0.6s cubic-bezier(0.23, 1, 0.320, 1)';
            card.style.transitionDelay = `${(index % 3) * 0.1}s`;
            observer.observe(card);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <div className="photos-section">
            <div className="container">
                <div className="section-header">
                    <p className="section-subtitle-upper">PHOTO GALLERY</p>
                    <h1 className="section-title">Photos From Travelers</h1>
                    <p className="section-subtitle">
                        Imagine a world painted with vibrant hues, captured not by professional lenses, 
                        but by the eyes of passionate explorers. Browse through the gallery and let your imagination take flight.
                    </p>
                </div>

                <div className="photos-grid">
                    {travelerPhotos.map(photo => (
                        <div key={photo.id} className="photo-card">
                            <img src={photo.image} alt={photo.traveler.name} className="photo-image" loading="lazy" />
                            <div className="photo-info">
                                <div className="traveler-info">
                                    <img src={photo.traveler.avatar} alt={photo.traveler.name} className="traveler-avatar" loading="lazy" />
                                    <div>
                                        <div className="traveler-name">{photo.traveler.name}</div>
                                        <div className="traveler-location">{photo.traveler.location}</div>
                                    </div>
                                </div>
                                <div className="photo-stats">
                                    <div className="stat">
                                        <i className="fas fa-heart"></i>
                                        {photo.likes}
                                    </div>
                                    <div className="stat">
                                        <i className="fas fa-comment"></i>
                                        {photo.comments}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TravelerPhotos;