import React from 'react';
import Hero from '../components/Hero';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, ShieldCheck, RefreshCw } from 'lucide-react';

import imgRings from '../assets/cat-rings.png';
import imgNecklaces from '../assets/cat-necklaces.png';
import imgBracelets from '../assets/cat-bracelets.png';

const collections = [
    {
        id: 1,
        title: 'Engagement Rings',
        image: imgRings,
        link: '/shop?cat=rings'
    },
    {
        id: 2,
        title: 'Everyday Wear',
        image: imgNecklaces,
        link: '/shop?cat=daily'
    },
    {
        id: 3,
        title: 'Rose Gold Collection',
        image: imgBracelets,
        link: '/shop?cat=rosegold'
    }
];

const Home = () => {
    return (
        <div>
            <Hero />

            {/* Featured Collections */}
            <section className="container" style={{ margin: '4rem auto' }}>
                <h2 className="section-title">Shop By Category</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {collections.map((col) => (
                        <Link to={col.link} key={col.id} style={{ position: 'relative', overflow: 'hidden', borderRadius: '4px', height: '400px', display: 'block' }} className="collection-card">
                            <img
                                src={col.image}
                                alt={col.title}
                                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
                                onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                                onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                            />
                            <div style={{
                                position: 'absolute', bottom: '0', left: '0', width: '100%',
                                background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
                                padding: '2rem', color: '#fff'
                            }}>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: '#fff' }}>{col.title}</h3>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}>
                                    Explore <ArrowRight size={16} />
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Trust Badges */}
            <section style={{ backgroundColor: '#F9F9F9', padding: '4rem 0' }}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '2rem' }}>
                    <div style={{ textAlign: 'center', maxWidth: '300px' }}>
                        <div style={{ color: '#C5A059', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                            <Truck size={40} />
                        </div>
                        <h4 style={{ marginBottom: '0.5rem' }}>Insured Shipping</h4>
                        <p style={{ color: '#666', fontSize: '0.9rem' }}>Fast and fully insured delivery to your doorstep.</p>
                    </div>
                    <div style={{ textAlign: 'center', maxWidth: '300px' }}>
                        <div style={{ color: '#C5A059', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                            <ShieldCheck size={40} />
                        </div>
                        <h4 style={{ marginBottom: '0.5rem' }}>Sample Certifications</h4>
                        <p style={{ color: '#666', fontSize: '0.9rem' }}>Every piece comes with a certificate of authenticity.</p>
                    </div>
                    <div style={{ textAlign: 'center', maxWidth: '300px' }}>
                        <div style={{ color: '#C5A059', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                            <RefreshCw size={40} />
                        </div>
                        <h4 style={{ marginBottom: '0.5rem' }}>Lifetime Exchange</h4>
                        <p style={{ color: '#666', fontSize: '0.9rem' }}>Exchange your jewelry anytime for its current value.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
