import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import '../styles/Shop.css';
import { Filter } from 'lucide-react';

import imgRings from '../assets/cat-rings.png';
import imgNecklaces from '../assets/cat-necklaces.png';
import imgEarrings from '../assets/cat-earrings.png';
import imgBracelets from '../assets/cat-bracelets.png';

const mockProducts = [
    { id: 1, name: 'Solitaire Diamond Ring', price: 1250, image: imgRings, category: 'Rings' },
    { id: 2, name: 'Gold Layered Necklace', price: 450, image: imgNecklaces, category: 'Necklaces' },
    { id: 3, name: 'Pearl Drop Earrings', price: 299, image: imgEarrings, category: 'Earrings' },
    { id: 4, name: 'Diamond Tennis Bracelet', price: 2500, image: imgBracelets, category: 'Bracelets' },
    { id: 5, name: 'Rose Gold Band', price: 350, image: imgRings, category: 'Rings' },
    { id: 6, name: 'Sapphire Pendant', price: 890, image: imgNecklaces, category: 'Necklaces' },
    { id: 7, name: 'Gold Hoops', price: 180, image: imgEarrings, category: 'Earrings' },
    { id: 8, name: 'Platinum Wedding Band', price: 1100, image: imgRings, category: 'Rings' },
];

const Shop = () => {
    const [sortBy, setSortBy] = useState('featured');

    return (
        <div className="shop-page">
            {/* Sidebar Filters */}
            <aside className="filters-sidebar">
                <div className="filter-group">
                    <h4 className="filter-title">Price</h4>
                    <div className="filter-options">
                        <label className="filter-checkbox"><input type="checkbox" /> Under $500</label>
                        <label className="filter-checkbox"><input type="checkbox" /> $500 - $1000</label>
                        <label className="filter-checkbox"><input type="checkbox" /> $1000 - $2000</label>
                        <label className="filter-checkbox"><input type="checkbox" /> Over $2000</label>
                    </div>
                </div>
                <div className="filter-group">
                    <h4 className="filter-title">Metal</h4>
                    <div className="filter-options">
                        <label className="filter-checkbox"><input type="checkbox" /> Yellow Gold</label>
                        <label className="filter-checkbox"><input type="checkbox" /> White Gold</label>
                        <label className="filter-checkbox"><input type="checkbox" /> Rose Gold</label>
                        <label className="filter-checkbox"><input type="checkbox" /> Platinum</label>
                    </div>
                </div>
                <div className="filter-group">
                    <h4 className="filter-title">Category</h4>
                    <div className="filter-options">
                        <label className="filter-checkbox"><input type="checkbox" /> Rings</label>
                        <label className="filter-checkbox"><input type="checkbox" /> Necklaces</label>
                        <label className="filter-checkbox"><input type="checkbox" /> Earrings</label>
                        <label className="filter-checkbox"><input type="checkbox" /> Bracelets</label>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="shop-content">
                <div className="shop-header">
                    <h1 className="section-title" style={{ fontSize: '2rem', marginBottom: 0, textAlign: 'left' }}>All Jewelry</h1>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span>{mockProducts.length} Products</span>
                        <select className="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                            <option value="featured">Featured</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="newest">Newest</option>
                        </select>
                    </div>
                </div>

                <div className="products-grid">
                    {mockProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </main>
        </div>
    );
};

export default Shop;
