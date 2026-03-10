import React from 'react';
import '../styles/HeroSection.css';

const HeroSection = () => {
    return (
        <section className="hero-section">
            <div className="hero-background">
                <img
                    src="/hero_image.png"
                    alt="Luxurious diptyque perfume"
                    className="hero-image"
                />
                <div className="hero-overlay"></div>
            </div>

            <div className="hero-content">
                <h1 className="hero-title">A Journey of Senses</h1>
                <p className="hero-subtitle text-sans">Discover the essence of Diptyque India, where art and fragrance become one.</p>
                <div className="hero-cta">
                    <button className="btn-primary">Shop the Collection</button>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
