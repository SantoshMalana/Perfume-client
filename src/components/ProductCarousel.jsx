import React from 'react';
import '../styles/ProductCarousel.css';

const products = [
    {
        id: 1,
        name: "Orphéon Eau de Parfum",
        category: "Fragrance",
        price: "₹18,500",
        image: "/hero_image.png"
    },
    {
        id: 2,
        name: "Baies / Berries Candle",
        category: "Home Fragrance",
        price: "₹6,800",
        image: "/product_candle.png"
    },
    {
        id: 3,
        name: "Philosykos Hand and Body Lotion",
        category: "Body Care",
        price: "₹5,200",
        image: "/product_lotion.png"
    }
];

const ProductCarousel = () => {
    return (
        <section className="product-carousel-section" id="fragrances">
            <div className="carousel-header">
                <h2 className="section-title text-serif">Iconic Creations</h2>
                <a href="#all" className="view-all text-sans">View All</a>
            </div>

            <div className="carousel-container">
                {products.map((product) => (
                    <div key={product.id} className="product-card">
                        <div className="product-image-container">
                            <img src={product.image} alt={product.name} className="product-image" />
                            <div className="product-overlay">
                                <button className="btn-secondary add-to-cart">Add to Cart</button>
                            </div>
                        </div>
                        <div className="product-info">
                            <span className="product-category text-sans">{product.category}</span>
                            <h3 className="product-name text-serif">{product.name}</h3>
                            <p className="product-price text-sans">{product.price}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ProductCarousel;
