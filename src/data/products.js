import grouperImg from '../Images/photo_3_2026-02-17_15-06-33.jpg';
import snapperImg from '../Images/photo_17_2026-02-17_15-06-33.jpg';
import cassavaImg from '../Images/photo_5_2026-02-17_15-06-33.jpg';
import prawnsImg from '../Images/photo_13_2026-02-17_15-06-33.jpg';
import friedSquidImg from '../Images/photo_9_2026-02-17_15-06-33.jpg';
import octopusImg from '../Images/octopus.png';

export const products = [
    {
        id: 'grouper',
        name: 'Grouper Fish',
        price: 120,
        unit: 'kg',
        badge: 'Best Seller',
        defaultPrep: 'Fresh (Raw)',
        description: 'Firm, flaky white meat — whole, scaled, or custom-filleted daily.',
        image: grouperImg,
    },
    {
        id: 'red-snapper',
        name: 'Red Snapper',
        price: 110,
        unit: 'kg',
        badge: 'Wild Caught',
        defaultPrep: 'Fresh (Raw)',
        description: 'Sweet, mild flavor ideal for grilling, steaming, or traditional stews.',
        image: snapperImg,
    },
    {
        id: 'cassava-fish',
        name: 'Cassava Fish',
        price: 95,
        unit: 'kg',
        badge: 'Daily Fresh',
        defaultPrep: 'Fresh (Raw)',
        description: 'Rich, meaty texture loved for banku, kenkey, and grilled platters.',
        image: cassavaImg,
    },
    {
        id: 'prawns',
        name: 'Prawns',
        price: 160,
        unit: 'kg',
        badge: 'Cleaned Option',
        defaultPrep: 'Fresh (Raw)',
        description: 'Jumbo coastal prawns — available whole or deveined on request.',
        image: prawnsImg,
    },
    {
        id: 'octopus',
        name: 'Octopus',
        price: 130,
        unit: 'kg',
        badge: 'Chef Pick',
        defaultPrep: 'Fresh (Raw)',
        description: 'Tenderized and hygienically packed, ready for grilling or frying.',
        image: octopusImg,
    },
    {
        id: 'squid',
        name: 'Squid',
        price: 115,
        unit: 'platter',
        badge: 'Saturday Fry',
        defaultPrep: 'Fried (Ready to Eat)',
        description: 'Crisp golden calamari rings seasoned to perfection on Saturdays.',
        image: friedSquidImg,
    },
];
