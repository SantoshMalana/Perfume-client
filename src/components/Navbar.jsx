import React, { useState, useEffect } from 'react';
import '../styles/Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
            <div className="navbar-container">
                <div className="navbar-left text-sans">
                    <ul className="nav-links">
                        <li><a href="#fragrances">Fragrances</a></li>
                        <li><a href="#candles">Candles</a></li>
                        <li><a href="#body-care">Body Care</a></li>
                        <li><a href="#gifts">Gifts</a></li>
                    </ul>
                </div>

                <div className="navbar-center text-serif">
                    <a href="/" className="logo">
                        diptyque india
                    </a>
                </div>

                <div className="navbar-right text-sans">
                    <ul className="nav-icons">
                        <li><button aria-label="Search">Search</button></li>
                        <li><button aria-label="Account">Account</button></li>
                        <li><button aria-label="Cart">Cart (0)</button></li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
