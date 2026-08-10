export const BRAND = {
  name: 'RajToursTravels',
  phone: '+91 7355209080',
  phoneRaw: '917355209080',
  email: 'booking@rajtourstravels.com',
  address: 'Connaught Place, New Delhi, India',
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Fleet', to: '/fleet' },
  { label: 'Outstation', to: '/outstation' },
  { label: 'Contact', to: '/contact' },
];

export const FEATURES = [
  { title: 'Professional Drivers', desc: 'Verified, courteous & experienced chauffeurs.', icon: 'driver' },
  { title: 'No Hidden Charges', desc: 'Transparent, upfront pricing every time.', icon: 'rupee' },
  { title: '24x7 Support', desc: 'Round-the-clock customer assistance.', icon: 'headset' },
  { title: 'GPS Enabled', desc: 'Live tracking for a safer journey.', icon: 'gps' },
  { title: 'Sanitized Cabs', desc: 'Deep-cleaned vehicles before every trip.', icon: 'sparkles' },
  { title: 'Instant Booking', desc: 'Confirmed cab in just a few clicks.', icon: 'bolt' },
  { title: 'Airport Pickup', desc: 'On-time meet & greet at every terminal.', icon: 'plane' },
  { title: 'Corporate Billing', desc: 'Monthly invoicing for business travel.', icon: 'briefcase' },
];

export const DESTINATIONS = [
  {
    from: 'Delhi', to: 'Agra', price: 2299, distance: '233 km', duration: '3.5 hrs',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80',
  },
  {
    from: 'Delhi', to: 'Jaipur', price: 2499, distance: '281 km', duration: '5 hrs',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80',
  },
  {
    from: 'Delhi', to: 'Haridwar', price: 2199, distance: '220 km', duration: '4.5 hrs',
    image: 'https://images.unsplash.com/photo-1561361058-c24cecae35ca?auto=format&fit=crop&w=800&q=80',
  },
  {
    from: 'Delhi', to: 'Rishikesh', price: 2399, distance: '240 km', duration: '5 hrs',
    image: 'https://images.unsplash.com/photo-1591601435573-2f6c4c9b7f7f?auto=format&fit=crop&w=800&q=80',
  },
  {
    from: 'Delhi', to: 'Chandigarh', price: 2499, distance: '245 km', duration: '4.5 hrs',
    image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=800&q=80',
  },
  {
    from: 'Delhi', to: 'Manali', price: 5099, distance: '540 km', duration: '11 hrs',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
  },
];

export const FLEET = [
  {
    name: 'Swift Dzire', category: 'Sedan', rate: 11, seats: 4,
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80',
    features: ['AC', 'Music System', '2 Luggage'],
  },
  {
    name: 'Ertiga', category: 'MUV', rate: 15, seats: 6,
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=800&q=80',
    features: ['AC', 'Extra Legroom', '4 Luggage'],
  },
  {
    name: 'Innova', category: 'SUV', rate: 16, seats: 6,
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
    features: ['AC', 'Push-back Seats', '5 Luggage'],
  },
  {
    name: 'Innova Crysta', category: 'Premium SUV', rate: 18, seats: 6,
    image: 'https://images.unsplash.com/photo-1568844293986-8d0400bd4745?auto=format&fit=crop&w=800&q=80',
    features: ['AC', 'Captain Seats', 'Premium Interiors'],
  },
  {
    name: 'Fortuner', category: 'Luxury SUV', rate: 45, seats: 6,
    image: 'https://images.unsplash.com/photo-1533106418989-88406c7cc8ca?auto=format&fit=crop&w=800&q=80',
    features: ['AC', 'Luxury Cabin', 'Chauffeur Driven'],
  },
  {
    name: 'Tempo Traveller', category: 'Group Travel', rate: 25, seats: 12,
    image: 'https://images.unsplash.com/photo-1591361796933-6d8e0c6a3c1e?auto=format&fit=crop&w=800&q=80',
    features: ['AC', 'Pushback Seats', 'Group Trips'],
  },
];

export const STATS = [
  { label: 'Vehicles', value: '500+' },
  { label: 'Trips Completed', value: '20,000+' },
  { label: 'Happy Customers', value: '10,000+' },
  { label: 'Cities Covered', value: '150+' },
];

export const TESTIMONIALS = [
  {
    name: 'Ankit Sharma', location: 'Delhi', rating: 5,
    text: 'Booked a cab for Delhi to Manali, the driver was extremely professional and the car was spotless. Highly recommend RajToursTravels!',
  },
  {
    name: 'Priya Verma', location: 'Jaipur', rating: 5,
    text: 'Used their airport pickup service - driver was waiting on time with a placard. Smooth, safe and affordable.',
  },
  {
    name: 'Rohit Malhotra', location: 'Gurugram', rating: 5,
    text: 'Our company now uses RajToursTravels for all corporate travel. Transparent billing and always reliable.',
  },
  {
    name: 'Sneha Kapoor', location: 'Agra', rating: 4,
    text: 'Great experience on our Delhi-Agra round trip. No hidden charges, exactly as quoted. Will book again.',
  },
];

export const FAQS = [
  {
    q: 'How do I book a taxi with RajToursTravels?',
    a: 'Simply use the booking form on our homepage - choose One Way or Round Trip, enter your pickup/drop details, and click "Get Instant Quote". Our team will confirm your booking within minutes.',
  },
  {
    q: 'Are there any hidden charges?',
    a: 'No. The fare quoted at the time of booking is final and includes driver allowance, fuel and toll as per the package selected. State taxes (if applicable) are shown upfront.',
  },
  {
    q: 'Can I book an outstation one-way trip?',
    a: 'Yes, we offer both one-way and round-trip outstation packages across 150+ cities with transparent per-km pricing.',
  },
  {
    q: 'Do you provide airport pickup and drop service?',
    a: 'Yes, our drivers track your flight status and wait at the terminal with a name placard, so you never have to wait.',
  },
  {
    q: 'Is corporate billing available?',
    a: 'Yes, we offer monthly consolidated invoicing and dedicated account management for corporate clients.',
  },
  {
    q: 'What safety measures are followed?',
    a: 'All our vehicles are GPS-enabled and sanitized before every trip, and drivers are background-verified for your safety.',
  },
];

export const OUTSTATION_PACKAGES = [
  { title: 'One Way Drop', desc: 'Pay only for the distance travelled, no return fare.' },
  { title: 'Round Trip', desc: 'Best for multi-day trips with a dedicated cab & driver.' },
  { title: 'Hill Station Specials', desc: 'Expert drivers trained for mountain routes.' },
  { title: 'Multi-City Tours', desc: 'Custom itineraries covering multiple destinations.' },
];
