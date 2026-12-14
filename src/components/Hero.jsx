import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Fish, Truck, ShieldCheck, ArrowRight, Flame } from 'lucide-react';
import heroPoster from '../Images/photo_11_2026-02-17_15-06-33.jpg';
import backgroundVideo from '../Images/background.mp4';
import './Hero.css';

const Hero = () => {
    const pinRef = useRef(null);
    const prefersReducedMotion = useReducedMotion();

    return (
        <section ref={pinRef} className="hero-pin" aria-label="Queensons Foods introduction">
            <div className="hero">
                <div className="hero-background" aria-hidden="true">
                    <video
                        className="hero-background-video"
                        src={backgroundVideo}
                        poster={heroPoster}
                        autoPlay={!prefersReducedMotion}
                        loop
                        muted
                        playsInline
                        preload="metadata"
                    />
                </div>
                <div className="container hero-inner">
                    <div className="hero-layout">
                        <motion.div
                            className="hero-content"
                            initial={{ y: 22, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.65 }}
                        >
                            <span className="hero-kicker">Fresh seafood in Accra</span>
                            <h1 className="hero-title">Fresh from the coast. Ready for your table.</h1>
                            <p className="hero-description">
                                Grouper, Red Snapper, Prawns, and Saturday fried seafood—cleaned, preserved, and prepared around your order.
                            </p>
                            <div className="hero-actions">
                                <Link to="/order" className="btn-primary hero-cta">
                                    Start an order <ArrowRight size={18} aria-hidden="true" />
                                </Link>
                                <Link to="/services" className="btn-secondary hero-secondary-cta">
                                    Browse the catch
                                </Link>
                            </div>
                        </motion.div>

                        <motion.aside
                            className="hero-service-panel"
                            initial={{ x: 24, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.65, delay: 0.15 }}
                            aria-label="Seafood preparation options"
                        >
                            <div className="hero-panel-icon" aria-hidden="true">
                                <Fish size={24} />
                            </div>
                            <span className="hero-panel-label">Prepared your way</span>
                            <h2>Choose fresh, cleaned, cut, or fried.</h2>
                            <p>Retail and wholesale quantities are packed cold for pickup or delivery across Accra.</p>
                            <div className="hero-panel-tags" aria-label="Available services">
                                <span>Daily fresh catch</span>
                                <span>Custom cuts</span>
                                <span>Saturday frying</span>
                            </div>
                        </motion.aside>
                    </div>

                    <motion.div
                        initial={{ y: 24, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="hero-trust-bar"
                    >
                        <div className="trust-item">
                            <ShieldCheck size={18} className="trust-icon" aria-hidden="true" />
                            <span>100% Hygienically Preserved</span>
                        </div>
                        <div className="trust-divider" aria-hidden="true" />
                        <div className="trust-item">
                            <Truck size={18} className="trust-icon" aria-hidden="true" />
                            <span>Wholesale &amp; Retail Delivery</span>
                        </div>
                        <div className="trust-divider" aria-hidden="true" />
                        <div className="trust-item">
                            <Flame size={18} className="trust-icon" aria-hidden="true" />
                            <span>Saturday Frying Available</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
