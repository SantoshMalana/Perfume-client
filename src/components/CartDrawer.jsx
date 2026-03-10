import React from 'react';

function CartDrawer({ isOpen, onClose, cartItems, onRemove }) {
    const total = cartItems.reduce((acc, item) => acc + item.price, 0);

    return (
        <>
            <div className={`drawer-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}></div>
            <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
                <div className="cart-header">
                    <h2>Your Basket ({cartItems.length})</h2>
                    <button onClick={onClose} aria-label="Close cart">✕</button>
                </div>

                <div className="cart-items">
                    {cartItems.length === 0 ? (
                        <p className="empty-cart">Your basket is currently empty.</p>
                    ) : (
                        cartItems.map((item, idx) => (
                            <div key={idx} className="cart-item">
                                <img src={item.img} alt={item.name} />
                                <div className="cart-item-details">
                                    <h4>{item.name}</h4>
                                    <p>{item.size}</p>
                                    <p className="price">₹ {item.price.toLocaleString('en-IN')}</p>
                                </div>
                                <button className="remove-btn" onClick={() => onRemove(idx)}>Remove</button>
                            </div>
                        ))
                    )}
                </div>

                {cartItems.length > 0 && (
                    <div className="cart-footer">
                        <div className="cart-total">
                            <span>Subtotal</span>
                            <span>₹ {total.toLocaleString('en-IN')}</span>
                        </div>
                        <button className="btn-add checkout-btn">Proceed to Checkout</button>
                    </div>
                )}
            </div>
        </>
    );
}

export default CartDrawer;
