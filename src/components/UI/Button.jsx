import React from 'react';
import { Link } from 'react-router-dom';

// Reusable Button component with Link support, styled using Bootstrap
const Button = ({ to, onClick, children, variant = 'primary', size = 'lg', className = '' }) => {
    // Custom style for the 'space theme' button look
    const customStyle = {
        '--bs-btn-bg': 'var(--color-primary-accent)',
        '--bs-btn-border-color': 'var(--color-primary-accent)',
        '--bs-btn-hover-bg': '#1476d0', // Slightly darker on hover
        '--bs-btn-hover-border-color': '#1476d0',
        '--bs-btn-active-bg': '#1476d0',
        '--bs-btn-active-border-color': '#1476d0',
        '--bs-btn-color': '#fff',
    };

    const classes = `btn btn-${variant} btn-${size} text-uppercase fw-bold rounded-pill px-4 py-3 ${className}`;

    if (to) {
        return (
            <Link to={to} className={classes} style={variant === 'primary' ? customStyle : {}}>
                {children}
            </Link>
        );
    }

    return (
        <button onClick={onClick} className={classes} style={variant === 'primary' ? customStyle : {}}>
            {children}
        </button>
    );
};
export default Button;