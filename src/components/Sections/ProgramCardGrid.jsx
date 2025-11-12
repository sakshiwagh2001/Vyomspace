import React from 'react';
import { Link } from 'react-router-dom';
import { programs } from '../../data/programData';
import Title from '../UI/Title';

const ProgramCard = ({ program }) => {
    const imageUrl = program.image;

    const cardStyle = {
        backgroundColor: '#12121e', // Darker background for card
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        cursor: 'pointer',
        // Hover effect needs to be implemented via CSS or state for best performance, 
        // but using a slight box-shadow for visual appeal here.
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.3)',
    };
    
    // Fallback image source if the actual image is missing in public/assets/images
    const fallbackImage = "https://placehold.co/600x400/0A0A1F/F0F0F0?text=Image+Missing";

    return (
        <div className="col-lg-4 col-md-6 mb-4">
            <Link to={`/programs/${program.id}`} className="text-decoration-none text-light">
                <div className="h-100 border border-secondary border-opacity-25 rounded-3 overflow-hidden" style={cardStyle}>
                    <div className="card-image-wrapper" style={{ height: '200px', overflow: 'hidden' }}>
                        <img 
                            src={imageUrl} 
                            alt={program.title} 
                            className="img-fluid w-100" 
                            style={{ objectFit: 'cover', height: '100%' }}
                            onError={(e) => { e.target.onerror = null; e.target.src = fallbackImage }}
                        />
                    </div>
                    <div className="card-body p-4">
                        <h3 className="card-title text-light fw-bold fs-5 mb-2">{program.title}</h3>
                        <p className="card-text text-secondary small mb-3">{program.tagline}</p>
                        <span className="text-decoration-none fw-bold small" style={{ color: 'var(--color-primary-accent)' }}>
                            Explore Details &rarr;
                        </span>
                    </div>
                </div>
            </Link>
        </div>
    );
};

const ProgramCardGrid = () => {
    return (
        <section className="program-grid-section container my-5 py-5">
            <Title 
                text="Our Programs" 
                subtext="Comprehensive solutions across the space ecosystem." 
            />
            <div className="row justify-content-center">
                {programs.map(program => (
                    <ProgramCard key={program.id} program={program} />
                ))}
            </div>
        </section>
    );
};
export default ProgramCardGrid;