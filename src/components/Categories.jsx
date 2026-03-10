import React from 'react';
import '../styles/Categories.css';

const Categories = () => {
    return (
        <section className="categories-section" id="collections">
            <div className="categories-grid">
                <div className="category-item large">
                    <img src="/hero_image.png" alt="Personal Fragrances" className="category-bg" />
                    <div className="category-content">
                        <h3 className="text-serif">Personal Fragrances</h3>
                        <button className="text-sans category-link">Discover</button>
                    </div>
                </div>
                <div className="category-item small">
                    <img src="/product_candle.png" alt="Home Fragrances" className="category-bg" />
                    <div className="category-content">
                        <h3 className="text-serif">Home Fragrances</h3>
                        <button className="text-sans category-link">Discover</button>
                    </div>
                </div>
                <div className="category-item small">
                    <img src="/product_lotion.png" alt="The Art of Body Care" className="category-bg" />
                    <div className="category-content">
                        <h3 className="text-serif">Body Care</h3>
                        <button className="text-sans category-link">Discover</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Categories;
