import React, { useState } from 'react';

const ImageGallery = ({ images }) => {
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [currentImage, setCurrentImage] = useState(0);

    const openLightbox = (index) => {
        setCurrentImage(index);
        setLightboxOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        setLightboxOpen(false);
        document.body.style.overflow = 'auto';
    };

    const nextImage = () => {
        setCurrentImage((prev) => (prev + 1) % images.length);
    };

    const prevImage = () => {
        setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <section id="image-gallery" className="image-gallery">
            <div className="container">
                <div className="section-header">
                    <h2>Gallery</h2>
                    <p>Discover the beauty through our lens</p>
                </div>
                
                <div className="gallery-grid">
                    {images.map((image, index) => (
                        <div 
                            key={index} 
                            className="gallery-item"
                            onClick={() => openLightbox(index)}
                        >
                            <img 
                                src={image} 
                                alt={`${index + 1}`}
                                loading="lazy"
                            />
                            <div className="gallery-overlay">
                                <i className="fas fa-search-plus"></i>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            {lightboxOpen && (
                <div className="lightbox" onClick={closeLightbox}>
                    <button className="lightbox-close" onClick={closeLightbox}>
                        <i className="fas fa-times"></i>
                    </button>
                    <button className="lightbox-nav lightbox-prev" onClick={(e) => { e.stopPropagation(); prevImage(); }}>
                        <i className="fas fa-chevron-left"></i>
                    </button>
                    <button className="lightbox-nav lightbox-next" onClick={(e) => { e.stopPropagation(); nextImage(); }}>
                        <i className="fas fa-chevron-right"></i>
                    </button>
                    <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                        <img src={images[currentImage]} alt={`${currentImage + 1}`} />
                    </div>
                </div>
            )}
        </section>
    );
};

export default ImageGallery;