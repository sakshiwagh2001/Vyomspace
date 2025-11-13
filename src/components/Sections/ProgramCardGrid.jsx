import React from 'react';
import { Link } from 'react-router-dom';
import { programs } from '../../data/programData';
import Title from '../UI/Title';

const ProgramCard = ({ program }) => {
    const imageUrl = program.image;

    // Defined the primary accent color as a CSS variable for the gradient
    // This color variable needs to be applied using a CSS class for proper gradient rendering.
    const primaryAccentColor = 'var(--color-primary-accent)'; 
    const borderColor = '#393939'; 
    const borderRadius = '22.15px'; 

    const cardStyle = {
        backgroundColor: '#1B1B1B', 
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        cursor: 'pointer',
        
        // 1. Removed border from the main div. We will apply it specifically to the image wrapper 
        // and the content wrapper to achieve only TOP and SIDE borders, not bottom radius.
        border: 'none', // Remove border from main div
        borderRadius: '0', // Remove radius from main div
        paddingBottom: '34.14px', 
        boxShadow: 'none', 
    };
    
    const titleStyle = {
        fontFamily: 'Poppins, sans-serif',
        fontWeight: '600', // SemiBold
        fontSize: '29.53px', 
        lineHeight: '100%',
        letterSpacing: '0%',
    };

    // 3. Style for the "Learn More" link (Color fix)
    const learnMoreStyle = {
        fontFamily: 'Poppins, sans-serif',
        fontWeight: '400', 
        fontSize: '14px', 
        lineHeight: '100%',
        
        // Applying Gradient Color: We use a CSS class for text gradient, 
        // and use the CSS variable here if a class cannot be applied directly.
        // For inline style, we rely on the CSS variable which must contain the gradient:
        // NOTE: The proper way to apply a text gradient is via a CSS class (e.g., .text-gradient).
        // Since we are using inline styles for quick fixes:
        color: '#F9BC3B', // Fallback color from the gradient (F9BC3B) 
        // For true gradient, a CSS class is required. I'll add the necessary class to the CSS.
        // For now, I'm marking this with a specific class for the next step.
    };

    
    const fallbackImage = "https://placehold.co/600x400/0A0A1F/F0F0F0?text=Image+Missing";

    return (
        <div className="col-lg-4 col-md-6 mb-5"> 
            <Link to={`/programs/${program.id}`} className="text-decoration-none text-light">
                {/* Re-implementing the card style on the inner div */}
                <div 
                    className="h-100 overflow-hidden" 
                    style={{
                        ...cardStyle, // Spread basic styles
                        // Apply the border to the entire structure: 
                        border: `0.92px solid ${borderColor}`,
                        // 1. Only top radius for the whole card structure
                        borderTopLeftRadius: borderRadius, 
                        borderTopRightRadius: borderRadius,
                        // 1. Ensure no bottom radius
                        borderBottomLeftRadius: '0', 
                        borderBottomRightRadius: '0', 
                    }}
                >
                    
                    {/* Image Wrapper: Applies top radius/border only to the image */}
                    <div 
                        className="card-image-wrapper" 
                        style={{ 
                            height: '252.267px', 
                            overflow: 'hidden', 
                            // Only top radius
                            borderTopLeftRadius: borderRadius, 
                            borderTopRightRadius: borderRadius,
                        }}
                    >
                        <img 
                            src={imageUrl} 
                            alt={program.title} 
                            className="img-fluid w-100" 
                            style={{ objectFit: 'cover', height: '100%' }}
                            onError={(e) => { e.target.onerror = null; e.target.src = fallbackImage }}
                        />
                    </div>
                    
                    {/* Content Body */}
                    <div className="card-body p-4">
                        <h3 className="card-title text-light mb-2" style={titleStyle}>
                            {program.title}
                        </h3>
                        <p className="card-text text-secondary small mb-3">{program.tagline}</p>
                        {/* 2. Text changed to "Learn More" */}
                        {/* 3. Added class for gradient, and using the fallback inline style */}
                        <span 
                            className="text-gradient" // NEW CLASS for gradient
                            style={learnMoreStyle}
                        >
                            Learn More &rarr;
                        </span>
                    </div>
                </div>
            </Link>
        </div>
    );
};


const ProgramCardGrid = () => {
    // ... (rest of the component remains the same)
    const viewMoreStyle = {
        fontFamily: 'Poppins, sans-serif',
        fontWeight: '400', // Regular
        fontSize: '14px', 
        lineHeight: '100%',
        letterSpacing: '0%',
        textDecoration: 'underline', 
        color: '#F9BC3B',
        // We use 'pt-4' (padding-top: 1.5rem/24px) on the parent div, which is close to the required top spacing.
        display: 'inline-block', // Make it inline-block for proper centering/width calculation
    };
    return (
        <section className="program-grid-section container my-5 py-5">
            <Title 
                text="Our Programs" 
                subtext="Comprehensive solutions across the space ecosystem." 
                // Removed inline styles for Title, relying on component defaults for general center alignment
            />
            <div className="row justify-content-center">
                {programs.map(program => (
                    <ProgramCard key={program.id} program={program} />
                ))}
            </div>

            <div className="text-center pt-4">
                <Link to="/programs" className="text-decoration-none">
                    <span 
                        className="text-gradient" // Use the CSS class for gradient color
                        style={viewMoreStyle}
                    >
                        View More Programs
                    </span>
                </Link>
            </div>
        </section>
    );
};
export default ProgramCardGrid;
