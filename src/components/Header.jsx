import React from 'react';

function Header({ cartCount, isScrolled, onOpenCart, onOpenMenu }) {
    return (
        <>
            <div className="ann">
                <a href="#">Complimentary personalised engraving, an exquisite detail for yourself or as a gift</a>
            </div>
            <header className={`hdr ${isScrolled ? 'up' : ''}`} id="HDR">
                <div className="hdr-row">
                    <div className="hdr-ics">
                        {/* Mobile Hamburger (only visible on small screens using CSS) */}
                        <button className="ic mobile-menu-btn" aria-label="Menu" onClick={onOpenMenu}>
                            <svg viewBox="0 0 24 24"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                        </button>
                        <button className="ic search-btn" aria-label="Search">
                            <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.35-4.35" /></svg>
                        </button>
                    </div>
                    <a href="#" className="logo">
                        <span className="logo-m">HALEEM</span>
                        <span className="logo-s">Mumbai · India</span>
                    </a>
                    <div className="hdr-ics">
                        <button className="ic account-btn" aria-label="Account">
                            <svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                        </button>
                        <button className="ic" aria-label="Cart" onClick={onOpenCart}>
                            <svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
                            {cartCount > 0 && <span className="cart-n">{cartCount}</span>}
                        </button>
                    </div>
                </div>
                <nav className="nav desktop-nav">
                    <a href="#">New &amp; Trending</a>
                    <a href="#">Gifts</a>
                    <a href="#">Fragrances</a>
                    <a href="#">Candles &amp; Home</a>
                    <a href="#">Bath &amp; Body</a>
                    <a href="#">Home Décor</a>
                    <a href="#">About Haleem</a>
                </nav>
            </header>
        </>
    );
}

export default Header;
