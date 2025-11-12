import React from 'react';

// Reusable component for section titles and subtitles
const Title = ({ tag = 'h2', text, subtext, className = '' }) => {
    const Tag = tag;

    return (
        <div className={`text-center mb-5 mt-5 ${className}`}>
            <Tag className="display-5 fw-bolder text-light">
                {text}
            </Tag>
            {subtext && (
                <p className="lead text-secondary mt-3 mx-auto" style={{ maxWidth: '600px' }}>
                    {subtext}
                </p>
            )}
        </div>
    );
};
export default Title;