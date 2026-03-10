import React, { useState, useEffect } from 'react';
import './index.css';
import './drawers.css'; // New styles for mobile menu and cart

// Components
import Header from './components/Header';
import Hero from './components/Hero';
import ProductSelections from './components/ProductSelections';
import SplitSections from './components/SplitSections';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import MobileMenu from './components/MobileMenu';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Scroll detection for sticky header
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);

    // Scroll-reveal with staggered cinematic delay
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.07 });

    // Wait briefly for components to mount
    setTimeout(() => {
      document.querySelectorAll('.pc, .exp-c, .si, .split, .cotm').forEach((el, i) => {
        el.style.cssText += `opacity:0;transform:translateY(20px);transition:opacity .6s ${(i % 4) * 0.08}s ease,transform .6s ${(i % 4) * 0.08}s ease`;
        observer.observe(el);
      });
    }, 100);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  // Cart Handlers
  const handleAddToCart = (item) => {
    setCartItems([...cartItems, item]);
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (index) => {
    const newCart = [...cartItems];
    newCart.splice(index, 1);
    setCartItems(newCart);
  };

  return (
    <>
      <Header
        cartCount={cartItems.length}
        isScrolled={isScrolled}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenMenu={() => setIsMenuOpen(true)}
      />

      <main>
        <Hero />
        <ProductSelections onAddToCart={handleAddToCart} />
        <SplitSections onAddToCart={handleAddToCart} />
      </main>

      <Footer />

      {/* Slide-out Overlays */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemove={handleRemoveFromCart}
      />

      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />
    </>
  );
}

export default App;
