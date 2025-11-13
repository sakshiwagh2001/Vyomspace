import React from 'react';

// Reusable component for section titles and subtitles
// Added titleStyle and subtextStyle props to allow granular control over typography
const Title = ({ 
    tag = 'h2', 
    text, 
    subtext, 
    className = '', 
    titleStyle = {}, // New prop for title style overrides
    subtextStyle = {} // New prop for subtext style overrides
}) => {
    const Tag = tag;

    // Default styles based on your "Our Programs" specification (668px width center aligned)
    const defaultTitleStyle = {
        fontFamily: 'Poppins, sans-serif',
        fontWeight: '600', // SemiBold
        fontSize: '40px',
        lineHeight: '100%',
        letterSpacing: '0%',
        textAlign: 'center',
        // Merging with any passed titleStyle prop
        ...titleStyle,
    };

    const defaultSubtextStyle = {
        fontFamily: 'Poppins, sans-serif',
        fontWeight: '400', // Regular
        fontSize: '24px',
        lineHeight: '100%',
        letterSpacing: '0%',
        textAlign: 'center',
        color: '#CCCCCC', // Assuming a lighter color for subtext
        // Merging with any passed subtextStyle prop
        ...subtextStyle,
    };

    return (
        <div className={`text-center mb-5 mt-5 ${className}`}>
            <Tag 
                className="text-light" // Keep text-light for color
                style={defaultTitleStyle} // Apply the computed style
            >
                {text}
            </Tag>
            {subtext && (
                <p 
                    className="lead mt-3 mx-auto" 
                    style={{ ...defaultSubtextStyle, maxWidth: '668px' }} // Apply the computed style and max width
                >
                    {subtext}
                </p>
            )}
        </div>
    );
};
export default Title;

// import React from 'react';

// // Reusable component for section titles and subtitles
// const Title = ({ tag = 'h2', text, subtext, className = '' }) => {
//     const Tag = tag;

//     return (
//         <div className={`text-center mb-5 mt-5 ${className}`}>
//             <Tag className="display-5 fw-bolder text-light">
//                 {text}
//             </Tag>
//             {subtext && (
//                 <p className="lead text-secondary mt-3 mx-auto" style={{ maxWidth: '600px' }}>
//                     {subtext}
//                 </p>
//             )}
//         </div>
//     );
// };
// export default Title;