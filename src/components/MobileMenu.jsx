import React from 'react';

function MobileMenu({ isOpen, onClose }) {
    return (
        <>
            <div className={`drawer-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}></div>
            <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
                <div className="menu-header">
                    <a href="#" className="logo">
                        <span className="logo-m">HALEEM</span>
                    </a>
                    <button onClick={onClose} aria-label="Close menu">✕</button>
                </div>

                <nav className="mobile-nav">
                    <a href="#">New &amp; Trending</a>
                    <a href="#">Gifts</a>
                    <a href="#">Fragrances</a>
                    <a href="#">Candles &amp; Home</a>
                    <a href="#">Bath &amp; Body</a>
                    <a href="#">Home Décor</a>
                    <a href="#">About Haleem</a>

                    <div className="mobile-nav-bottom">
                        <a href="#">Contact Us</a>
                        <a href="#">Find a Boutique</a>
                        <a href="#">Sign In</a>
                    </div>
                </nav>
            </div>
        </>
    );
}

export default MobileMenu;
