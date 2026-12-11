import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ImageOff } from 'lucide-react';
import { products } from '../data/products';
import '../components/Services.css';

const Services = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="page-container services-section"
        >
            <div className="container">
                <div className="section-header-center">
                    <span className="section-eyebrow">What We Offer</span>
                    <h1 className="section-title">Our Services</h1>
                    <p className="section-subtitle" style={{ marginBottom: 0 }}>
                        From ocean-fresh wholesale supply to crisp Saturday frying, we deliver quality at every step.
                    </p>
                </div>

                <div className="services-grid">
                    <div className="service-card interactive-card fresh">
                        <div className="card-header">
                            <span className="card-tag">Daily Supply</span>
                            <h3>Fresh Seafood</h3>
                        </div>
                        <div className="card-body">
                            <p>
                                Fresh seafood of all kinds straight from the sea. Hygienically preserved and competitively priced for both bulk buyers and home kitchens.
                            </p>
                            <ul className="service-list">
                                <li>Grouper Fish</li>
                                <li>Red Snapper</li>
                                <li>Cassava Fish</li>
                                <li>Fresh Prawns</li>
                            </ul>
                            <div className="service-note">
                                <p><strong>Wholesale &amp; Retail:</strong> Custom quantities available daily (8am – 6pm).</p>
                            </div>
                        </div>
                    </div>

                    <div className="service-card interactive-card fried">
                        <div className="card-header">
                            <span className="card-tag">Saturdays</span>
                            <h3>Frying Services</h3>
                        </div>
                        <div className="card-body">
                            <p>
                                Deliciously seasoned and fried seafood prepared to order. Ideal for private sittings, weekend gatherings, and parties.
                            </p>
                            <ul className="service-list">
                                <li>Fried Squid</li>
                                <li>Fried Octopus</li>
                                <li>Crispy Fish</li>
                                <li>Party Platters</li>
                            </ul>
                            <div className="service-note">
                                <p><strong>Saturdays 8am – 8pm:</strong> Pre-order recommended for pickup or delivery.</p>
                            </div>
                        </div>
                    </div>

                    <div className="service-card interactive-card wholesale">
                        <div className="card-header">
                            <span className="card-tag">Quality First</span>
                            <h3>Hygienic Preservation</h3>
                        </div>
                        <div className="card-body">
                            <p>
                                Every catch is cleaned, temperature-controlled, and packaged under strict hygiene standards so it arrives fresh and safe.
                            </p>
                            <ul className="service-list">
                                <li>Cleaned &amp; Scaled</li>
                                <li>Cold-Chain Kept</li>
                                <li>Custom Cuts</li>
                                <li>Fast Delivery</li>
                            </ul>
                            <div className="service-note">
                                <p><strong>Gbawe &amp; Beyond:</strong> Reliable delivery across Accra.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="menu-highlights-section">
                    <div className="section-header-center">
                        <span className="section-eyebrow">Shoppable Menu</span>
                        <h2 className="section-title">Our Menu</h2>
                        <p className="section-subtitle" style={{ marginBottom: 0 }}>
                            Select any item to pre-fill your WhatsApp order. Message us for current pricing and bulk discounts.
                        </p>
                    </div>

                    <div className="menu-products-grid">
                        {products.map((product) => (
                            <div key={product.id} className="glass-card interactive-card menu-product-card">
                                <div className="menu-product-img-wrap">
                                    {product.image ? (
                                        <img src={product.image} alt={product.name} loading="lazy" />
                                    ) : (
                                        <div
                                            className="menu-product-image-placeholder"
                                            role="img"
                                            aria-label={`${product.name} photo coming soon`}
                                        >
                                            <ImageOff size={28} aria-hidden="true" />
                                            <span>Photo coming soon</span>
                                        </div>
                                    )}
                                    <span className="menu-product-badge">{product.badge}</span>
                                </div>
                                <div className="menu-product-body">
                                    <div className="menu-product-header">
                                        <h3>{product.name}</h3>
                                    </div>
                                    <p>{product.description}</p>
                                    <Link
                                        to={`/order?item=${encodeURIComponent(product.name)}&prep=${encodeURIComponent(product.defaultPrep)}`}
                                        className="btn-primary menu-product-btn"
                                    >
                                        Order {product.name} <ArrowRight size={16} style={{ marginLeft: '0.4rem' }} />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Services;
