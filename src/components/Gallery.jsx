import React, { useState, useEffect, useRef } from 'react';
import './Gallery.css';
import { ZoomIn, X, ChevronLeft, ChevronRight, Play, Pause, Maximize2, ImageOff } from 'lucide-react';
import video1 from '../Images/IMG_4152.MP4';
import video2 from '../Images/IMG_4154.MP4';
import img10 from '../Images/photo_10_2026-02-17_15-06-33.jpg';
import img11 from '../Images/photo_11_2026-02-17_15-06-33.jpg';
import img12 from '../Images/photo_12_2026-02-17_15-06-33.jpg';
import img13 from '../Images/photo_13_2026-02-17_15-06-33.jpg';
import img14 from '../Images/photo_14_2026-02-17_15-06-33.jpg';
import img15 from '../Images/photo_15_2026-02-17_15-06-33.jpg';
import img16 from '../Images/photo_16_2026-02-17_15-06-33.jpg';
import img17 from '../Images/photo_17_2026-02-17_15-06-33.jpg';
import img18 from '../Images/photo_18_2026-02-17_15-06-33.jpg';
import img19 from '../Images/photo_19_2026-02-17_15-06-33.jpg';
import img20 from '../Images/photo_20_2026-02-17_15-06-33.jpg';
import img21 from '../Images/photo_21_2026-02-17_15-06-33.jpg';

import img1 from '../Images/photo_1_2026-02-17_15-06-33.jpg';
import img2 from '../Images/photo_2_2026-02-17_15-06-33.jpg';
import img3 from '../Images/photo_3_2026-02-17_15-06-33.jpg';
import img4 from '../Images/photo_4_2026-02-17_15-06-33.jpg';
import img5 from '../Images/photo_5_2026-02-17_15-06-33.jpg';
import img6 from '../Images/photo_6_2026-02-17_15-06-33.jpg';
import img7 from '../Images/photo_7_2026-02-17_15-06-33.jpg';
import img9 from '../Images/photo_9_2026-02-17_15-06-33.jpg';

import imgFeatured1 from '../Images/photo_1_2026-02-17_16-39-00.jpg';
import imgFeatured2 from '../Images/photo_2_2026-02-17_16-39-00.jpg';

const items = [
    { type: 'video', src: video1, alt: 'Fresh seafood showcase video 1', poster: img1 },
    { type: 'video', src: video2, alt: 'Fresh seafood showcase video 2', poster: img2 },
    { type: 'image', src: img1, alt: 'Fresh Red Snapper catch' },
    { type: 'image', src: img2, alt: 'Daily seafood display' },
    { type: 'image', src: img3, alt: 'Fresh Grouper sourcing' },
    { type: 'image', src: img4, alt: 'Premium whole fish' },
    { type: 'image', src: img5, alt: 'Golden fried delights' },
    { type: 'image', src: img6, alt: 'Ocean fresh Cassava Fish' },
    { type: 'image', src: img7, alt: 'Hygienic preparation' },
    { type: 'image', src: img9, alt: 'Customer favorites' },
    { type: 'image', src: img10, alt: 'Fresh coastal Prawns' },
    { type: 'image', src: img11, alt: 'Saturday fried seafood platter' },
    { type: 'image', src: img12, alt: 'Assorted seafood selection' },
    { type: 'image', src: img13, alt: 'Quality whole fish' },
    { type: 'image', src: img14, alt: 'Market fresh Octopus' },
    { type: 'image', src: img15, alt: 'Ocean catch' },
    { type: 'image', src: img16, alt: 'Hygienically packed seafood' },
    { type: 'image', src: img17, alt: 'Premium quality catch' },
    { type: 'image', src: img18, alt: 'Seafood variety' },
    { type: 'image', src: img19, alt: 'Cleaned and ready to cook' },
    { type: 'image', src: img20, alt: 'Deliciously fresh seafood' },
    { type: 'image', src: img21, alt: 'Weekend seafood favorites' },
    { type: 'image', src: imgFeatured1, alt: 'Queensons seafood display 1' },
    { type: 'image', src: imgFeatured2, alt: 'Queensons seafood display 2' },
];

const INITIAL_VISIBLE = 8;

const VideoCard = ({ src, alt, poster, onExpand }) => {
    const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const [playing, setPlaying] = useState(!prefersReducedMotion);
    const videoRef = useRef(null);

    const togglePlay = (e) => {
        e.stopPropagation();
        if (!videoRef.current) return;
        if (videoRef.current.paused) {
            videoRef.current.play();
            setPlaying(true);
        } else {
            videoRef.current.pause();
            setPlaying(false);
        }
    };

    return (
        <div className="gallery-video-wrapper">
            <video
                ref={videoRef}
                src={src}
                poster={poster}
                className="gallery-video"
                autoPlay={!prefersReducedMotion}
                loop
                muted
                playsInline
                preload="metadata"
                aria-label={alt}
            >
                Your browser does not support the video tag.
            </video>
            <div className="video-controls-bar">
                <button
                    type="button"
                    className="video-toggle-btn"
                    onClick={togglePlay}
                    aria-label={playing ? `Pause ${alt}` : `Play ${alt}`}
                >
                    {playing ? <Pause size={16} /> : <Play size={16} />}
                </button>
                <button
                    type="button"
                    className="video-toggle-btn"
                    onClick={onExpand}
                    aria-label={`Expand ${alt}`}
                >
                    <Maximize2 size={16} />
                </button>
            </div>
        </div>
    );
};

const GalleryImage = ({ item, onOpen }) => {
    const [failed, setFailed] = useState(false);

    if (failed) {
        return (
            <div className="gallery-fallback" aria-label={item.alt}>
                <ImageOff size={28} />
                <span>{item.alt}</span>
            </div>
        );
    }

    return (
        <button
            type="button"
            className="gallery-image-btn"
            onClick={(e) => onOpen(item.src, e.currentTarget)}
            aria-label={`View ${item.alt}`}
        >
            <img
                src={item.src}
                alt={item.alt}
                className="gallery-image"
                loading="lazy"
                onError={() => setFailed(true)}
            />
            <div className="gallery-overlay" aria-hidden="true">
                <div className="gallery-icon">
                    <ZoomIn size={22} />
                </div>
            </div>
        </button>
    );
};

const Gallery = () => {
    const [filter, setFilter] = useState('all');
    const [showAll, setShowAll] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState(null);
    const lastTriggerRef = useRef(null);
    const closeBtnRef = useRef(null);
    const touchStartX = useRef(null);

    const filteredItems =
        filter === 'all'
            ? items
            : items.filter((item) => item.type === filter);

    const visibleItems = showAll ? filteredItems : filteredItems.slice(0, INITIAL_VISIBLE);

    const openLightbox = (src, triggerEl) => {
        const idx = filteredItems.findIndex((item) => item.src === src);
        if (idx !== -1) {
            lastTriggerRef.current = triggerEl || document.activeElement;
            setLightboxIndex(idx);
        }
    };

    const closeLightbox = () => {
        setLightboxIndex(null);
        if (lastTriggerRef.current && typeof lastTriggerRef.current.focus === 'function') {
            setTimeout(() => lastTriggerRef.current?.focus(), 0);
        }
    };

    const showPrev = (e) => {
        if (e) e.stopPropagation();
        setLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1));
    };

    const showNext = (e) => {
        if (e) e.stopPropagation();
        setLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1));
    };

    const handleTouchStart = (e) => {
        touchStartX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e) => {
        if (touchStartX.current === null) return;
        const delta = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(delta) > 45) {
            if (delta > 0) showPrev();
            else showNext();
        }
        touchStartX.current = null;
    };

    useEffect(() => {
        if (lightboxIndex === null) return;
        closeBtnRef.current?.focus();
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') setLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1));
            if (e.key === 'ArrowRight') setLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1));
        };
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [lightboxIndex, filteredItems.length]);

    const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

    return (
        <section className="gallery-section section-padding" style={{ background: '#faf8f5' }}>
            <div className="container">
                <div className="section-header-center">
                    <span className="section-eyebrow">Visual Showcase</span>
                    <h2 className="section-title text-center">Our Gallery</h2>
                    <p className="section-subtitle text-center" style={{ marginBottom: 0 }}>
                        A glimpse into our daily fresh catches, hygienic prep, and crispy Saturday fries.
                    </p>
                </div>

                <div className="gallery-filters" role="tablist" aria-label="Filter gallery items">
                    {[
                        { id: 'all', label: 'All' },
                        { id: 'image', label: 'Photos' },
                        { id: 'video', label: 'Videos' },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            id={`tab-${tab.id}`}
                            aria-selected={filter === tab.id}
                            aria-controls="gallery-tabpanel"
                            className={`gallery-filter-btn ${filter === tab.id ? 'active' : ''}`}
                            onClick={() => {
                                setFilter(tab.id);
                                setShowAll(false);
                                setLightboxIndex(null);
                            }}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div
                    id="gallery-tabpanel"
                    role="tabpanel"
                    aria-labelledby={`tab-${filter}`}
                    className="gallery-grid"
                >
                    {visibleItems.map((item, index) => (
                        <div key={`${item.src}-${index}`} className="gallery-item scroll-animate">
                            {item.type === 'video' ? (
                                <VideoCard
                                    src={item.src}
                                    alt={item.alt}
                                    poster={item.poster}
                                    onExpand={(e) => openLightbox(item.src, e.currentTarget)}
                                />
                            ) : (
                                <GalleryImage item={item} onOpen={openLightbox} />
                            )}
                        </div>
                    ))}
                </div>

                {filteredItems.length > INITIAL_VISIBLE && (
                    <div className="gallery-actions">
                        <button
                            type="button"
                            className="btn-secondary"
                            onClick={() => setShowAll((prev) => !prev)}
                        >
                            {showAll ? 'Show Less' : 'View All'}
                        </button>
                    </div>
                )}
            </div>

            {activeItem && (
                <div
                    className="lightbox-backdrop"
                    onClick={closeLightbox}
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                    role="dialog"
                    aria-modal="true"
                    aria-label={activeItem.alt}
                >
                    <button
                        ref={closeBtnRef}
                        type="button"
                        className="lightbox-close"
                        onClick={closeLightbox}
                        aria-label="Close media preview"
                    >
                        <X size={26} />
                    </button>

                    <button
                        type="button"
                        className="lightbox-nav lightbox-prev"
                        onClick={showPrev}
                        aria-label="Previous item"
                    >
                        <ChevronLeft size={28} />
                    </button>

                    <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                        {activeItem.type === 'video' ? (
                            <video
                                src={activeItem.src}
                                poster={activeItem.poster}
                                controls
                                autoPlay
                                playsInline
                                className="lightbox-img"
                            />
                        ) : (
                            <img
                                src={activeItem.src}
                                alt={activeItem.alt}
                                className="lightbox-img"
                            />
                        )}
                        <p className="lightbox-caption">
                            {activeItem.alt} ({lightboxIndex + 1} / {filteredItems.length})
                        </p>
                    </div>

                    <button
                        type="button"
                        className="lightbox-nav lightbox-next"
                        onClick={showNext}
                        aria-label="Next item"
                    >
                        <ChevronRight size={28} />
                    </button>
                </div>
            )}
        </section>
    );
};

export default Gallery;
