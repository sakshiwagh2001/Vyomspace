// vyomspace-project/src/components/Global/Header.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navLinks } from '../../data/navData';

const COLOR_YELLOW = '#E19637'; 
const COLOR_TEXT_LIGHT = '#FFFFFF';

const Header = () => {
    const location = useLocation();

    // Inline CSS for the dark/space theme header look
    const headerStyle = {
        backgroundColor: 'transparent',
        padding: '1.5rem 0',
        position: 'absolute',
        width: '100%',
        zIndex: 1000,
    };

    const linkStyle = (path) => ({
        // color: 'var(--color-text-light)',
        fontWeight: '500',
        margin: '0 0.5rem',
        position: 'relative',
        transition: 'color 0.3s ease',
        textDecoration: 'none',
        borderBottom: location.pathname === path ? `2px solid ${COLOR_YELLOW}` : 'none',
        color: location.pathname === path ? COLOR_YELLOW : COLOR_TEXT_LIGHT, // डिफॉल्ट White, ॲक्टिव्ह Yellow });
       });

    return (
        <header className="navbar navbar-expand-lg" style={headerStyle}>
            <div className="container">
                {/* Logo and Brand Name */}
                <Link className="navbar-brand text-light fw-bold fs-4" to="/">
                    {/* Placeholder for Vyomspace Logo - Place actual SVG/PNG in public/assets/images/ */}
                    <img src="/assets/images/vyom-logo.png" alt="Vyomspace Logo" height="40" className="me-2" onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/50x28/0A0A1F/FFFFFF?text=Logo" }} />
                    
                </Link>

                {/* Toggler Button for mobile */}
                <button 
                    className="navbar-toggler border-white border-opacity-50" 
                    type="button" 
                    data-bs-toggle="collapse" 
                    data-bs-target="#navbarNav" 
                    aria-controls="navbarNav" 
                    aria-expanded="false" 
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Navigation Links */}
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto align-items-center">
                        {navLinks.map((link) => (
                            <li key={link.name} className="nav-item">
                                <Link 
                                    className="nav-link text-uppercase py-2" 
                                    to={link.path}
                                    style={linkStyle(link.path)}
                                    onMouseEnter={(e) => e.target.style.color = COLOR_YELLOW}
                                    onMouseLeave={(e) => e.target.style.color = location.pathname === link.path ? COLOR_YELLOW : COLOR_TEXT_LIGHT}                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                         <li className="nav-item ms-lg-3">
                            <Link to="/contact">
                                {/* <span className="btn btn-outline-light btn-sm rounded-pill px-3 py-2 fw-bold text-uppercase" style={{ borderColor: 'var(--color-primary-accent)', color: 'var(--color-primary-accent)' }}>
                                    Launch Mission
                                </span> */}
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </header>
    );
};
export default Header;