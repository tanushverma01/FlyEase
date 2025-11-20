import React from 'react';
import Navigation from '../components/Navigation';
import ExpandingPanels from '../components/ExpandingPanels';
import TourPackages from '../components/TourPackages';
import TravelerPhotos from '../components/TravelerPhotos';
import Footer from '../components/Footer';

const Destination = () => {
    return (
        <div className="destination-page">
            <Navigation />
            <ExpandingPanels />
            <TourPackages />
            <TravelerPhotos />
            <Footer />
        </div>
    );
};

export default Destination;