import React, { Suspense, lazy } from 'react';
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

function App() {
    return (
        <Router>
            <ScrollToTop />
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
