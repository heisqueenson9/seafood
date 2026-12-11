import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, ShoppingBag, Plus, Minus, Trash2, Copy, ExternalLink, Wallet } from 'lucide-react';
import { products } from '../data/products';
import '../components/Booking.css';

const validPreps = ['Fresh (Raw)', 'Fried (Ready to Eat)'];
const productNames = [
    ...products.map((p) => p.name),
    'Fish Fillets',
    'Kingklip',
    'Tuna Chunks',
    'Other',
];
const priceMap = Object.fromEntries(products.map((p) => [p.name, { price: p.price, unit: p.unit }]));

const Order = () => {
    const today = new Date().toISOString().split('T')[0];
    const [searchParams] = useSearchParams();

    const initialItem = searchParams.get('item');
    const initialPrep = searchParams.get('prep');

    const [fulfillment, setFulfillment] = useState('Delivery');
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        location: '',
        notes: '',
        date: today,
    });

    const [cartItems, setCartItems] = useState([
        {
            seafood: productNames.includes(initialItem) ? initialItem : 'Grouper Fish',
            quantity: 1,
            unit: priceMap[initialItem]?.unit || 'kg',
            prep: validPreps.includes(initialPrep) ? initialPrep : 'Fresh (Raw)',
        },
    ]);

    const [confirmed, setConfirmed] = useState(false);
    const [lastOrderUrl, setLastOrderUrl] = useState('');
    const [lastOrderText, setLastOrderText] = useState('');
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (initialItem && productNames.includes(initialItem)) {
            setCartItems([
                {
                    seafood: initialItem,
                    quantity: 1,
                    unit: priceMap[initialItem]?.unit || 'kg',
                    prep: validPreps.includes(initialPrep) ? initialPrep : 'Fresh (Raw)',
                },
            ]);
        }
    }, [initialItem, initialPrep]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const updateCartItem = (index, field, value) => {
        setCartItems((prev) =>
            prev.map((item, i) => {
                if (i !== index) return item;
                if (field === 'seafood') {
                    return {
                        ...item,
                        seafood: value,
                        unit: priceMap[value]?.unit || item.unit,
                    };
                }
                return { ...item, [field]: value };
            })
        );
    };

    const addCartItem = () => {
        setCartItems((prev) => [
            ...prev,
            { seafood: 'Red Snapper', quantity: 1, unit: 'kg', prep: 'Fresh (Raw)' },
        ]);
    };

    const removeCartItem = (index) => {
        if (cartItems.length === 1) return;
        setCartItems((prev) => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const itemsLines = cartItems
            .map(
                (item, idx) =>
                    `${idx + 1}. ${item.seafood} — ${item.quantity} ${item.unit} (${item.prep})`
            )
            .join('\n');

        const rawMessage = [
            '*Order from Queensons Foods Website*',
            '---------------------',
            `*Name:* ${formData.name}`,
            `*Phone:* ${formData.phone}`,
            `*Fulfillment:* ${fulfillment}`,
            fulfillment === 'Delivery'
                ? `*Delivery Location:* ${formData.location}`
                : '*Pickup:* Top Base Rd, Gbawe',
            `*Preferred Date:* ${formData.date}`,
            '---------------------',
            '*Items:*',
            itemsLines,
            '---------------------',
            `*Notes:* ${formData.notes || 'None'}`,
        ]
            .filter(Boolean)
            .join('\n');

        const url = `https://wa.me/233248848770?text=${encodeURIComponent(rawMessage)}`;
        setLastOrderUrl(url);
        setLastOrderText(rawMessage);
        setCopied(false);

        window.open(url, '_blank', 'noopener,noreferrer');
        setConfirmed(true);
    };

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(lastOrderText);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            // Clipboard may be unavailable in restricted contexts
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="booking-section page-container"
        >
            <div className="container booking-container">
                <div className="booking-card">
                    {confirmed ? (
                        <motion.div
                            initial={{ scale: 0.96, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="success-state"
                        >
                            <div className="success-icon-wrapper">
                                <Check size={40} />
                            </div>
                            <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem', color: '#16a34a' }}>Order Ready!</h1>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                                If WhatsApp did not open automatically, use the button below or copy your order summary.
                            </p>

                            <div className="success-actions">
                                <a
                                    href={lastOrderUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="whatsapp-btn"
                                    style={{ marginTop: 0 }}
                                >
                                    <ExternalLink size={18} />
                                    Open in WhatsApp
                                </a>

                                <button
                                    type="button"
                                    className="btn-secondary"
                                    onClick={handleCopy}
                                    style={{ width: '100%' }}
                                >
                                    <Copy size={17} style={{ marginRight: '0.5rem' }} />
                                    {copied ? 'Copied Order Summary!' : 'Copy Order Summary'}
                                </button>

                                <button
                                    type="button"
                                    className="btn-primary"
                                    onClick={() => setConfirmed(false)}
                                    style={{ width: '100%', padding: '0.9rem' }}
                                >
                                    Place Another Order
                                </button>
                            </div>
                        </motion.div>
                    ) : (
                        <>
                            <div className="booking-header">
                                <span className="section-eyebrow">Quick Checkout</span>
                                <h1>Place Your Order</h1>
                                <p>Add one or more seafood items below and send your order straight to our WhatsApp desk.</p>
                            </div>

                            <form onSubmit={handleSubmit} className="booking-form">
                                {/* Multi-Item Cart Builder */}
                                <div className="cart-section">
                                    <div className="cart-section-header">
                                        <span className="cart-section-title">Your Seafood Items</span>
                                        <button
                                            type="button"
                                            className="add-item-btn"
                                            onClick={addCartItem}
                                        >
                                            <Plus size={16} /> Add Item
                                        </button>
                                    </div>

                                    <div className="cart-items-list">
                                        {cartItems.map((item, idx) => (
                                            <div key={idx} className="cart-item-row">
                                                <div className="cart-item-top">
                                                    <div className="form-group" style={{ marginBottom: 0, flex: 1 }}>
                                                        <label htmlFor={`seafood-${idx}`}>Seafood</label>
                                                        <select
                                                            id={`seafood-${idx}`}
                                                            value={item.seafood}
                                                            onChange={(e) => updateCartItem(idx, 'seafood', e.target.value)}
                                                            className="form-input"
                                                        >
                                                            {productNames.map((name) => (
                                                                <option key={name} value={name}>
                                                                    {name}
                                                                </option>
                                                            ))}
                                                        </select>
                                                    </div>

                                                    {cartItems.length > 1 && (
                                                        <button
                                                            type="button"
                                                            className="remove-item-btn"
                                                            onClick={() => removeCartItem(idx)}
                                                            aria-label={`Remove ${item.seafood}`}
                                                        >
                                                            <Trash2 size={18} />
                                                        </button>
                                                    )}
                                                </div>

                                                <div className="cart-item-controls">
                                                    <div className="form-group" style={{ marginBottom: 0 }}>
                                                        <label>Quantity</label>
                                                        <div className="qty-stepper">
                                                            <button
                                                                type="button"
                                                                aria-label="Decrease quantity"
                                                                onClick={() => updateCartItem(idx, 'quantity', Math.max(1, item.quantity - 1))}
                                                            >
                                                                <Minus size={15} />
                                                            </button>
                                                            <span>{item.quantity}</span>
                                                            <button
                                                                type="button"
                                                                aria-label="Increase quantity"
                                                                onClick={() => updateCartItem(idx, 'quantity', item.quantity + 1)}
                                                            >
                                                                <Plus size={15} />
                                                            </button>
                                                        </div>
                                                    </div>

                                                    <div className="form-group" style={{ marginBottom: 0 }}>
                                                        <label htmlFor={`unit-${idx}`}>Unit</label>
                                                        <select
                                                            id={`unit-${idx}`}
                                                            value={item.unit}
                                                            onChange={(e) => updateCartItem(idx, 'unit', e.target.value)}
                                                            className="form-input"
                                                        >
                                                            <option value="kg">kg</option>
                                                            <option value="platter">platter</option>
                                                            <option value="box">box</option>
                                                        </select>
                                                    </div>

                                                    <div className="form-group" style={{ marginBottom: 0 }}>
                                                        <label htmlFor={`prep-${idx}`}>Preparation</label>
                                                        <select
                                                            id={`prep-${idx}`}
                                                            value={item.prep}
                                                            onChange={(e) => updateCartItem(idx, 'prep', e.target.value)}
                                                            className="form-input"
                                                        >
                                                            {validPreps.map((prep) => (
                                                                <option key={prep} value={prep}>{prep}</option>
                                                            ))}
                                                        </select>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                </div>

                                {/* Fulfillment Toggle */}
                                <div className="form-group" style={{ marginBottom: 0 }}>
                                    <label>Order Type</label>
                                    <div className="fulfillment-toggle" role="group" aria-label="Order fulfillment type">
                                        {['Delivery', 'Pickup (Gbawe)'].map((option) => (
                                            <button
                                                key={option}
                                                type="button"
                                                className={`fulfillment-btn ${fulfillment === option ? 'active' : ''}`}
                                                onClick={() => setFulfillment(option)}
                                            >
                                                {option}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="form-row">
                                    <div className="form-group" style={{ marginBottom: 0 }}>
                                        <label htmlFor="order-name">Full Name</label>
                                        <input
                                            id="order-name"
                                            type="text"
                                            name="name"
                                            autoComplete="name"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="Enter your full name"
                                        />
                                    </div>

                                    <div className="form-group" style={{ marginBottom: 0 }}>
                                        <label htmlFor="order-phone">Phone Number</label>
                                        <input
                                            id="order-phone"
                                            type="tel"
                                            name="phone"
                                            inputMode="tel"
                                            autoComplete="tel"
                                            required
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="024 XXX XXXX"
                                        />
                                    </div>
                                </div>

                                <div className="form-row">
                                    {fulfillment === 'Delivery' && (
                                        <div className="form-group" style={{ marginBottom: 0 }}>
                                            <label htmlFor="order-location">Delivery Location</label>
                                            <input
                                                id="order-location"
                                                type="text"
                                                name="location"
                                                autoComplete="street-address"
                                                required
                                                value={formData.location}
                                                onChange={handleChange}
                                                className="form-input"
                                                placeholder="Top Base Rd, Gbawe..."
                                            />
                                        </div>
                                    )}

                                    <div className="form-group" style={{ marginBottom: 0 }}>
                                        <label htmlFor="order-date">Preferred Date</label>
                                        <input
                                            id="order-date"
                                            type="date"
                                            name="date"
                                            min={today}
                                            required
                                            value={formData.date}
                                            onChange={handleChange}
                                            className="form-input"
                                        />
                                    </div>
                                </div>

                                <div className="form-group" style={{ marginBottom: 0 }}>
                                    <label htmlFor="order-notes">Special Instructions</label>
                                    <textarea
                                        id="order-notes"
                                        name="notes"
                                        value={formData.notes}
                                        onChange={handleChange}
                                        className="form-input"
                                        rows="3"
                                        placeholder="Any allergies, scaling, or specific cuts?"
                                    ></textarea>
                                </div>

                                <div className="payment-note">
                                    <Wallet size={16} aria-hidden="true" />
                                    <span>Pay via <strong>MTN MoMo</strong>, <strong>Telecel Cash</strong>, or <strong>Cash on Delivery</strong></span>
                                </div>

                                <button type="submit" className="whatsapp-btn">
                                    <ShoppingBag size={20} />
                                    Send Order via WhatsApp
                                </button>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default Order;
