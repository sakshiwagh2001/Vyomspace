// src/components/UI/Button.jsx

import React from 'react';
import { Link } from 'react-router-dom';

const COLOR_YELLOW_ACCENT = '#E19637'; // Link color
const COLOR_BUTTON_HOVER_BG = '#F9BC3B'; // Button Hover BG color
const COLOR_BUTTON_HOVER_TEXT = '#000000'; // Button Hover Text color
const COLOR_WHITE = '#FFFFFF'; // Button default text and border color

const Button = ({ to, onClick, children, variant = 'primary', size = 'md', className = '' }) => {
    const customStyle = {
        '--bs-btn-bg': COLOR_YELLOW_ACCENT,
        '--bs-btn-border-color': COLOR_YELLOW_ACCENT,
        '--bs-btn-hover-bg': COLOR_BUTTON_HOVER_BG, 
        '--bs-btn-hover-border-color': COLOR_BUTTON_HOVER_BG,
        '--bs-btn-active-bg': COLOR_BUTTON_HOVER_BG,
        '--bs-btn-active-border-color': COLOR_BUTTON_HOVER_BG,
        '--bs-btn-color': COLOR_BUTTON_HOVER_TEXT, // Primary Button Text Black (Hover )
        'border-radius': '6px',
        'padding': '10px 26px', // 10px top/bottom, 26px left/right
        'font-size': '18px', // Poppins 18px (Bootstrap size override)
    };
    
    const outlineLightStyle = {
        '--bs-btn-color': COLOR_WHITE,        // Text Color White
        '--bs-btn-border-color': COLOR_WHITE, // Border Color White
        'border-radius': '6px',               // Border Radius 6px
        'padding': '10px 26px',               // Padding 10px 26px
        'font-size': '18px',                  // Poppins 18px
        
        '--bs-btn-hover-bg': COLOR_BUTTON_HOVER_BG,      // Hover Background Yellow (#F9BC3B)
        '--bs-btn-hover-border-color': COLOR_BUTTON_HOVER_BG, // Hover Border Yellow (#F9BC3B)
        '--bs-btn-hover-color': COLOR_BUTTON_HOVER_TEXT, // Hover Text Black (#000000)
    };

    const classes = `btn btn-${variant} text-uppercase fw-bold`; 

    let finalStyle = {};
    if (variant === 'primary') {
        finalStyle = customStyle;
    } else if (variant === 'outline-light') {
        finalStyle = outlineLightStyle; 
    }
    
    finalStyle.fontWeight = '600';

    if (to) {
        return (
            <Link to={to} className={classes} style={{...finalStyle, ...{display: 'inline-block'}}}>
                {children}
            </Link>
        );
    }

    return (
        <button onClick={onClick} className={classes} style={finalStyle}>
            {children}
        </button>
    );
};
export default Button;

// import React from 'react';
// import { Link } from 'react-router-dom';

// // Reusable Button component with Link support, styled using Bootstrap
// const Button = ({ to, onClick, children, variant = 'primary', size = 'lg', className = '' }) => {
//     // Custom style for the 'space theme' button look
//     const customStyle = {
//         '--bs-btn-bg': 'var(--color-primary-accent)',
//         '--bs-btn-border-color': 'var(--color-primary-accent)',
//         '--bs-btn-hover-bg': '#1476d0', // Slightly darker on hover
//         '--bs-btn-hover-border-color': '#1476d0',
//         '--bs-btn-active-bg': '#1476d0',
//         '--bs-btn-active-border-color': '#1476d0',
//         '--bs-btn-color': '#fff',
//     };

//     const classes = `btn btn-${variant} btn-${size} text-uppercase fw-bold rounded-pill px-4 py-3 ${className}`;

//     if (to) {
//         return (
//             <Link to={to} className={classes} style={variant === 'primary' ? customStyle : {}}>
//                 {children}
//             </Link>
//         );
//     }

//     return (
//         <button onClick={onClick} className={classes} style={variant === 'primary' ? customStyle : {}}>
//             {children}
//         </button>
//     );
// };
// export default Button;