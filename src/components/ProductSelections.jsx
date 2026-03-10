import React, { useState } from 'react';

function ProductSelections({ onAddToCart }) {
    const [activeTab, setActiveTab] = useState('p0');

    const products = {
        p0: [
            { id: 's1', name: 'Heritage — Eau de toilette', desc: 'A tribute to the moment before a dazzling Mumbai evening.', size: '100ml', price: 14500, img: '/user_perfume_1.png', badge: 'NEW' },
            { id: 's2', name: 'Heritage — Eau de parfum', desc: 'A beloved woody floral lifted by vibrant juniper and hints of tobacco smoke.', size: '75ml · +1 model', price: 17500, img: '/user_perfume_2.png', badge: 'BEST-SELLER', outlineBadge: true },
            { id: 's3', name: 'Heritage — Hair mist', desc: 'The spirit of royal India captured in an elegant hair mist.', size: '30ml', price: 5800, img: '/user_perfume_3.png', badge: 'NEW' },
            { id: 's4', name: 'Heritage — Refillable Solid Perfume', desc: 'An iconically scented balm evoking the palaces of another era.', size: '3g', price: 5500, img: '/user_perfume_4.png' }
        ],
        p1: [
            { id: 'f1', name: 'Royal Rose — Eau de parfum', desc: 'Black currants and majestic Indian roses — the most iconic Haleem fragrance.', size: '75ml', price: 16500, img: '/user_perfume_2.png' },
            { id: 'f2', name: 'Fig Grove — Eau de parfum', desc: 'An ancient Indian fig tree in full bloom — from root to leaf.', size: '75ml', price: 15800, img: '/user_perfume_1.png', badge: 'NEW' },
            { id: 'f3', name: 'Monsoon Bloom — Eau de parfum', desc: 'A coastal white tuberose blooming in the monsoon rains.', size: '75ml', price: 15200, img: '/user_perfume_4.png' },
            { id: 'f4', name: 'Mysore Woods — Eau de parfum', desc: 'Sandalwood, cypress and cedar from the forests of India.', size: '75ml', price: 15800, img: '/haleem_perfume.png', badge: 'BEST-SELLER', outlineBadge: true }
        ],
        p2: [
            { id: 'c1', name: 'Royal Rose — Scented Candle', desc: 'Black currants and Indian roses in a classic smoked glass jar.', size: '190g', price: 5200, img: '/haleem_candle.png' },
            { id: 'c2', name: 'Fig Grove — Scented Candle', desc: 'The scent of an ancient fig tree — fresh leaves and white wood.', size: '190g', price: 5200, img: '/haleem_candle.png', badge: 'BEST-SELLER', outlineBadge: true },
            { id: 'c3', name: 'Tubéreuse — Scented Candle', desc: 'Heady and sensual tuberose flowers.', size: '190g', price: 5200, img: '/haleem_candle.png' },
            { id: 'c4', name: 'Jasmine Night — Scented Candle', desc: 'A bouquet of fresh Indian jasmine and green notes.', size: '190g', price: 5200, img: '/haleem_candle.png', badge: 'NEW' }
        ],
        p3: [
            { id: 'b1', name: 'Royal Rose — Shower Gel', desc: 'Lather up with the iconic berry & rose fragrance.', size: '200ml', price: 3500, img: '/haleem_body.png' },
            { id: 'b2', name: 'Fig Grove — Body Lotion', desc: 'Soft moisturising lotion with the fig tree scent.', size: '200ml', price: 4200, img: '/haleem_body.png', badge: 'BEST-SELLER', outlineBadge: true },
            { id: 'b3', name: 'Monsoon Bloom — Hand Cream', desc: 'Nourishing hand care with white tuberose notes.', size: '75ml', price: 2800, img: '/haleem_body.png' },
            { id: 'b4', name: 'Mysore Woods — Perfumed Soap', desc: 'Sandalwood enriched cleansing bar.', size: '150g', price: 1800, img: '/haleem_body.png', badge: 'NEW' }
        ],
        p4: [
            { id: 'd1', name: 'Mixed Clay Candle Holder', desc: 'A perfect cradle for a candle that alters the atmosphere.', size: 'One size', price: 12500, img: '/haleem_diffuser.png', badge: 'NEW' },
            { id: 'd2', name: 'Classic Diffuser', desc: 'Maison fragrance diffuser in the signature elegant form.', size: '200ml', price: 8900, img: '/haleem_diffuser.png' },
            { id: 'd3', name: 'Shell Vase — Medium', desc: 'Frosted glass vase featuring the Haleem insignia.', size: 'H 22cm', price: 18500, img: '/haleem_candle.png', badge: 'BEST-SELLER', outlineBadge: true },
            { id: 'd4', name: 'Candle Snuffer', desc: 'A polished brass candle accessory crafted by Indian artisans.', size: 'One size', price: 3200, img: '/haleem_diffuser.png' }
        ]
    };

    return (
        <section>
            <div className="bs-hd">
                <p className="lbl">Our Selection</p>
                <h2 className="ttl">Best sellers</h2>
            </div>
            <div className="tab-bar">
                <button className={`tb ${activeTab === 'p0' ? 'on' : ''}`} onClick={() => setActiveTab('p0')}>Signature</button>
                <button className={`tb ${activeTab === 'p1' ? 'on' : ''}`} onClick={() => setActiveTab('p1')}>Fragrances</button>
                <button className={`tb ${activeTab === 'p2' ? 'on' : ''}`} onClick={() => setActiveTab('p2')}>Candles &amp; Home</button>
                <button className={`tb ${activeTab === 'p3' ? 'on' : ''}`} onClick={() => setActiveTab('p3')}>Bath &amp; Body</button>
                <button className={`tb ${activeTab === 'p4' ? 'on' : ''}`} onClick={() => setActiveTab('p4')}>Home Decor</button>
            </div>

            {Object.keys(products).map(tabKey => (
                <div key={tabKey} className={`tab-pane ${activeTab === tabKey ? 'show' : ''}`} id={tabKey}>
                    {products[tabKey].map(product => (
                        <div key={product.id} className="pc">
                            {product.badge && <span className={`badge ${product.outlineBadge ? 'ol' : ''}`}>{product.badge}</span>}
                            <div className="pi">
                                <img src={product.img} alt={product.name} loading="lazy" />
                                <div className="pi-hover"><span>+ Add to bag</span></div>
                            </div>
                            <div className="pb">
                                <h3 className="pn">{product.name}</h3>
                                <p className="pd">{product.desc}</p>
                                <p className="ps">{product.size} —</p>
                                <p className="pp">₹ {product.price.toLocaleString('en-IN')}</p>
                                <button className="btn-add" onClick={() => onAddToCart(product)}>Add to bag</button>
                            </div>
                        </div>
                    ))}
                </div>
            ))}
        </section>
    );
}

export default ProductSelections;
