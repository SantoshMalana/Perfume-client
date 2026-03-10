import React from 'react';

function Footer() {
    return (
        <>
            <div className="cs">
                <div className="ch">
                    <h3>Let's stay in touch</h3>
                    <p>Sign up to our newsletter so we can welcome you to the Haleem community and keep you posted on new launches, events, special offers and more.</p>
                    <p style={{ fontSize: '13px', color: 'var(--mu)', marginBottom: '14px' }}>Enter your email address</p>
                    <div className="em-row">
                        <input className="em-in" type="email" placeholder="Enter your email address ..." />
                        <button className="em-go">→</button>
                    </div>
                </div>
                <div className="ch">
                    <h3>Need help?</h3>
                    <p>We are here to assist you</p>
                    <button className="btn-c">· Contact Us ·</button>
                    <div className="hrs">
                        Customer Service Hours<br />
                        Monday – Friday: 10 am to 7 pm IST<br />
                        Saturday: 10 am to 5 pm IST
                    </div>
                    <span className="hlp">Help Center</span>
                </div>
            </div>

            <footer className="ftr">
                <div className="ft-cols">
                    <div>
                        <div className="ft-h">Practical Information</div>
                        <ul className="ft-l">
                            <li><a href="#">Orders</a></li><li><a href="#">Delivery</a></li>
                            <li><a href="#">Returns</a></li><li><a href="#">Contact</a></li>
                            <li><a href="#">FAQ</a></li><li><a href="#">Find your nearest boutique</a></li>
                        </ul>
                    </div>
                    <div>
                        <div className="ft-h">Services</div>
                        <ul className="ft-l">
                            <li><a href="#">Exclusive Offers</a></li><li><a href="#">Haleem &amp; You</a></li>
                            <li><a href="#">Personalised Engraving</a></li><li><a href="#">Find the ideal gift</a></li>
                            <li><a href="#">Corporate Gifts</a></li><li><a href="#">All services</a></li>
                        </ul>
                    </div>
                    <div>
                        <div className="ft-h">Explore Website</div>
                        <ul className="ft-l">
                            <li><a href="#">Caring for Your Scented Candle</a></li>
                            <li><a href="#">Choose a fragrance diffuser</a></li>
                            <li><a href="#">Compose your scented ceremony</a></li>
                            <li><a href="#">Refillable Products</a></li>
                            <li><a href="#">Travel formats</a></li>
                            <li><a href="#">The Heritage Collection</a></li>
                        </ul>
                    </div>
                    <div>
                        <div className="ft-h">Legal</div>
                        <ul className="ft-l">
                            <li><a href="#">Website terms of use</a></li>
                            <li><a href="#">Terms &amp; Conditions (India)</a></li>
                            <li><a href="#">Online Privacy Policy</a></li>
                            <li><a href="#">Brand Protection</a></li>
                            <li><a href="#">Cookie consent management</a></li>
                        </ul>
                    </div>
                </div>
                <div className="ft-bot">
                    <div className="ft-loc">Country / Language: India, English ▶</div>
                    <div className="soc">
                        <a href="#" className="sc" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg></a>
                        <a href="#" className="sc" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg></a>
                        <a href="#" className="sc" aria-label="YouTube"><svg viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" /><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" /></svg></a>
                        <a href="#" className="sc" aria-label="Pinterest"><svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83l1.22-5.16s-.31-.63-.31-1.56c0-1.46.85-2.55 1.9-2.55.9 0 1.33.67 1.33 1.48 0 .9-.58 2.26-.87 3.51-.25 1.05.52 1.9 1.55 1.9 1.86 0 3.11-2.4 3.11-5.24 0-2.16-1.46-3.67-3.55-3.67-2.42 0-3.84 1.81-3.84 3.69 0 .73.28 1.51.63 1.94.07.08.08.15.06.23l-.24.97c-.04.16-.13.19-.3.11-1.12-.52-1.82-2.16-1.82-3.48 0-2.83 2.06-5.43 5.94-5.43 3.12 0 5.55 2.22 5.55 5.19 0 3.09-1.95 5.58-4.66 5.58-.91 0-1.77-.47-2.06-1.03l-.56 2.09c-.2.78-.75 1.75-1.12 2.34.85.26 1.74.4 2.67.4 5.52 0 10-4.48 10-10S17.52 2 12 2z" /></svg></a>
                    </div>
                </div>
            </footer>
        </>
    );
}

export default Footer;
