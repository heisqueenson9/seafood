import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Truck, ShieldCheck, ArrowRight, Flame } from 'lucide-react';
import prepVideo from '../Images/IMG_4152.MP4';
import fryVideo from '../Images/IMG_4154.MP4';
import prepPoster from '../Images/photo_6_2026-02-17_15-06-33.jpg';
import fryPoster from '../Images/photo_12_2026-02-17_15-06-33.jpg';
import prawnsImage from '../Images/photo_18_2026-02-17_15-06-33.jpg';
import './Hero.css';

const Hero = () => {
    const pinRef = useRef(null);
    const prefersReducedMotion = useReducedMotion();

    return (
        <section ref={pinRef} className="hero-pin" aria-label="Queensons Foods introduction">
            <div className="hero">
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

                        <motion.div
                            className="hero-visual"
                            initial={{ x: 24, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.65, delay: 0.15 }}
                        >
                            <div className="hero-media-grid" aria-label="Queensons seafood selection and preparation">
                                <figure className="hero-media-tile hero-media-main">
                                    <video
                                        src={prepVideo}
                                        poster={prepPoster}
                                        autoPlay={!prefersReducedMotion}
                                        loop
                                        muted
                                        playsInline
                                        preload="metadata"
                                    />
                                    <figcaption>Prepared fresh to order</figcaption>
                                </figure>

                                <figure className="hero-media-tile hero-media-photo">
                                    <img src={prawnsImage} alt="Fresh prawns served with lemon" />
                                    <figcaption>Coastal favourites</figcaption>
                                </figure>

                                <figure className="hero-media-tile hero-media-secondary">
                                    <video
                                        src={fryVideo}
                                        poster={fryPoster}
                                        autoPlay={!prefersReducedMotion}
                                        loop
                                        muted
                                        playsInline
                                        preload="metadata"
                                    />
                                    <figcaption>Cleaned and packed</figcaption>
                                </figure>
                            </div>
                        </motion.div>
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
