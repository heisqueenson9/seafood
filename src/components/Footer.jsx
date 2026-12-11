import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Video, Mail, Phone, MapPin, Clock, Wallet } from 'lucide-react';
import logo from "../Images/logo.png";
import './Footer.css';

const Footer = () => {
    return (
        <footer className="site-footer">
            <div className="container footer-grid">
                <div className="footer-col brand">
                    <div className="footer-logo-container">
                        <img src={logo} alt="Queensons Foods Logo" className="footer-logo-img" />
                        <h3 className="footer-logo">Queensons Foods</h3>
                    </div>
                    <p className="footer-motto">Deliciously Fresh Seafood.</p>
                    <p className="footer-payment">
                        <Wallet size={15} aria-hidden="true" />
                        <span>MTN MoMo • Telecel Cash • AT money</span>
                    </p>
                    <div className="social-links">
                        <a href="https://www.tiktok.com/@queensonsfood" target="_blank" rel="noopener noreferrer" aria-label="Queensons Foods on TikTok"><Video size={20} /></a>
                        <a href="https://www.instagram.com/queensonsfoods" target="_blank" rel="noopener noreferrer" aria-label="Queensons Foods on Instagram"><Instagram size={20} /></a>
                        <a href="https://www.facebook.com/share/17roUtjmyC" target="_blank" rel="noopener noreferrer" aria-label="Queensons Foods on Facebook"><Facebook size={20} /></a>
                    </div>
                </div>

                <div className="footer-col links">
                    <h4>Quick Links</h4>
                    <Link to="/">Home</Link>
                    <Link to="/about">About Us</Link>
                    <Link to="/services">Services &amp; Menu</Link>
                    <Link to="/order">Order Now</Link>
                    <Link to="/contact">Contact</Link>
                </div>

                <div className="footer-col contact">
                    <h4>Contact &amp; Hours</h4>
                    <p><MapPin size={16} aria-hidden="true" /> Top Base Rd, Gbawe, Ghana</p>
                    <p>
                        <Clock size={16} aria-hidden="true" />
                        <span>Mon–Fri: 8am – 6pm • Sat: 8am – 8pm (Fry Day)</span>
                    </p>
                    <p>
                        <Phone size={16} aria-hidden="true" />
                        <span className="footer-contact-links">
                            <a href="tel:+233248848770">024 884 8770</a>
                            <span aria-hidden="true">/</span>
                            <a href="tel:+233248990319">024 899 0319</a>
                        </span>
                    </p>
                    <p>
                        <Mail size={16} aria-hidden="true" />
                        <a href="mailto:fiifiqueenson@gmail.com">fiifiqueenson@gmail.com</a>
                    </p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Queensons Foods. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
