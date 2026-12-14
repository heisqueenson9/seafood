import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import MusicPlayer from './components/MusicPlayer';
import ScrollToTop from './components/ScrollToTop';

// Lazy-loaded Pages
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Order = lazy(() => import('./pages/Order'));
const Contact = lazy(() => import('./pages/Contact'));

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    render() {
        if (this.state.hasError) {
            return (
                <section className="page-container" style={{ textAlign: 'center' }}>
                    <div className="container" style={{ maxWidth: '520px' }}>
                        <span className="section-eyebrow">Something Went Wrong</span>
                        <h1 className="section-title">Unable to Load Page</h1>
                        <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
                            Please refresh the page or return to the home screen.
                        </p>
                        <button
                            type="button"
                            className="btn-primary"
                            onClick={() => window.location.assign('/')}
                        >
                            Reload Home
                        </button>
                    </div>
                </section>
            );
        }
        return this.props.children;
    }
}

function PageLoader() {
    return (
        <div className="page-container" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
            Loading...
        </div>
    );
}

function NotFound() {
    return (
        <section className="page-container" style={{ textAlign: 'center' }}>
            <div className="container" style={{ maxWidth: '540px' }}>
                <span className="section-eyebrow">404</span>
                <h1 className="section-title">Page Not Found</h1>
                <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
                    Sorry, the page you are looking for does not exist or has been moved.
                </p>
                <Link to="/" className="btn-primary">Back to Home</Link>
            </div>
        </section>
    );
}

function AnimatedRoutes() {
    const location = useLocation();

    return (
        <AnimatePresence mode="wait">
            <Suspense fallback={<PageLoader />}>
                <Routes location={location} key={location.pathname}>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/order" element={<Order />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </Suspense>
        </AnimatePresence>
    );
}

function FloatingActionGuard() {
    useEffect(() => {
        let frameId = 0;
        const contentSelector = [
            'main :is(h1, h2, h3, h4, h5, h6, p, span, li, a, button, label, input, select, textarea)',
            'footer :is(h1, h2, h3, h4, h5, h6, p, span, li, a, button, label, input, select, textarea)',
        ].join(', ');

        const updateVisibility = () => {
            if (frameId) window.cancelAnimationFrame(frameId);
            frameId = window.requestAnimationFrame(() => {
                frameId = 0;
                const floatingActions = document.querySelectorAll('.music-player, .floating-whatsapp');
                const content = [...document.querySelectorAll(contentSelector)];
                const isObstructingContent = [...floatingActions].some((action) => {
                    const actionRect = action.getBoundingClientRect();
                    if (!actionRect.width || !actionRect.height) return false;

                    return content.some((element) => {
                        const rect = element.getBoundingClientRect();
                        const overlaps = (
                            rect.width > 0 &&
                            rect.height > 0 &&
                            rect.right > actionRect.left + 1 &&
                            rect.left < actionRect.right - 1 &&
                            rect.bottom > actionRect.top + 1 &&
                            rect.top < actionRect.bottom - 1
                        );
                        if (!overlaps) return false;

                        const style = window.getComputedStyle(element);
                        return style.display !== 'none' && style.visibility !== 'hidden';
                    });
                });

                document.body.classList.toggle('floating-actions-obscured', isObstructingContent);
            });
        };

        const contentObserver = new MutationObserver(updateVisibility);
        const mainContent = document.querySelector('main');
        if (mainContent) {
            contentObserver.observe(mainContent, { childList: true, characterData: true, subtree: true });
        }

        window.addEventListener('scroll', updateVisibility, { passive: true });
        window.addEventListener('resize', updateVisibility);
        updateVisibility();

        return () => {
            if (frameId) window.cancelAnimationFrame(frameId);
            contentObserver.disconnect();
            window.removeEventListener('scroll', updateVisibility);
            window.removeEventListener('resize', updateVisibility);
            document.body.classList.remove('floating-actions-obscured');
        };
    }, []);

    return null;
}

function App() {
    return (
        <Router>
            <ScrollToTop />
            <FloatingActionGuard />
            <a href="#main-content" className="skip-link">Skip to main content</a>
            <Navbar />
            <main id="main-content" className="main-content" style={{ minHeight: 'calc(100vh - 300px)' }}>
                <ErrorBoundary>
                    <AnimatedRoutes />
                </ErrorBoundary>
            </main>
            <MusicPlayer />
            <FloatingWhatsApp />
            <Footer />
        </Router>
    );
}

export default App;
