import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Waves, Truck, ShieldCheck, ArrowRight, Flame } from 'lucide-react';
import heroPoster from '../Images/photo_11_2026-02-17_15-06-33.jpg';
import backgroundVideo from '../Images/background.mp4';
import videoOne from '../Images/IMG_4152.MP4';
import videoTwo from '../Images/IMG_4154.MP4';
import './Hero.css';

const heroVideos = [backgroundVideo, videoOne, videoTwo];

const Hero = () => {
    const pinRef = useRef(null);
    const [activeVideoIndex, setActiveVideoIndex] = useState(0);
    const prefersReducedMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({
        target: pinRef,
        offset: ['start start', 'end end'],
    });
    const copyY = useTransform(scrollYProgress, [0, 0.45, 1], ['10%', '0%', '-4%']);
    const copyOpacity = useTransform(scrollYProgress, [0, 0.12, 0.9, 1], [0.65, 1, 1, 0.85]);

    useEffect(() => {
        if (prefersReducedMotion) return undefined;

        const rotationTimer = window.setInterval(() => {
            setActiveVideoIndex((index) => (index + 1) % heroVideos.length);
        }, 9000);

        return () => window.clearInterval(rotationTimer);
    }, [prefersReducedMotion]);

    return (
        <section ref={pinRef} className="hero-pin" aria-label="Queensons Foods introduction">
            <div className="hero">
                <div className="hero-background" aria-hidden="true">
                    <AnimatePresence initial={false} mode="sync">
                        <motion.video
                            key={heroVideos[activeVideoIndex]}
                            className="hero-background-video"
                            src={heroVideos[activeVideoIndex]}
                            poster={heroPoster}
                            autoPlay={!prefersReducedMotion}
                            loop
                            muted
                            playsInline
                            preload="metadata"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: prefersReducedMotion ? 0 : 1.2, ease: 'easeInOut' }}
                        />
                    </AnimatePresence>
                </div>
                <div className="container hero-inner">
                    <motion.div className="hero-content" style={{ y: copyY, opacity: copyOpacity }}>
                        {/* <motion.div
                            initial={{ y: 16, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.5 }}
                            className="hero-subtitle"
                        >
                            <Waves size={14} aria-hidden="true" />
                            Deliciously Fresh Seafood • Since 2020
                        </motion.div> */}
                        <motion.h1
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.08 }}
                            className="hero-title"
                        >
                            Queensons Foods
                        </motion.h1>
                        <motion.p
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.16 }}
                            className="hero-description"
                        >
                            Ocean-fresh Grouper, Red Snapper, Prawns, and Saturday fried seafood — hygienically preserved and delivered from the sea to your table.
                        </motion.p>
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.24 }}
                            className="hero-actions"
                        >
                            <Link to="/order" className="btn-primary hero-cta">
                                Order Yours Now <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
                            </Link>
                            <Link to="/services" className="btn-secondary hero-secondary-cta">
                                Explore Services
                            </Link>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ y: 24, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.35 }}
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
