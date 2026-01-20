import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, ArrowRight } from 'lucide-react';
import '../styles/Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-col">
                    <h4>About Lunar</h4>
                    <ul>
                        <li><Link to="/about">Our Story</Link></li>
                        <li><Link to="/craftsmanship">Craftsmanship</Link></li>
                        <li><Link to="/transparency">Transparency</Link></li>
                        <li><Link to="/press">Press</Link></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h4>Support</h4>
                    <ul>
                        <li><Link to="/faq">FAQs</Link></li>
                        <li><Link to="/shipping">Shipping & Returns</Link></li>
                        <li><Link to="/care">Jewelry Care</Link></li>
                        <li><Link to="/contact">Contact Us</Link></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h4>Shop</h4>
                    <ul>
                        <li><Link to="/shop?cat=rings">Rings</Link></li>
                        <li><Link to="/shop?cat=necklaces">Necklaces</Link></li>
                        <li><Link to="/shop?cat=earrings">Earrings</Link></li>
                        <li><Link to="/shop?cat=bracelets">Bracelets</Link></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h4>Stay Connected</h4>
                    <p style={{ color: '#ccc', fontSize: '0.9rem', marginBottom: '1rem' }}>
                        Subscribe to receive updates, access to exclusive deals, and more.
                    </p>
                    <div className="newsletter-form">
                        <input type="email" placeholder="Enter your email" />
                        <button><ArrowRight size={20} /></button>
                    </div>
                    <div className="social-links">
                        <a href="#" className="social-icon"><Facebook size={18} /></a>
                        <a href="#" className="social-icon"><Instagram size={18} /></a>
                        <a href="#" className="social-icon"><Twitter size={18} /></a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; 2024 Lunar Jewelers. All Rights Reserved.</p>
                <div className="payment-icons">
                    {/* Payment icons could go here */}
                    <span>Secure Checkout</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
