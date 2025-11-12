import React from 'react';
import { Link } from 'react-router-dom';
import { navLinks } from '../../data/navData';

const Footer = () => {
    // Quick Links excluding Home
    const quickLinks = navLinks.filter(link => link.name !== 'Home');

    const footerStyle = {
        backgroundColor: '#12121e', // Dark background for the footer
        color: 'var(--color-text-light)',
    };

    return (
        <footer className="py-5 mt-5" style={footerStyle}>
            <div className="container">
                <div className="row">
                    {/* Column 1: Brand Info */}
                    <div className="col-lg-4 mb-4 mb-lg-0">
                        <Link to="/" className="text-light d-flex align-items-center mb-3 text-decoration-none">
                            <img src="/assets/images/vyom-logo.svg" alt="Vyomspace Logo" height="28" className="me-2" onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/50x28/0A0A1F/FFFFFF?text=Logo" }}/>
                            <span className="fw-bold fs-4">Vyomspace</span>
                        </Link>
                        <p className="text-secondary small">
                            Pioneering India's Integrated Space Ecosystem through innovation and collaboration.
                        </p>
                        <div className="social-links mt-3 text-secondary fs-5">
                            <i className="bi bi-twitter me-3" title="Twitter"></i>
                            <i className="bi bi-linkedin me-3" title="LinkedIn"></i>
                            <i className="bi bi-youtube me-3" title="YouTube"></i>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="col-lg-3 col-md-4 mb-4 mb-md-0">
                        <h5 className="text-uppercase mb-3 fs-6 fw-bold">Quick Links</h5>
                        <ul className="list-unstyled">
                            {quickLinks.map(link => (
                                <li key={link.name} className="mb-2">
                                    <Link to={link.path} className="text-secondary text-decoration-none small">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Contact Us */}
                    <div className="col-lg-5 col-md-8">
                        <h5 className="text-uppercase mb-3 fs-6 fw-bold">Contact Us</h5>
                        <ul className="list-unstyled text-secondary small">
                            <li className="d-flex align-items-center mb-2">
                                <i className="bi bi-envelope me-3"></i>
                                <span>contact@vyomspace.com</span>
                            </li>
                            <li className="d-flex align-items-center mb-2">
                                <i className="bi bi-phone me-3"></i>
                                <span>+91 123456789</span>
                            </li>
                            <li className="d-flex align-items-start">
                                <i className="bi bi-geo-alt me-3 mt-1"></i>
                                <span>Aerospace Park, Bengaluru, Karnataka, India</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="row mt-5 pt-3 border-top border-secondary border-opacity-25">
                    <div className="col text-center small text-secondary">
                        &copy; Copyright Vyom Space 2025. All rights reserved.
                    </div>
                </div>
            </div>
        </footer>
    );
};
export default Footer;