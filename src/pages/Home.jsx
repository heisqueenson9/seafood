import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Gallery from '../components/Gallery';
import { motion } from 'framer-motion';
import {
    Fish,
    ShieldCheck,
    UtensilsCrossed,
    CheckCircle2,
    ArrowRight,
    PhoneCall,
    Star,
    ChevronDown,
} from 'lucide-react';
import { products } from '../data/products';
import featuredImg from '../Images/about.jpg';
import friedImg from '../Images/photo_11_2026-02-17_15-06-33.jpg';
import './Home.css';

const features = [
    {
        title: 'Fresh Catch Daily',
        description: 'Daily fresh arrivals of Grouper, Red Snapper, Cassava Fish, and Prawns directly from trusted fishermen.',
        icon: Fish,
        accent: 'blue',
    },
    {
        title: 'Hygienic Preservation',
        description: 'Cleaned, scaled, and cold-chain preserved under strict safety standards for maximum freshness.',
        icon: ShieldCheck,
        accent: 'teal',
    },
    {
        title: 'Saturday Fry Service',
        description: 'Golden, seasoned fried squid, octopus, and fish prepared to order for weekend gatherings and parties.',
        icon: UtensilsCrossed,
        accent: 'amber',
    },
];

const steps = [
    {
        num: '01',
        title: 'Pick Fresh or Fried',
        desc: 'Browse our daily catch or Saturday fried platters and choose your quantities.',
    },
    {
        num: '02',
        title: 'Cleaned & Packed Cold',
        desc: 'We scale, cut, and hygienically pack your order—or fry it fresh to order.',
    },
    {
        num: '03',
        title: 'Delivered or Pickup',
        desc: 'Fast delivery across Accra or convenient pickup at Top Base Rd, Gbawe.',
    },
];

const reviews = [
    {
        name: 'Abena M.',
        location: 'Dansoman, Accra',
        text: 'Ordered 4kg of Red Snapper and Prawns—everything arrived super fresh, neatly cleaned, and right on time.',
        item: 'Red Snapper & Prawns',
    },
    {
        name: 'Kwame O.',
        location: 'Gbawe, Accra',
        text: 'Their Saturday fried squid and octopus platter is unbeatable. Always crispy, well-seasoned, and generous.',
        item: 'Saturday Fry Platter',
    },
    {
        name: 'Efua T.',
        location: 'East Legon, Accra',
        text: 'Consistent wholesale supply for our weekend events. Pricing is fair and their WhatsApp response is instant.',
        item: 'Wholesale Grouper',
    },
];

const faqs = [
    {
        q: 'Do you clean, scale, and cut the fish before delivery?',
        a: 'Yes! Just mention your preferred cut (whole, scaled & gutted, or steaks/fillets) in the Special Instructions box when ordering.',
    },
    {
        q: 'When is your Frying Service available?',
        a: 'Our frying service (Squid, Octopus, Fish & Party Platters) runs every Saturday from 8am to 8pm. Pre-orders are welcome during the week.',
    },
    {
        q: 'What payment methods do you accept?',
        a: 'We accept MTN Mobile Money (MoMo), Telecel Cash, and Cash on Delivery or Pickup.',
    },
    {
        q: 'Do you offer wholesale pricing for restaurants and events?',
        a: 'Yes, we supply bulk quantities for restaurants, caterers, and events at competitive wholesale rates. Message us on WhatsApp for bulk quotes.',
    },
];

const Home = () => {
    const [openFaq, setOpenFaq] = useState(0);
    const popularProducts = products.slice(0, 3);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
        >
            <Hero />

            {/* Why Queensons Section */}
            <section className="section-padding home-features-section">
                <div className="container">
                    <div className="section-header-center">
                        <span className="section-eyebrow">Why Choose Us</span>
                        <h2 className="section-title">Welcome to Queensons Foods</h2>
                        <p className="section-subtitle" style={{ marginBottom: 0 }}>
                            Experience the freshest seafood directly from the ocean to your plate. We specialize in wholesale and retail of premium fish and seafood.
                        </p>
                    </div>

                    <div className="grid-3">
                        {features.map((item) => {
                            const Icon = item.icon;
                            return (
                                <motion.div
                                    key={item.title}
                                    className={`glass-card feature-card feature-card--${item.accent}`}
                                    initial={{ opacity: 0, y: 24 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.25 }}
                                    transition={{ duration: 0.55, delay: 0.08 }}
                                >
                                    <div className="feature-icon-wrap">
                                        <Icon size={30} strokeWidth={1.75} />
                                    </div>
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Popular Catch Preview with Prices */}
            <section className="section-padding home-popular-section">
                <div className="container">
                    <div className="section-header-center">
                        <span className="section-eyebrow">Fresh Today</span>
                        <h2 className="section-title">Popular Catches</h2>
                        <p className="section-subtitle" style={{ marginBottom: 0 }}>
                            Explore our fresh favorites for retail and wholesale. Message us for current pricing and bulk discounts.
                        </p>
                    </div>

                    <div className="grid-3">
                        {popularProducts.map((product) => (
                            <motion.div
                                key={product.id}
                                className="glass-card interactive-card product-preview-card"
                                initial={{ opacity: 0, y: 28 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.5, delay: popularProducts.indexOf(product) * 0.08 }}
                            >
                                <div className="product-preview-img-wrap">
                                    <img src={product.image} alt={product.name} loading="lazy" />
                                    <span className="product-preview-badge">{product.badge}</span>
                                </div>
                                <div className="product-preview-body">
                                    <div className="product-preview-top">
                                        <h3>{product.name}</h3>
                                    </div>
                                    <p>{product.description}</p>
                                    <Link
                                        to={`/order?item=${encodeURIComponent(product.name)}&prep=${encodeURIComponent(product.defaultPrep)}`}
                                        className="btn-primary product-order-btn"
                                    >
                                        Order {product.name} <ArrowRight size={16} style={{ marginLeft: '0.4rem' }} />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
                        <Link to="/services" className="btn-secondary">
                            View Full Menu &amp; Pricing
                        </Link>
                    </div>
                </div>
            </section>

            {/* Editorial Split Showcase */}
            <section className="section-padding home-showcase-section">
                <div className="container home-showcase-grid">
                    <div className="showcase-media">
                        <div className="showcase-main-img-wrap">
                            <img src={featuredImg} alt="Fresh seafood selection at Queensons Foods" className="showcase-main-img" />
                        </div>
                        <div className="showcase-inset-img-wrap">
                            <img src={friedImg} alt="Golden fried seafood platter" className="showcase-inset-img" />
                        </div>
                        <div className="showcase-badge">
                            <span className="showcase-badge-num">2020</span>
                            <span className="showcase-badge-label">Serving Gbawe &amp; Accra</span>
                        </div>
                    </div>

                    <div className="showcase-content">
                        <span className="section-eyebrow">Ocean to Table</span>
                        <h2 className="showcase-title">Quality You Can Taste in Every Bite</h2>
                        <p className="showcase-desc">
                            Whether you are stocking up for your home kitchen, sourcing bulk seafood for a restaurant, or ordering crispy fried platters for a Saturday celebration, we handle every order with care.
                        </p>
                        <ul className="showcase-list">
                            <li>
                                <CheckCircle2 size={19} className="showcase-check" aria-hidden="true" />
                                <span>Wholesale &amp; retail quantities tailored to your budget</span>
                            </li>
                            <li>
                                <CheckCircle2 size={19} className="showcase-check" aria-hidden="true" />
                                <span>Custom cleaning, scaling, and portion cuts on request</span>
                            </li>
                            <li>
                                <CheckCircle2 size={19} className="showcase-check" aria-hidden="true" />
                                <span>Fast WhatsApp ordering with MTN MoMo &amp; Cash on Delivery</span>
                            </li>
                        </ul>
                        <div className="showcase-actions">
                            <Link to="/order" className="btn-primary">
                                Place an Order <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
                            </Link>
                            <Link to="/about" className="btn-secondary">
                                Read Our Story
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="section-padding home-steps-section">
                <div className="container">
                    <div className="section-header-center">
                        <span className="section-eyebrow">Simple Ordering</span>
                        <h2 className="section-title">How It Works</h2>
                    </div>

                    <div className="grid-3">
                        {steps.map((step) => (
                            <motion.div
                                key={step.num}
                                className="glass-card step-card"
                                initial={{ opacity: 0, x: -16 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{ duration: 0.45, delay: steps.indexOf(step) * 0.09 }}
                            >
                                <span className="step-num">{step.num}</span>
                                <h3>{step.title}</h3>
                                <p>{step.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Gallery />

            {/* Customer Reviews */}
            <section className="section-padding home-reviews-section">
                <div className="container">
                    <div className="section-header-center">
                        <span className="section-eyebrow">Trusted Across Accra</span>
                        <h2 className="section-title">What Our Customers Say</h2>
                    </div>

                    <div className="grid-3">
                        {reviews.map((review) => (
                            <motion.div
                                key={review.name}
                                className="glass-card review-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.25 }}
                                transition={{ duration: 0.5, delay: reviews.indexOf(review) * 0.08 }}
                            >
                                <div className="review-stars" aria-label="5 out of 5 stars">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star key={i} size={16} fill="#d97706" color="#d97706" aria-hidden="true" />
                                    ))}
                                </div>
                                <p className="review-text">&ldquo;{review.text}&rdquo;</p>
                                <div className="review-footer">
                                    <strong>{review.name}</strong>
                                    <span>{review.location} • {review.item}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Accordion */}
            <section className="section-padding home-faq-section">
                <div className="container" style={{ maxWidth: '780px' }}>
                    <div className="section-header-center">
                        <span className="section-eyebrow">Questions</span>
                        <h2 className="section-title">Frequently Asked Questions</h2>
                    </div>

                    <div className="faq-list">
                        {faqs.map((faq, idx) => {
                            const isOpen = openFaq === idx;
                            return (
                                <div key={faq.q} className={`glass-card faq-item ${isOpen ? 'open' : ''}`}>
                                    <button
                                        type="button"
                                        className="faq-question"
                                        aria-expanded={isOpen}
                                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                                    >
                                        <span>{faq.q}</span>
                                        <ChevronDown size={20} className="faq-chevron" aria-hidden="true" />
                                    </button>
                                    {isOpen && <div className="faq-answer">{faq.a}</div>}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Bottom Conversion CTA */}
            <section className="home-cta-section">
                <div className="container">
                    <div className="home-cta-banner">
                        <div className="home-cta-text">
                            <span className="home-cta-eyebrow">Ready in Minutes</span>
                            <h2>Craving Fresh or Fried Seafood Today?</h2>
                            <p>Send your order straight to our WhatsApp desk and we’ll confirm availability and delivery right away.</p>
                        </div>
                        <div className="home-cta-buttons">
                            <Link to="/order" className="btn-primary home-cta-primary">
                                Order Online <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
                            </Link>
                            <a href="tel:+233248848770" className="home-cta-phone">
                                <PhoneCall size={18} />
                                <span>024 884 8770</span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </motion.div>
    );
};

export default Home;
