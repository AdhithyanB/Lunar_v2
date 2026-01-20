import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Heart, Star, Truck, Shield, RotateCcw } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useShop } from '../context/ShopContext';
import '../styles/ProductDetail.css';

import imgRings from '../assets/cat-rings.png';
import imgNecklaces from '../assets/cat-necklaces.png';
import imgEarrings from '../assets/cat-earrings.png';
import imgBracelets from '../assets/cat-bracelets.png';

const ProductDetail = () => {
    const { id } = useParams();
    const { addToCart, toggleWishlist, isInWishlist } = useShop();
    const [activeImage, setActiveImage] = useState(0);
    const [activeTab, setActiveTab] = useState('desc');
    const [stickyVisible, setStickyVisible] = useState(false);

    // Mock Data (In a real app, this would be fetched based on ID)
    const product = {
        id: parseInt(id) || 1,
        name: 'Eternal Diamond Solitaire Ring',
        price: 1250,
        description: 'A timeless symbol of love, this solitaire ring features a brilliant-cut diamond set in 18k white gold. Handcrafted to perfection, it offers maximum brilliance and fire. Perfect for engagements or special milestones.',
        images: [
            imgRings,
            imgRings,
            imgRings,
        ],
        specs: [
            { label: 'Metal', value: '18k White Gold' },
            { label: 'Stone', value: 'Natural Diamond' },
            { label: 'Carat Weight', value: '0.75 ct' },
            { label: 'Clarity', value: 'VS1' },
            { label: 'Color', value: 'H' },
        ]
    };

    // NOTE: Simple id-based image swap for demo if accessing other pages
    // In a real app, you'd fetch the specific product details
    if (id === '2') { product.name = 'Gold Layered Necklace'; product.price = 450; product.images = [imgNecklaces]; }
    if (id === '3') { product.name = 'Pearl Drop Earrings'; product.price = 299; product.images = [imgEarrings]; }

    const isWishlisted = isInWishlist(product.id);

    const relatedProducts = [
        { id: 2, name: 'Gold Layered Necklace', price: 450, image: imgNecklaces },
        { id: 3, name: 'Pearl Drop Earrings', price: 299, image: imgEarrings },
        { id: 4, name: 'Diamond Tennis Bracelet', price: 2500, image: imgBracelets },
        { id: 5, name: 'Rose Gold Band', price: 350, image: imgRings },
    ];

    useEffect(() => {
        window.scrollTo(0, 0);
        const handleScroll = () => {
            const addToCartBtn = document.getElementById('main-add-to-cart');
            if (addToCartBtn) {
                const rect = addToCartBtn.getBoundingClientRect();
                setStickyVisible(rect.bottom < 0);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [id]);

    const handleAddToCart = () => {
        addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.images[0],
            size: '6' // Default size for now
        });
        // Optional: Add toast notification here
    };

    return (
        <div className="product-detail-page">
            <div className="product-detail-container">
                {/* Gallery */}
                <div className="product-gallery">
                    <img src={product.images[activeImage] || product.images[0]} alt={product.name} className="main-image" />
                    <div className="thumbnail-list">
                        {product.images.map((img, idx) => (
                            <img
                                key={idx}
                                src={img}
                                className={`thumbnail ${idx === activeImage ? 'active' : ''}`}
                                onClick={() => setActiveImage(idx)}
                                alt={`Thumbnail ${idx}`}
                            />
                        ))}
                    </div>
                </div>

                {/* Info */}
                <div className="product-info-section">
                    <h1 className="pd-title">{product.name}</h1>
                    <div className="pd-price">${product.price.toLocaleString()}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontSize: '0.9rem', color: '#f59e0b' }}>
                        <Star fill="#f59e0b" size={16} />
                        <Star fill="#f59e0b" size={16} />
                        <Star fill="#f59e0b" size={16} />
                        <Star fill="#f59e0b" size={16} />
                        <Star fill="#f59e0b" size={16} />
                        <span style={{ color: '#666', marginLeft: '0.5rem' }}>(24 Reviews)</span>
                    </div>

                    <p className="pd-description">{product.description}</p>

                    <div className="pd-actions">
                        <button id="main-add-to-cart" className="add-to-cart-btn" onClick={handleAddToCart}>Add to Cart</button>
                        <button
                            className="wishlist-action-btn"
                            onClick={() => toggleWishlist({ id: product.id, name: product.name, price: product.price, image: product.images[0] })}
                            style={isWishlisted ? { backgroundColor: 'var(--color-secondary)', color: 'white', borderColor: 'var(--color-secondary)' } : {}}
                        >
                            <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
                        </button>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginTop: '2rem', borderTop: '1px solid #eee', paddingTop: '1rem' }}>
                        <div style={{ textAlign: 'center' }}><Truck size={24} color="#C5A059" /><p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>Free Shipping</p></div>
                        <div style={{ textAlign: 'center' }}><Shield size={24} color="#C5A059" /><p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>Lifetime Warranty</p></div>
                        <div style={{ textAlign: 'center' }}><RotateCcw size={24} color="#C5A059" /><p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>30 Day Return</p></div>
                    </div>

                    {/* Tabs */}
                    <div className="pd-tabs">
                        <div className="tab-headers">
                            <button className={`tab-btn ${activeTab === 'desc' ? 'active' : ''}`} onClick={() => setActiveTab('desc')}>Description</button>
                            <button className={`tab-btn ${activeTab === 'specs' ? 'active' : ''}`} onClick={() => setActiveTab('specs')}>Specifications</button>
                            <button className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`} onClick={() => setActiveTab('reviews')}>Reviews</button>
                        </div>
                        <div className="tab-content">
                            {activeTab === 'desc' && <p>{product.description}</p>}
                            {activeTab === 'specs' && (
                                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                    <tbody>
                                        {product.specs.map((spec, i) => (
                                            <tr key={i} style={{ borderBottom: '1px solid #f9f9f9' }}>
                                                <td style={{ padding: '0.5rem 0', color: '#888', width: '40%' }}>{spec.label}</td>
                                                <td style={{ padding: '0.5rem 0', fontWeight: '500' }}>{spec.value}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                            {activeTab === 'reviews' && <p>Customer reviews will appear here.</p>}
                        </div>
                    </div>
                </div>
            </div>

            {/* Related Products */}
            <section style={{ marginTop: '4rem' }}>
                <h2 className="section-title">You May Also Like</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem' }}>
                    {relatedProducts.map(p => (
                        <ProductCard key={p.id} product={p} />
                    ))}
                </div>
            </section>

            {/* Sticky Bar */}
            <div className={`sticky-bar ${stickyVisible ? 'visible' : ''}`}>
                <div className="sticky-bar-content">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <img src={product.images[0]} alt="thumb" style={{ width: '40px', height: '40px', borderRadius: '4px', objectFit: 'cover' }} />
                        <div>
                            <p style={{ fontWeight: '600', fontSize: '0.9rem', margin: 0 }}>{product.name}</p>
                            <p style={{ color: '#C5A059', fontWeight: '700', margin: 0 }}>${product.price.toLocaleString()}</p>
                        </div>
                    </div>
                    <button className="add-to-cart-btn" style={{ padding: '0.75rem 2rem', flex: 'none', width: 'auto' }} onClick={handleAddToCart}>Add to Cart</button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
