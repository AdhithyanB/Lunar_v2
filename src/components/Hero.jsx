import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Hero.css';

// Import local images
import heroRing from '../assets/hero-ring.png';
import heroGold from '../assets/hero-gold.png';
import heroNecklace from '../assets/hero-necklace.png';

const slides = [
    {
        id: 1,
        image: heroRing,
        title: 'Eternal Elegance',
        subtitle: 'Discover our exclusive collection of diamond engagement rings designed to shine forever.',
        cta: 'Shop Rings',
        link: '/shop?cat=rings'
    },
    {
        id: 2,
        image: heroGold,
        title: 'The Golden Touch',
        subtitle: 'Handcrafted 22k gold jewelry that blends tradition with modern sophistication.',
        cta: 'Shop Gold',
        link: '/shop?cat=gold'
    },
    {
        id: 3,
        image: heroNecklace,
        title: 'Statement Pieces',
        subtitle: 'Bold and beautiful necklaces for every special occasion.',
        cta: 'Explore Collection',
        link: '/shop?cat=necklaces'
    }
];

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    // Auto-play
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="hero-slider">
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
                >
                    <div className="hero-overlay"></div>
                    <img src={slide.image} alt={slide.title} className="hero-bg" />
                    <div className="hero-content">
                        <h1>{slide.title}</h1>
                        <p>{slide.subtitle}</p>
                        <div className="hero-btn">
                            <Link to={slide.link} className="btn btn-primary">{slide.cta}</Link>
                        </div>
                    </div>
                </div>
            ))}

            <div className="slider-controls">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        className={`dot ${index === currentSlide ? 'active' : ''}`}
                        onClick={() => setCurrentSlide(index)}
                    />
                ))}
            </div>
        </div>
    );
};

export default Hero;
