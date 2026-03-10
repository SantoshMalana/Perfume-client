import React from 'react';

function SplitSections({ onAddToCart }) {
    return (
        <>
            {/* EPHEMERAL SPACE */}
            <div className="split">
                <div className="split-img">
                    <img src="/haleem_store.png" alt="The Haleem Experience" loading="lazy" />
                </div>
                <div className="split-body">
                    <p className="lbl">Ephemeral Space</p>
                    <h2 className="ttl">The Haleem<br />Heritage Station</h2>
                    <p>Maison Haleem's ephemeral space has been transformed into a listening station inspired by the classic jazz clubs of old Bombay. Vinyl after vinyl, the atmosphere of ancient India is recreated. <span style={{ borderBottom: '1px solid var(--mu)', color: 'var(--mu)', cursor: 'pointer' }}>Read more</span></p>
                    <a href="#" className="btn-bdr">· About the exhibition ·</a>
                </div>
            </div>

            {/* CANDLE OF THE MONTH */}
            <div className="cotm">
                <div className="cotm-body">
                    <p className="lbl">March Highlight</p>
                    <h2 className="ttl">Royal Rose,<br />candle of the month</h2>
                    <p>Like morning dew in the day's first light… Royal Rose captures the awakening of a springtime garden in India. The tangy brightness of freshly picked berries mingles with the velvety softness of rose petals.</p>
                    <span className="rm">Read more</span>
                    <div className="cotm-ctas">
                        <button className="btn-k" onClick={() => onAddToCart({ id: 'cotm-1', name: 'Royal Rose — Scented Candle', size: '190g', price: 5200, img: '/haleem_candle.png' })}>Add to basket · ₹ 5,200</button>
                        <button className="disc">Discover Royal Rose</button>
                    </div>
                </div>
                <div className="cotm-img">
                    <img src="/haleem_candle.png" alt="Royal Rose candle of the month" loading="lazy" />
                </div>
            </div>

            {/* EXPLORE THE WORLD */}
            <div className="exp">
                <h2 className="ttl">Explore the world of Haleem</h2>
                <div className="exp-grid">
                    <div className="exp-c">
                        <img src="/haleem_perfume.png" alt="Fragrances" loading="lazy" />
                        <div className="exp-ov"></div>
                        <div className="exp-lbl"><a href="#">Fragrances</a></div>
                    </div>
                    <div className="exp-c">
                        <img src="/haleem_candle.png" alt="Candles" loading="lazy" />
                        <div className="exp-ov"></div>
                        <div className="exp-lbl"><a href="#">Candles &amp; Home</a></div>
                    </div>
                    <div className="exp-c">
                        <img src="/haleem_body.png" alt="Bath" loading="lazy" />
                        <div className="exp-ov"></div>
                        <div className="exp-lbl"><a href="#">Bath &amp; Body</a></div>
                    </div>
                    <div className="exp-c">
                        <img src="/haleem_diffuser.png" alt="Decor" loading="lazy" />
                        <div className="exp-ov"></div>
                        <div className="exp-lbl"><a href="#">Home Décor</a></div>
                    </div>
                </div>
            </div>

            {/* AT YOUR SERVICE */}
            <section className="svc">
                <h2 className="ttl">At your service</h2>
                <div className="svc-grid">
                    <div className="si">
                        <div className="si-ic"><svg viewBox="0 0 44 44"><rect x="6" y="14" width="24" height="18" rx="1" /><path d="M30 18h4l4 6v6H30V18z" /><circle cx="13" cy="34" r="2.5" /><circle cx="33" cy="34" r="2.5" /><line x1="6" y1="24" x2="30" y2="24" /></svg></div>
                        <p className="si-t">Free delivery<br />from ₹4,999</p>
                    </div>
                    <div className="si">
                        <div className="si-ic"><svg viewBox="0 0 44 44"><rect x="10" y="18" width="24" height="18" rx="1" /><rect x="8" y="13" width="28" height="6" rx="1" /><line x1="22" y1="13" x2="22" y2="36" /><path d="M18 13 Q22 5 26 13" fill="none" /></svg></div>
                        <p className="si-t">Free Haleem<br />Gift Set</p>
                    </div>
                    <div className="si">
                        <div className="si-ic"><svg viewBox="0 0 44 44"><rect x="15" y="6" width="14" height="8" rx="3" /><rect x="11" y="13" width="22" height="26" rx="3" /><path d="M19 25 Q22 21 25 25" fill="none" /></svg></div>
                        <p className="si-t">Try before<br />you Buy</p>
                    </div>
                    <div className="si">
                        <div className="si-ic"><svg viewBox="0 0 44 44"><rect x="7" y="12" width="13" height="22" rx="2" /><rect x="24" y="8" width="13" height="26" rx="2" /></svg></div>
                        <p className="si-t">2 Free Samples<br />with all orders</p>
                    </div>
                    <div className="si">
                        <div className="si-ic"><svg viewBox="0 0 44 44"><path d="M8 18L22 9l14 9v14l-14 8-14-8V18z" /><polyline points="8,18 22,27 36,18" /><line x1="22" y1="27" x2="22" y2="38" /></svg></div>
                        <p className="si-t">Free<br />Returns</p>
                    </div>
                    <div className="si">
                        <div className="si-ic"><svg viewBox="0 0 44 44"><path d="M11 36V18a2 2 0 0 1 2-2h18a2 2 0 0 1 2 2v18" /><rect x="9" y="13" width="26" height="6" rx="1" /><line x1="22" y1="13" x2="22" y2="36" /></svg></div>
                        <p className="si-t">Welcome<br />Gift</p>
                    </div>
                </div>
            </section>
        </>
    );
}

export default SplitSections;
