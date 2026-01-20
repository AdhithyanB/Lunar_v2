import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import '../styles/ProductCard.css';

const ProductCard = ({ product }) => {
    const { id, name, price, image, imageAlt } = product;
    const { toggleWishlist, isInWishlist } = useShop();
    const displayPrice = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);
    const isWishlisted = isInWishlist(id);

    return (
        <div className="product-card">
            <div className="product-image-wrapper">
                <Link to={`/product/${id}`}>
                    <img src={image} alt={name} className="product-img" />
                    <img src={imageAlt || image} alt={name} className="product-img product-img-alt" />
                </Link>
                <button
                    className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
                    aria-label="Add to wishlist"
                    onClick={(e) => {
                        e.preventDefault();
                        toggleWishlist(product);
                    }}
                    style={isWishlisted ? { opacity: 1, backgroundColor: 'var(--color-secondary)', color: 'white' } : {}}
                >
                    <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
                </button>
                {/* Optional Add to Cart Overlay on Card
        <div className="add-to-cart-overlay">
           <button className="btn-quick-add">Add to Cart</button>
        </div> */}
            </div>
            <div className="product-info">
                <h3 className="product-title">
                    <Link to={`/product/${id}`}>{name}</Link>
                </h3>
                <div className="product-price">{displayPrice}</div>
            </div>
        </div>
    );
};

export default ProductCard;
