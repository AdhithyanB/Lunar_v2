import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, User, Heart, ShoppingBag } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import '../styles/Header.css';

// Import local images
import imgRings from '../assets/cat-rings.png';
import imgNecklaces from '../assets/cat-necklaces.png';
import imgEarrings from '../assets/cat-earrings.png';
import imgBracelets from '../assets/cat-bracelets.png';

const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    const { cartCount, wishlistCount } = useShop();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const categories = [
        {
            name: 'Rings',
            image: imgRings,
            columns: [
                { title: 'By Style', items: ['Engagement', 'Solitaire', 'Halo', 'Vintage'] },
                { title: 'By Metal', items: ['Yellow Gold', 'White Gold', 'Rose Gold', 'Platinum'] },
                { title: 'By Stone', items: ['Diamond', 'Sapphire', 'Ruby', 'Emerald'] }
            ]
        },
        {
            name: 'Necklaces',
            image: imgNecklaces,
            columns: [
                { title: 'By Style', items: ['Chains', 'Pendants', 'Chokers', 'Lariats'] },
                { title: 'By Metal', items: ['Gold', 'Silver', 'Platinum', 'Rose Gold'] },
                { title: 'Occasion', items: ['Daily Wear', 'Party', 'Wedding', 'Gift'] }
            ]
        },
        {
            name: 'Earrings',
            image: imgEarrings,
            columns: [
                { title: 'By Style', items: ['Studs', 'Drops', 'Hoops', 'Chandeliers'] },
                { title: 'By Metal', items: ['Gold', 'Silver', 'Platinum', 'Rose Gold'] },
                { title: 'By Gemstone', items: ['Diamond', 'Pearl', 'Swarovski', 'Topaz'] }
            ]
        },
        {
            name: 'Bracelets',
            image: imgBracelets,
            columns: [
                { title: 'By Style', items: ['Bangles', 'Chain', 'Tennis', 'Cuffs'] },
                { title: 'By Metal', items: ['Gold', 'White Gold', 'Rose Gold', 'Silver'] },
                { title: 'Collections', items: ['Modern', 'Classic', 'Bridal', 'Casual'] }
            ]
        }
    ];

    return (
        <header className={`header ${scrolled ? 'scrolled' : ''}`}>
            <div className="header-container">
                <Link to="/" className="logo">
                    Lunar <span>Jewelers</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="nav-menu">
                    {categories.map((cat) => (
                        <div key={cat.name} className="nav-item">
                            <Link to={`/shop?category=${cat.name.toLowerCase()}`} className="nav-link">
                                {cat.name}
                            </Link>
                            <div className="mega-menu">
                                <div className="mm-column">
                                    <img src={cat.image} alt={cat.name} className="mm-image" />
                                    <h4>Featured {cat.name}</h4>
                                </div>
                                {cat.columns.map((col, idx) => (
                                    <div key={idx} className="mm-column">
                                        <h4>{col.title}</h4>
                                        <ul>
                                            {col.items.map((item, i) => (
                                                <li key={i}><Link to={`/shop?filter=${item}`}>{item}</Link></li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                    <div className="nav-item">
                        <Link to="/about" className="nav-link">About</Link>
                    </div>
                </nav>

                <div className="header-actions">
                    <div className="search-bar">
                        <Search size={18} color="#666" />
                        <input type="text" placeholder="Search..." />
                    </div>
                    <Link to="/profile" className="icon-btn"><User size={22} /></Link>
                    <Link to="/wishlist" className="icon-btn">
                        <Heart size={22} />
                        {wishlistCount > 0 && <span className="badge">{wishlistCount}</span>}
                    </Link>
                    <Link to="/cart" className="icon-btn">
                        <ShoppingBag size={22} />
                        {cartCount > 0 && <span className="badge">{cartCount}</span>}
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Header;
