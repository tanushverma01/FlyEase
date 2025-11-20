import React, { useState } from 'react';

const ExpandingPanels = () => {
    const [activePanel, setActivePanel] = useState(0);

    const panels = [
        {
            id: 0,
            background: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
            icon: 'fas fa-mountain',
            title: 'Mountain Adventures',
            subtitle: 'Explore breathtaking peaks and valleys'
        },
        {
            id: 1,
            background: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
            icon: 'fas fa-snowflake',
            title: 'Winter Wonderland',
            subtitle: 'Experience the magic of snow-covered landscapes'
        },
        {
            id: 2,
            background: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
            icon: 'fas fa-tree',
            title: 'Forest Serenity',
            subtitle: 'Discover tranquil woodland escapes'
        },
        {
            id: 3,
            background: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
            icon: 'fas fa-water',
            title: 'Ocean Dreams',
            subtitle: 'Dive into crystal clear waters'
        },
        {
            id: 4,
            background: 'https://plus.unsplash.com/premium_photo-1661962428918-6a57ab674e23?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZGVzZXJ0JTIwc3Vuc2V0fGVufDB8fDB8fHww',
            icon: 'fas fa-sun',
            title: 'Desert Sunsets',
            subtitle: 'Witness stunning golden hour moments'
        }
    ];

    return (
        <div className="panels-container">
            {panels.map((panel, index) => (
                <div
                    key={panel.id}
                    className={`panel ${activePanel === index ? 'active' : ''}`}
                    style={{ backgroundImage: `url(${panel.background})` }}
                    onClick={() => setActivePanel(index)}
                >
                    <div className="panel-content">
                        <div className="icon-wrapper">
                            <i className={panel.icon}></i>
                        </div>
                        <h2 className="panel-title">{panel.title}</h2>
                        <p className="panel-subtitle">{panel.subtitle}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ExpandingPanels;