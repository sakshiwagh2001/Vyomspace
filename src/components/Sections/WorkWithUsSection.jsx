// src/components/Sections/WorkWithUsSection.jsx

import React from 'react';
import Button from '../UI/Button'; 

const WorkWithUsSection = () => {
    return (
        <section className="work-with-us-section py-5 my-0 text-center" style={{ backgroundColor: '#0a0a0a', color: 'white' }}>
            <div className="container">
                <h2 className="fw-bold mb-3 display-6">Work With Us On the Next Mission</h2>
                <p className="lead text-white-50 mx-auto" style={{ maxWidth: '700px' }}>
                    Join us in shaping the future of space exploration. Let's collaborate on groundbreaking missions.
                </p>
                <Button to="/careers" variant="primary" size="lg" style={{ marginTop: '20px' }}>
                    Contact Us
                </Button>
            </div>
        </section>
    );
};

export default WorkWithUsSection;