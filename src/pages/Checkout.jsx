import React from 'react';
import '../styles/Checkout.css';

import imgRings from '../assets/cat-rings.png';
import imgEarrings from '../assets/cat-earrings.png';

const Checkout = () => {
    return (
        <div className="checkout-page">
            <div className="checkout-container">
                {/* Left: Form */}
                <div className="checkout-form">
                    <div className="form-section">
                        <h2>Contact Information</h2>
                        <div className="form-group">
                            <label>Email Address</label>
                            <input type="email" placeholder="you@example.com" />
                        </div>
                        <div className="form-group">
                            <label>Phone Number</label>
                            <input type="tel" placeholder="(123) 456-7890" />
                        </div>
                    </div>

                    <div className="form-section">
                        <h2>Shipping Address</h2>
                        <div className="form-row">
                            <div className="form-group">
                                <label>First Name</label>
                                <input type="text" />
                            </div>
                            <div className="form-group">
                                <label>Last Name</label>
                                <input type="text" />
                            </div>
                        </div>
                        <div className="form-group">
                            <label>Address</label>
                            <input type="text" placeholder="123 Luxury Lane" />
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label>City</label>
                                <input type="text" />
                            </div>
                            <div className="form-group">
                                <label>State / Province</label>
                                <input type="text" />
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Zip / Postal Code</label>
                                <input type="text" />
                            </div>
                            <div className="form-group">
                                <label>Country</label>
                                <select>
                                    <option>United States</option>
                                    <option>Canada</option>
                                    <option>United Kingdom</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="form-section">
                        <h2>Payment</h2>
                        <div style={{ padding: '2rem', background: '#f9f9f9', borderRadius: '4px', textAlign: 'center', color: '#666' }}>
                            Payment Gateway Integration would go here.
                        </div>
                    </div>

                    <button className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1rem' }}>Place Order</button>
                </div>

                {/* Right: Summary */}
                <div className="order-summary-box">
                    <h3 style={{ marginBottom: '1.5rem' }}>Order Summary</h3>
                    <div className="summary-item">
                        <img src={imgRings} alt="Item" className="summary-img" />
                        <div>
                            <p style={{ fontWeight: 500, margin: 0 }}>Solitaire Diamond Ring</p>
                            <p style={{ fontSize: '0.9rem', color: '#666', margin: 0 }}>Qty: 1</p>
                            <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>$1,250.00</p>
                        </div>
                    </div>
                    <div className="summary-item">
                        <img src={imgEarrings} alt="Item" className="summary-img" />
                        <div>
                            <p style={{ fontWeight: 500, margin: 0 }}>Pearl Drop Earrings</p>
                            <p style={{ fontSize: '0.9rem', color: '#666', margin: 0 }}>Qty: 2</p>
                            <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>$598.00</p>
                        </div>
                    </div>

                    <div style={{ borderTop: '1px solid #eee', paddingTop: '1rem', marginTop: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span>Subtotal</span>
                            <span>$1,848.00</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span>Shipping</span>
                            <span>Free</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', fontWeight: 700, fontSize: '1.2rem', color: '#C5A059' }}>
                            <span>Total</span>
                            <span>$1,848.00</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
