import React, { useState, useEffect, useRef, useCallback } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import logo from "../Images/logo.png";
import "./Navbar.css";

const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Order", path: "/order" },
    { name: "Contact", path: "/contact" },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");
    const [markerStyle, setMarkerStyle] = useState({ left: 0, width: 0, opacity: 0 });
    const navListRef = useRef(null);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const moveMarker = useCallback((element) => {
        if (!element || !navListRef.current || window.innerWidth <= 880) return;

        const parentRect = navListRef.current.getBoundingClientRect();
        const elementRect = element.getBoundingClientRect();

        setMarkerStyle({
            left: elementRect.left - parentRect.left,
            width: elementRect.width,
            opacity: 1,
        });
    }, []);

    const resetMarker = useCallback(() => {
        if (window.innerWidth <= 880) {
            setMarkerStyle((prev) => ({ ...prev, opacity: 0 }));
            return;
        }
        const activeLink = navListRef.current?.querySelector(".nav-link.active");
        if (activeLink) {
            moveMarker(activeLink);
        } else {
            setMarkerStyle((prev) => ({ ...prev, opacity: 0 }));
        }
    }, [moveMarker]);

    useEffect(() => {
        const timer = setTimeout(resetMarker, 50);
        window.addEventListener("resize", resetMarker);
        return () => {
            clearTimeout(timer);
            window.removeEventListener("resize", resetMarker);
        };
    }, [location.pathname, scrolled, resetMarker]);

    // Close drawer on route change
    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname]);

    // Lock body scroll & handle Escape when mobile menu is open
    useEffect(() => {
        document.body.style.overflow = isOpen ? "hidden" : "";
        const handleKeyDown = (e) => {
            if (e.key === "Escape") setIsOpen(false);
        };
        if (isOpen) {
            window.addEventListener("keydown", handleKeyDown);
        }
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen]);

    const toggleMenu = () => setIsOpen((prev) => !prev);
    const toggleTheme = () => {
        const nextTheme = theme === "dark" ? "light" : "dark";
        document.documentElement.dataset.theme = nextTheme;
        document.documentElement.style.colorScheme = nextTheme;
        localStorage.setItem("queensons-theme", nextTheme);
        document.querySelector('meta[name="theme-color"]')?.setAttribute(
            "content",
            nextTheme === "dark" ? "#09191d" : "#fff7e8"
        );
        setTheme(nextTheme);
    };

    return (
        <nav className={`navbar ${scrolled ? "scrolled" : ""}`} aria-label="Primary Navigation">
            <div className="container nav-container">
                <Link to="/" className="nav-logo" aria-label="Queensons Foods Home">
                    <img src={logo} alt="Queensons Foods Logo" className="logo-img" />
                    <span className="logo-text">Queensons Foods</span>
                </Link>

                <div className={`nav-menu ${isOpen ? "active" : ""}`}>
                    <button
                        type="button"
                        className="menu-close"
                        onClick={() => setIsOpen(false)}
                        aria-label="Close navigation menu"
                    >
                        <X size={24} />
                    </button>

                    <div
                        className="nav-list"
                        ref={navListRef}
                        onMouseLeave={resetMarker}
                    >
                        <div
                            className="nav-marker"
                            style={{
                                left: `${markerStyle.left}px`,
                                width: `${markerStyle.width}px`,
                                opacity: markerStyle.opacity,
                            }}
                        />
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
                                onClick={() => setIsOpen(false)}
                                onMouseEnter={(e) => moveMarker(e.currentTarget)}
                            >
                                {link.name}
                            </NavLink>
                        ))}
                    </div>

                    <div className="mobile-cta">
                        <Link
                            to="/order"
                            className="btn-primary mobile-cta-btn"
                            onClick={() => setIsOpen(false)}
                        >
                            Order Now
                        </Link>
                    </div>
                </div>

                <div className="nav-actions">
                    <button
                        type="button"
                        className="theme-toggle"
                        onClick={toggleTheme}
                        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                        title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                    >
                        {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
                    </button>

                    <div className="desktop-cta">
                        <Link to="/order" className="btn-primary nav-cta-btn">
                            Order Now
                        </Link>
                    </div>

                    <button
                        type="button"
                        className="menu-toggle"
                        onClick={toggleMenu}
                        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={isOpen}
                    >
                        <Menu size={26} />
                    </button>
                </div>
            </div>

            <div
                className={`nav-overlay ${isOpen ? "active" : ""}`}
                onClick={() => setIsOpen(false)}
                aria-hidden="true"
            />
        </nav>
    );
};

export default Navbar;
