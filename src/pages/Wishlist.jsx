import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import '../styles/Cart.css'; // Re-use Cart styles for consistency

const Wishlist = () => {
    const { wishlistItems, removeFromWishlist, toggleWishlist, addToCart } = useShop();

    return (
        <div className="cart-page">
            <h1 className="section-title" style={{ textAlign: 'left' }}>My Wishlist ({wishlistItems.length})</h1>

            {wishlistItems.length > 0 ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem' }}>
                    {wishlistItems.map(item => (
                        <div key={item.id} className="product-card">
                            <div className="product-image-wrapper">
                                <Link to={`/product/${item.id}`}>
                                    <img src={item.image} alt={item.name} className="product-img" />
                                </Link>
                                <button
                                    className="wishlist-btn"
                                    style={{ opacity: 1, backgroundColor: 'rgba(255,255,255,0.9)' }}
                                    onClick={() => toggleWishlist(item)}
                                >
                                    <Trash2 size={16} color="#d32f2f" />
                                </button>
                            </div>
                            <div className="product-info">
                                <h3 className="product-title"><Link to={`/product/${item.id}`}>{item.name}</Link></h3>
                                <div className="product-price">${item.price.toLocaleString()}</div>
                                <button
                                    className="btn btn-primary"
                                    style={{ width: '100%', marginTop: '1rem', padding: '0.5rem', fontSize: '0.8rem' }}
                                    onClick={() => addToCart(item)}
                                >
                                    Move to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div style={{ textAlign: 'center', padding: '4rem 0' }}>
                    <p>Your wishlist is empty.</p>
                    <Link to="/shop" className="btn btn-primary" style={{ marginTop: '1rem' }}>Continue Shopping</Link>
                </div>
            )}
        </div>
    );
};

export default Wishlist;
