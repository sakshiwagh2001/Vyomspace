import React from 'react';
import Header from './Header';
import Footer from './Footer';

// Layout component wraps around all page content
const Layout = ({ children }) => {
    return (
        <div id="vyomspace-app-layout">
            <Header />
            <main style={{ minHeight: '80vh' }}>{children}</main> {/* Main content area */}
            <Footer />
        </div>
    );
};
export default Layout;