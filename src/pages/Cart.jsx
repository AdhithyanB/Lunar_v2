import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import '../styles/Cart.css';

const Cart = () => {
    const navigate = useNavigate();
    const { cartItems, removeFromCart, updateQuantity } = useShop();

    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const shipping = 0; // Free
    const total = subtotal + shipping;

    return (
        <div className="cart-page">
            <h1 className="section-title" style={{ textAlign: 'left' }}>Shopping Cart ({cartItems.length})</h1>

            {cartItems.length > 0 ? (
                <div className="cart-container">
                    <div className="cart-items">
                        <div className="cart-header">
                            <div>Product</div>
                            <div>Price</div>
                            <div>Quantity</div>
                            <div>Div</div>
                        </div>
                        {cartItems.map(item => (
                            <div key={item.id} className="cart-item">
                                <div className="cart-product-info">
                                    <img src={item.image} alt={item.name} className="cart-product-img" />
                                    <div>
                                        <div className="cart-title"><Link to={`/product/${item.id}`}>{item.name}</Link></div>
                                        {item.size && <div className="cart-subtitle">Size: {item.size}</div>}
                                    </div>
                                </div>
                                <div style={{ fontWeight: 600 }}>${item.price.toLocaleString()}</div>
                                <div>
                                    <input
                                        type="number"
                                        min="1"
                                        value={item.quantity}
                                        onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                                        style={{ width: '50px', padding: '5px' }}
                                    />
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <button
                                        style={{ color: '#d32f2f', background: 'none', border: 'none', cursor: 'pointer' }}
                                        onClick={() => removeFromCart(item.id)}
                                        aria-label="Remove item"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h3 style={{ marginBottom: '1.5rem', fontWeight: 600 }}>Order Summary</h3>
                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>${subtotal.toLocaleString()}</span>
                        </div>
                        <div className="summary-row">
                            <span>Shipping</span>
                            <span style={{ color: 'green' }}>Free</span>
                        </div>
                        <div className="summary-total">
                            <span>Total</span>
                            <span>${total.toLocaleString()}</span>
                        </div>
                        <button className="checkout-btn" onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
                        <div style={{ marginTop: '1rem', fontSize: '0.85rem', color: '#666', textAlign: 'center' }}>
                            Secure Checkout - SSL Encrypted
                        </div>
                    </div>
                </div>
            ) : (
                <div style={{ textAlign: 'center', padding: '4rem 0' }}>
                    <p>Your cart is empty.</p>
                    <Link to="/shop" className="btn btn-primary" style={{ marginTop: '1rem' }}>Continue Shopping</Link>
                </div>
            )}
        </div>
    );
};

export default Cart;
