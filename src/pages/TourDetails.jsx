// src/pages/TourDetails.jsx
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import BookingReceipt from './BookingReceipt';
import { createBookingReference, formatBookingReceiptMessage } from './bookingReceiptUtils';
import { createBookingReceiptImage } from './bookingReceiptImage.js';
import TravelDateInput from './TravelDateInput';
import { useLanguage } from '../i18n/useLanguage.js';
import { translatePhrase } from '../i18n/translatePhrase.js';
import NotFound from '../pages/NotFound';
import heroImages from '../config/heroImages';
import { 
  MapPin, Clock, Star, Users, 
  CheckCircle2, XCircle, ChevronLeft, ChevronRight, 
  Mail, Heart, ArrowRight,
  ShieldCheck, Headset, Gem, TreePalm, Handshake, Hotel,
  User, Phone
} from 'lucide-react';

// ==========================================
// 1. DATA YA TOURS ZOTE
// ==========================================
const toursData = {
  '1': {
    id: '1',
    title: 'Mnemba Atoll Snorkeling Tour',
    location: 'Mnemba Atoll, Zanzibar', rating: 5.0, reviews: 684,
    price: 55, duration: '3–4 Hours', group: 'Private & Group', age: 'All Ages',
    description: 'Discover the marine environment around Mnemba Atoll on a boat and guided snorkeling trip. Observe tropical fish, coral formations and other marine life.',
    features: ['Guided snorkeling', 'Tropical fish and coral', 'Boat excursion', 'Marine life interpretation'],
    included: ['Boat excursion, if confirmed', 'Local tour guide', 'Snorkeling equipment, if confirmed', 'Safety briefing', 'Marine life interpretation'],
    excluded: ['Hotel transfers', 'Meals and drinks', 'Personal expenses', 'Tips', 'Additional activities not specified in the package'],
    images: ['/images/mnemba1.jpeg', '/images/mnnemba2.jpg', '/images/mnemba3.jpg']
  },
  '2': {
    id: '2',
    title: 'Stone Town City & Culture Tour',
    location: 'Stone Town, Zanzibar', rating: 4.9, reviews: 512,
    price: 30, duration: '2–3 Hours', group: 'Private & Group', age: 'All Ages',
    description: 'UNESCO World Heritage walking tour through historic Stone Town alleys, markets and landmarks.',
    features: ['UNESCO World Heritage site', 'House of Wonders', 'Freddie Mercury birthplace', 'Darajani Market'],
    included: ['Professional local guide', 'Guided walking tour', 'Historical and cultural explanations', 'Exploration of local streets and markets'],
    excluded: ['Entrance tickets to museums and historical attractions', 'Food and drinks', 'Transportation', 'Shopping expenses', 'Personal expenses', 'Tips'],
    images: ['/images/town1.jpeg', '/images/town2.jpg', '/images/town3.jpeg']
  },
  '3': {
    id: '3',
    title: 'Safari Blue Adventure',
    location: 'Menai Bay, Zanzibar', rating: 4.9, reviews: 723,
    price: 85, duration: '8 Hours', group: 'Private & Group', age: 'All Ages',
    description: 'Full-day ocean adventure with snorkeling, dolphins, seafood BBQ, and dhow sailing in Menai Bay.',
    features: ['Dolphin watching', 'Snorkeling at coral reefs', 'Seafood BBQ on sandbank', 'Dhow sailing'],
    images: ['https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=85&w=1200&auto=format&fit=crop','https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=85&w=1200&auto=format&fit=crop','https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=85&w=1200&auto=format&fit=crop']
  },
  '4': {
    id: '4',
    title: 'Jozani Wildlife Forest Tour',
    location: 'Jozani Forest, Zanzibar', rating: 4.7, reviews: 345,
    price: 30, duration: '2–3 Hours', group: 'Private & Group', age: 'All Ages',
    description: 'Encounter rare Red Colobus monkeys and explore mystical mangrove boardwalks in Zanzibar’s only national park.',
    features: ['Red Colobus monkeys', 'Mangrove boardwalk', 'Tropical forest walk', 'Bird watching'],
    included: ['Professional local tour guide', 'Guided forest experience', 'Wildlife and nature interpretation', 'Mangrove forest exploration'],
    excluded: ['National park entrance fees, unless agreed otherwise', 'Transportation', 'Meals and drinks', 'Personal expenses', 'Tips'],
    images: ['/images/jozani1.jpeg', '/images/jozani2.jpeg', '/images/jozani3.jpeg']
  },
  '5': {
    id: '5',
    title: 'Sunset Dhow Cruise',
    location: 'Nungwi & Kendwa, Zanzibar', rating: 4.9, reviews: 210,
    price: 20, duration: '3 Hours', group: 'Private & Group', age: 'All Ages',
    description: 'Sail on a traditional dhow at sunset with sparkling wine, snacks, and breathtaking ocean views.',
    features: ['Traditional dhow sailing', 'Stunning sunset views', 'Sparkling wine', 'Light snacks'],
    images: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=85&w=1200&auto=format&fit=crop','https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=85&w=1200&auto=format&fit=crop','https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=85&w=1200&auto=format&fit=crop']
  },
  '6': {
    id: '6',
    title: 'Nungwi Beach & Kitesurfing',
    location: 'Nungwi Beach, Zanzibar', rating: 4.8, reviews: 456,
    price: 95, duration: '8 Hours', group: 'Private & Group', age: 'All Ages',
    description: 'Enjoy Nungwi white sandy beaches and choose between an exciting kitesurfing lesson or a relaxing beach day.',
    features: ['Kitesurfing lesson', 'Beach relaxation', 'Water sports', 'Professional instructor'],
    images: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=85&w=1200&auto=format&fit=crop','https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=85&w=1200&auto=format&fit=crop','https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=85&w=1200&auto=format&fit=crop']
  },
  '7': {
    id: '7', title: 'Prison Island Tour', location: 'Prison Island, Zanzibar', rating: 4.7, reviews: 286,
    price: 45, duration: '3–4 Hours', group: 'Private & Group', age: 'All Ages',
    description: 'Visit historic Prison Island, meet giant 100-year-old tortoises, and snorkel in crystal-clear waters.',
    features: ['Giant Aldabra tortoises', 'Historic prison ruins', 'Snorkeling', 'Boat ride'],
    included: ['Boat transfer, if confirmed', 'Local tour guide', 'Guided island exploration', 'Historical and wildlife interpretation'],
    excluded: ['Island entrance fees, unless agreed otherwise', 'Meals and drinks', 'Hotel transfers', 'Personal expenses', 'Tips'],
    images: ['/images/prison1.jpeg', '/images/prison2.jpeg', '/images/prison3.jpeg']
  },
  '8': {
    id: '8', title: 'Zanzibar Spice Farm Tour', location: 'Zanzibar Spice Farms', rating: 4.9, reviews: 241,
    price: 30, duration: '2–3 Hours', group: 'Private & Group', age: 'All Ages',
    description: 'Discover Zanzibar’s spice heritage on a guided walk through a traditional farm. Learn about cloves, cinnamon, nutmeg and other tropical plants.',
    features: ['Guided spice farm walk', 'Learn about tropical spices', 'Local agricultural heritage', 'Optional tasting as arranged'],
    included: ['Local spice farm guide', 'Guided plantation experience', 'Educational explanations about spices', 'Spice and plant identification'],
    excluded: ['Transportation', 'Farm entrance fees, unless agreed otherwise', 'Meals and drinks', 'Personal shopping', 'Tips'],
    images: ['/images/pice1.jpeg', '/images/spice2.jpeg', '/images/spice 3.jpeg']
  },
  '9': {
    id: '9', title: 'The Rock Restaurant Experience', location: 'Michamvi, Zanzibar', rating: 4.8, reviews: 319,
    price: 75, duration: '3 Hours', group: 'Private & Group', age: 'All Ages',
    description: 'Dine at the iconic Rock Restaurant perched in the Indian Ocean with fresh seafood and stunning views.',
    features: ['Iconic ocean restaurant', '3-course seafood meal', 'Stunning ocean views', 'Round-trip transfers'],
    images: ['https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=85&w=1200&auto=format&fit=crop','https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=85&w=1200&auto=format&fit=crop','https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=85&w=1200&auto=format&fit=crop']
  },
  '10': {
    id: '10', title: 'Nakupenda Sandbank Tour', location: 'Nakupenda, Zanzibar', rating: 4.8, reviews: 294,
    price: 55, duration: '4–5 Hours', group: 'Private & Group', age: 'All Ages',
    description: 'Enjoy a boat excursion to Nakupenda Sandbank, with time to relax, swim and snorkel where sea conditions permit.',
    features: ['Sandbank experience', 'Swimming and relaxation', 'Snorkeling subject to conditions', 'Optional seafood lunch'],
    included: ['Boat excursion, if confirmed', 'Local tour guide', 'Sandbank experience', 'Snorkeling equipment, if confirmed'],
    excluded: ['Seafood lunch unless specified in booking', 'Hotel transfers', 'Personal expenses', 'Tips', 'Additional activities not mentioned in the booking'],
    images: ['/images/nakupenda1.jpg', '/images/nakupenda2.jpeg', '/images/nakupenda3.jpeg']
  },
  '11': {
    id: '11', title: 'Starfish Watching Adventure', location: 'Zanzibar Sandbank', rating: 4.7, reviews: 176,
    price: 30, duration: '3 Hours', group: 'Private & Group', age: 'All Ages',
    description: 'Discover beautiful starfish in shallow crystal waters at a secluded sandbank—perfect for families.',
    features: ['Starfish viewing', 'Shallow water walking', 'Marine conservation talk', 'Swimming'],
    images: ['https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=85&w=1200&auto=format&fit=crop','https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=85&w=1200&auto=format&fit=crop','https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=85&w=1200&auto=format&fit=crop']
  },
  '12': {
    id: '12', title: 'Salaam Cave & Turtles Tour', location: 'Southern Zanzibar', rating: 4.6, reviews: 112,
    price: 30, duration: '1–2 Hours', group: 'Private & Group', age: 'All Ages',
    description: 'Experience Salaam Cave, observe sea turtles and learn about marine conservation. Swimming is subject to site rules.',
    features: ['Cave experience', 'Sea turtle conservation', 'Observe the turtles', 'Swimming where permitted'],
    included: ['Local tour guide', 'Guided cave experience', 'Introduction to sea turtle conservation', 'Swimming experience where permitted'],
    excluded: ['Transportation', 'Entrance fees, unless agreed otherwise', 'Meals and drinks', 'Personal expenses', 'Tips'],
    images: ['/images/salamcave1.jpeg', '/images/salamcave2.jpeg', '/images/salamcave3.webp']
  },
  '13': {
    id: '13', title: 'Kuza Cave Cultural Experience', location: 'Jambiani, Zanzibar', rating: 4.7, reviews: 148,
    price: 65, duration: '3 Hours', group: 'Private & Group', age: 'All Ages',
    description: 'Explore a sacred cave with natural swimming pool, traditional drumming, and rich cultural history.',
    features: ['Sacred cave exploration', 'Natural swimming pool', 'Live drumming performance', 'Traditional healing stories'],
    images: ['https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=85&w=1200&auto=format&fit=crop','https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=85&w=1200&auto=format&fit=crop','https://images.unsplash.com/photo-1448375240586-882707db888b?q=85&w=1200&auto=format&fit=crop']
  },
  '14': {
    id: '14', title: 'Traditional Local Fishing Experience', location: 'Zanzibar Fishing Village', rating: 4.6, reviews: 87,
    price: 170, duration: '5 Hours', group: 'Private & Group', age: 'All Ages',
    description: 'Fish like a local using traditional techniques, visit fishing villages, and cook your catch for lunch.',
    features: ['Traditional fishing methods', 'Local fishing village visit', 'Cook your catch', 'Cultural immersion'],
    images: ['https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=85&w=1200&auto=format&fit=crop','https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=85&w=1200&auto=format&fit=crop','https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=85&w=1200&auto=format&fit=crop']
  },
  '15': {
    id: '15', title: 'Deep Sea Game Fishing - Half Day', location: 'Indian Ocean, Zanzibar', rating: 4.8, reviews: 96,
    price: 550, duration: '6 Hours', group: 'Private & Group', age: 'All Ages',
    description: 'World-class deep sea fishing for marlin, sailfish, tuna, and more with professional crew and equipment.',
    features: ['Deep sea fishing', 'Professional equipment', 'Target marlin & sailfish', 'Experienced crew'],
    images: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=85&w=1200&auto=format&fit=crop','https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=85&w=1200&auto=format&fit=crop','https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=85&w=1200&auto=format&fit=crop']
  },
  '16': {
    id: '16', title: 'Dolphin Watching Tour', location: 'Zanzibar, Tanzania', rating: 4.8, reviews: 0,
    price: 65, duration: 'Half Day', group: 'Private; minimum 2 people', age: 'All Ages',
    description: 'Head out by private boat into Zanzibar’s blue waters, where the excitement builds with every dolphin sighting. Enjoy a memorable ocean escape and the chance to observe these graceful animals in their natural environment. Minimum booking: 2 people.',
    features: ['Dolphin watching', 'Private boat excursion', 'Minimum booking of 2 people'],
    images: ['/images/dolphins1.jpeg', '/images/dolphin2.jpeg', '/images/dolphin3.jpeg']
  },
  '17': {
    id: '17', title: 'Tumbatu Island Snorkeling', location: 'Tumbatu Island, Zanzibar', rating: 4.8, reviews: 0,
    price: 65, duration: 'Half Day', group: 'Private; minimum 2 people', age: 'All Ages',
    description: 'Sail to Tumbatu Island for a private snorkeling adventure in clear Indian Ocean waters. Slip beneath the surface to discover the island’s colorful reef scenery. Minimum booking: 2 people.',
    features: ['Snorkeling around Tumbatu Island', 'Private boat excursion', 'Minimum booking of 2 people'],
    images: ['/images/tumbatu-snorkeling1.jpeg', '/images/tumbatu-snorkeling2.jpeg', '/images/tumbatu-snorkeling3.jpeg']
  },
  '18': {
    id: '18', title: 'Sea Turtles Aquarium', location: 'Zanzibar, Tanzania', rating: 4.8, reviews: 0,
    price: 45, duration: '2–3 Hours', group: 'Minimum 2 people', age: 'All Ages',
    description: 'Spend time with the gentle sea turtles at Zanzibar’s aquarium and learn about the island’s efforts to protect marine life. A lovely, easy-paced stop for families and ocean lovers. Minimum booking: 2 people.',
    features: ['Sea turtle experience', 'Conservation learning', 'Minimum booking of 2 people'],
    images: ['/images/sea-turtles-aquarium1.jpeg', '/images/sea-turtles-aquarium2.jpeg', '/images/sea-turtles-aquarium3.jpeg']
  },
  '19': {
    id: '19', title: 'Maalum Cave', location: 'Zanzibar, Tanzania', rating: 4.8, reviews: 0,
    price: 95, duration: '2–3 Hours', group: 'Minimum 2 people', age: 'All Ages',
    description: 'Step into Maalum Cave in Paje and swim in its naturally formed pool beneath the open sky. Cool water, sculpted rock and a peaceful setting make this a refreshing pause from the beach. Minimum booking: 2 people.',
    features: ['Natural cave pool', 'Cave experience', 'Minimum booking of 2 people'],
    images: ['/images/maalum-cave1.jpeg', '/images/maalum-cave2.jpg', '/images/maalum-cave3.jpeg']
  },
  '21': {
    id: '21', title: 'Kae Funk Experience', location: 'Zanzibar, Tanzania', rating: 4.8, reviews: 0,
    price: 75, duration: 'Half Day', group: 'Private; minimum 2 people', age: 'All Ages',
    description: 'Spend an afternoon at Michamvi’s Kae Funk, where the shoreline opens to wide Indian Ocean views and a laid-back beach atmosphere. Stay on for the sunset and see the coast take on its golden evening colors. Minimum booking: 2 people.',
    features: ['Kae Funk experience', 'Private excursion', 'Minimum booking of 2 people'],
    images: ['/images/kae-funk.1.jpeg', '/images/kae-funk.2.jpeg', '/images/kae-funk.3.jpeg']
  },
  '22': {
    id: '22', title: 'Blue Lagoon Snorkeling', location: 'Blue Lagoon, Zanzibar', rating: 4.8, reviews: 0,
    price: 75, duration: 'Half Day', group: 'Private; minimum 2 people', age: 'All Ages',
    description: 'Explore the Blue Lagoon near Michamvi, a beautiful corner of Zanzibar’s southeast coast. Enjoy a private boat outing and snorkel through clear water above the reef, with tropical fish all around. Minimum booking: 2 people.',
    features: ['Blue Lagoon snorkeling', 'Private excursion', 'Minimum booking of 2 people'],
    images: ['/images/blue-lagoon1.jpeg', '/images/blue-lagoon2.jpeg', '/images/blue-lagoon3.webp']
  },
  '23': {
    id: '23', title: 'Fukuchani Cave', location: 'Fukuchani, Zanzibar', rating: 4.8, reviews: 0,
    price: 60, duration: '2–3 Hours', group: 'Private; minimum 2 people', age: 'All Ages',
    description: 'Discover the quieter northern coast at Fukuchani, where a visit to the cave offers a change of pace from Zanzibar’s beaches. Take in the coastal surroundings and enjoy a private outing at your own pace. Minimum booking: 2 people.',
    features: ['Cave exploration', 'Coastal scenery', 'Minimum booking of 2 people'],
    images: ['/images/fukuchani-cave.1.jpeg', '/images/fukuchani-cave.2.jpg', '/images/fukuchani-cave.3.jpeg']
  },
  '24': {
    id: '24', title: 'Jet Ski Ride', location: 'Zanzibar, Tanzania', rating: 4.8, reviews: 0,
    price: 55, priceUnit: 'jet ski', duration: '15 Minutes', group: 'Price per jet ski', age: 'As arranged',
    description: 'Feel the rush as you skim across Zanzibar’s turquoise sea on a 15-minute jet ski ride. Take in the coastline from the water and add a burst of speed to your beach day. Price is per jet ski.',
    features: ['15-minute ride', 'Price per jet ski', 'Ocean adventure'],
    images: ['/images/jet-ski1.jpeg', '/images/jet-ski2.jpg', '/images/jet-ski3.jpeg']
  },
  '25': {
    id: '25', title: 'Glass Kayak Experience', location: 'Zanzibar, Tanzania', rating: 4.8, reviews: 0,
    price: 85, duration: 'Flexible', group: 'Private & Group', age: 'All Ages',
    description: 'Paddle across Zanzibar’s clear coastal water in a glass kayak and watch the shifting blue hues beneath you. It is a calm, photo-friendly way to enjoy the island from the sea.',
    features: ['Glass-bottom kayak', 'Ocean views', 'Coastal experience'],
    images: ['/images/glass-kayak1.jpeg', '/images/glass-kayak2.jpeg', '/images/glass-kayak3.avif']
  },
  '26': {
    id: '26', title: 'Quad Biking', location: 'Zanzibar, Tanzania', rating: 4.8, reviews: 0,
    price: 135, priceUnit: 'quad', duration: 'Half Day', group: 'Price per quad', age: 'As arranged',
    description: 'Trade the beach for an off-road ride and explore Zanzibar’s inland scenery by quad. Enjoy the freedom of the open track and a lively way to see more of the island. Price is per quad.',
    features: ['Off-road adventure', 'Scenic routes', 'Price per quad'],
    images: ['/images/quad-biking.1.jpeg', '/images/quad-biking.2.jpeg', '/images/quad-biking.3.jpeg']
  },
  '27': {
    id: '27', title: 'Day Trips Safari', location: 'Tanzania', rating: 4.8, reviews: 0,
    price: 415, duration: 'Full Day', group: 'Private & Group', age: 'All Ages',
    description: 'Swap island scenery for a full day among Tanzania’s remarkable wildlife landscapes. Watch for elephants, giraffes and other animals in their natural habitat, with each game drive bringing a new view. Price is per person.',
    features: ['Safari experience', 'Wildlife viewing', 'Full-day trip'],
    images: ['/images/day-trips-safari1.jpeg', '/images/day-trips-safari.2.jpeg', '/images/day-trips-safari3.jpeg']
  },
  '28': {
    id: '28', title: 'Airport or Ferry to Hotel Transfer', location: 'Zanzibar, Tanzania', rating: 4.8, reviews: 0,
    price: 65, priceUnit: 'transfer', duration: 'Varies', group: 'Private transfer', age: 'All Ages',
    description: 'Start your Zanzibar stay smoothly with a private pickup from the airport or ferry terminal and a direct ride to your hotel. Price is per transfer.',
    features: ['Airport or ferry pickup', 'Private transfer', 'Hotel drop-off'],
    images: ['/images/airport-transfer.1.jpeg', '/images/airport-transfer2.avif', '/images/airport-transfer.3.jpeg']
  }
};

const relatedTourIdsByTour = {
  '1': ['10', '7', '2'],
  '2': ['8', '7', '4'],
  '4': ['12', '8', '2'],
  '7': ['2', '10', '1'],
  '8': ['2', '4', '12'],
  '10': ['1', '7', '2'],
  '12': ['4', '8', '1']
};

// ==========================================
// 2. COMPONENT KUU
// ==========================================
const TourDetails = () => {
  const { language } = useLanguage();
  const id = window.location.pathname.match(/\/tour\/([^/]+)/)?.[1] || '1';
  const availableTourIds = ['1', '2', '4', '7', '8', '10', '12', '16', '17', '18', '19', '21', '22', '23', '24', '25', '26', '27', '28'];
  const tour = availableTourIds.includes(id) ? toursData[id] : null;
  const requiresTwoGuests = ['16', '17', '18', '19', '21', '22', '23'].includes(id);
  const [currentImage, setCurrentImage] = useState(0);
  
  const [formData, setFormData] = useState({
    date: '',
    guests: requiresTwoGuests ? '2 People' : '1 Person',
    fullName: '',
    email: '',
    phone: '',
    pickup: '',
    specialRequests: ''
  });

  const whatsappNumber = '255655125014';
  const [bookingReference] = useState(() => createBookingReference());
  const [receiptOpen, setReceiptOpen] = useState(false);
  const bookingFormRef = useRef(null);

  if (!tour) {
    return <NotFound />;
  }

  const relatedTours = (relatedTourIdsByTour[id] || [])
    .map((relatedId) => toursData[relatedId])
    .filter(Boolean);

  const nextImage = () => setCurrentImage((prev) => (prev + 1) % tour.images.length);
  const prevImage = () => setCurrentImage((prev) => (prev - 1 + tour.images.length) % tour.images.length);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const guestCount = formData.guests === '5+ People' ? null : Number.parseInt(formData.guests, 10);
  const estimatedTotal = guestCount ? (tour.priceUnit ? tour.price : tour.price * guestCount) : null;
  const receiptData = {
    reference: bookingReference,
    bookingDate: new Intl.DateTimeFormat(language === 'ru' ? 'ru-RU' : language === 'fr' ? 'fr-FR' : language === 'de' ? 'de-DE' : language === 'it' ? 'it-IT' : 'en-GB', { dateStyle: 'medium' }).format(new Date()),
    category: 'Zanzibar Tour',
    productName: tour.title,
    duration: tour.duration,
    destination: tour.location,
    travelDate: formData.date || 'Flexible / To be confirmed',
    travelers: formData.guests,
    pricePerPerson: tour.price,
    totalEstimated: estimatedTotal,
    totalLabel: guestCount ? 'Estimated total' : 'Total for 5+ travelers',
    customer: {
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      pickup: formData.pickup || 'Not provided',
      requests: formData.specialRequests || 'None'
    }
  };

  const handleReviewBooking = (event) => {
    event?.preventDefault();
    if (!bookingFormRef.current?.reportValidity()) return;
    setReceiptOpen(true);
  };

  const handleBookWhatsApp = () => {
    const receiptMessage = formatBookingReceiptMessage(receiptData, language);
    const file = createBookingReceiptImage(receiptData, language);
    const downloadReceipt = () => {
      const url = URL.createObjectURL(file);
      const link = document.createElement('a');
      link.href = url;
      link.download = file.name;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    };
    const openTextReceipt = () => {
      const message = encodeURIComponent(receiptMessage);
      downloadReceipt();
      window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank', 'noopener,noreferrer');
    };

    if (navigator.share && navigator.canShare?.({ files: [file] })) {
      navigator.share({
        files: [file],
        title: `Booking receipt ${bookingReference}`,
        text: `Booking request ${bookingReference} · Pending confirmation. Send to Sulesh Tours & Safaris at +255655125014.`
      }).catch((error) => {
        if (error.name !== 'AbortError') openTextReceipt();
      });
      return;
    }

    openTextReceipt();
  };

  const handleEmailQuote = () => {
    const subjectLabel = language === 'ru' ? 'Запрос на бронирование' : language === 'fr' ? 'Demande de réservation' : language === 'de' ? 'Buchungsanfrage' : language === 'it' ? 'Richiesta di prenotazione' : 'Booking Request';
    const subject = encodeURIComponent(`${subjectLabel} ${bookingReference} – ${language === 'en' ? tour.title : translatePhrase(tour.title, language)}`);
    const receiptMessage = formatBookingReceiptMessage(receiptData, language);
    const file = createBookingReceiptImage(receiptData, language);
    const downloadReceipt = () => {
      const url = URL.createObjectURL(file);
      const link = document.createElement('a');
      link.href = url;
      link.download = file.name;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    };
    const openTextEmail = () => {
      const body = encodeURIComponent(receiptMessage);
      downloadReceipt();
      window.location.href = `mailto:info@suleshtours.com?subject=${subject}&body=${body}`;
    };

    if (navigator.share && navigator.canShare?.({ files: [file] })) {
      navigator.share({
        files: [file],
        title: `${subjectLabel} ${bookingReference}`,
        text: `Booking request ${bookingReference} · Pending confirmation. Email to info@suleshtours.com.`
      }).catch((error) => {
        if (error.name !== 'AbortError') openTextEmail();
      });
      return;
    }

    openTextEmail();
  };

  return (
    <div className="min-h-screen bg-[#fcfdfa] font-sans pb-24">
      
      {/* ================= CSS KEYFRAMES ZA ANIMATION ================= */}
      <style>
        {`
          @keyframes fadeSlideUp {
            0% { opacity: 0; transform: translateY(60px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          @keyframes fadeSlideInRight {
            0% { opacity: 0; transform: translateX(60px); }
            100% { opacity: 1; transform: translateX(0); }
          }
          @keyframes fadeSlideInLeft {
            0% { opacity: 0; transform: translateX(-60px); }
            100% { opacity: 1; transform: translateX(0); }
          }
          @keyframes fadeIn {
            0% { opacity: 0; }
            100% { opacity: 1; }
          }
          .animate-slow-up {
            animation: fadeSlideUp 1.5s ease-out forwards;
          }
          .animate-slow-right {
            animation: fadeSlideInRight 1.5s ease-out forwards;
          }
          .animate-slow-left {
            animation: fadeSlideInLeft 1.5s ease-out forwards;
          }
          .animate-slow-fade {
            animation: fadeIn 2s ease-out forwards;
          }
          @media (max-width: 767px) {
            .animate-slow-left,
            .animate-slow-right {
              animation-name: fadeSlideUp;
            }
          }
        `}
      </style>

      {/* ================= HERO HEADER ================= */}
      <div className="mobile-hero mobile-hero-detail relative w-full h-[300px] md:h-[400px] bg-[#10243A] overflow-hidden flex items-center justify-center">
        <img 
          src={/stone|town|spice/i.test(tour.title) ? heroImages.stoneTown : /jozani|forest/i.test(tour.title) ? heroImages.beachCulture : heroImages.beach}
          alt="Zanzibar" 
          className="mobile-hero-image absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="mobile-hero-overlay absolute inset-0 bg-gradient-to-t from-[#10243A] via-[#10243A]/45 to-[#10243A]/10"></div>
        
        <div className="mobile-hero-content relative z-10 text-center px-4 mt-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#F5B91B]/50 bg-black/30 text-[#F5B91B] font-bold tracking-widest text-xs md:text-sm mb-4 backdrop-blur-sm">
            <MapPin size={14} />
            EXPLORE ZANZIBAR
          </div>
          <h1 className="mobile-hero-title text-4xl md:text-6xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Our <span className="text-[#F5B91B]">Tours</span>
          </h1>
          <p className="mobile-hero-copy text-gray-200 text-sm md:text-base">
            Discover the best tours and experiences in Zanzibar & Tanzania
          </p>
        </div>
      </div>

      {/* ================= TOUR MAIN CARD ================= */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 -mt-10 relative z-20">
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden opacity-0 animate-slow-up">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            
            {/* LEFT: Picha & Gallery (Cols 7) */}
            <div className="lg:col-span-7 p-6 md:p-8">
              
              <div className="inline-flex items-center gap-1.5 bg-[#F5B91B] text-[#10243A] text-xs font-bold px-3 py-1.5 rounded-md mb-4">
                <Star size={12} fill="currentColor" /> Popular Tour
              </div>

              <div className="relative w-full h-[250px] md:h-[350px] rounded-xl overflow-hidden mb-4 group">
                <img 
                  src={tour.images[currentImage]} 
                  alt={tour.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <button onClick={prevImage} className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition">
                  <ChevronLeft size={20} />
                </button>
                <button onClick={nextImage} className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition">
                  <ChevronRight size={20} />
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {tour.images.map((img, idx) => (
                  <div 
                    key={idx} 
                    onClick={() => setCurrentImage(idx)}
                    className={`relative h-16 md:h-20 rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${currentImage === idx ? 'border-[#087443] scale-105' : 'border-transparent opacity-70 hover:opacity-100'}`}
                  >
                    <img src={img} alt={`${tour.title} photo ${idx + 1}`} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <h2 className="text-2xl md:text-3xl font-bold text-[#10243A] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {tour.title}
                </h2>
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                  <span className="flex items-center gap-1"><MapPin size={16} className="text-[#087443]" /> {tour.location}</span>
                  <span className="flex items-center gap-1"><Star size={16} className="text-[#F5B91B]" fill="currentColor" /> {tour.rating} ({tour.reviews} reviews)</span>
                </div>

                <p className="text-gray-600 leading-relaxed mb-6 text-sm md:text-base">
                  {tour.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {tour.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm font-medium text-gray-700">
                      <CheckCircle2 size={18} className="text-[#087443] shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>

                {(tour.included?.length > 0 || tour.excluded?.length > 0) && (
                  <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2" aria-label="Tour inclusions and exclusions">
                    {tour.included?.length > 0 && (
                      <div className="rounded-xl border border-gray-100 bg-white p-4">
                        <h3 className="mb-3 text-sm font-bold text-[#10243A]">What's Included</h3>
                        <ul className="space-y-2">
                          {tour.included.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-gray-700">
                              <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#087443]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {tour.excluded?.length > 0 && (
                      <div className="rounded-xl border border-gray-100 bg-white p-4">
                        <h3 className="mb-3 text-sm font-bold text-[#10243A]">What's Excluded</h3>
                        <ul className="space-y-2">
                          {tour.excluded.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-gray-700">
                              <XCircle size={16} className="mt-0.5 shrink-0 text-gray-400" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </section>
                )}

                <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-gray-700 bg-gray-50 p-3 rounded-xl border border-gray-100">
                  <span className="flex items-center gap-1.5"><Clock size={16} className="text-[#087443]" /> {tour.duration}</span>
                  <span className="flex items-center gap-1.5"><Users size={16} className="text-[#087443]" /> {tour.group}</span>
                  <span className="flex items-center gap-1.5"><Heart size={16} className="text-[#087443]" /> {tour.age}</span>
                </div>
              </div>
            </div>

            {/* RIGHT: Booking Card */}
            <div className="lg:col-span-5 bg-[#f8fbf9] p-6 md:p-8 border-l border-gray-100 flex flex-col opacity-0 animate-slow-right" style={{ animationDelay: '300ms' }}>
              
              {/* Kichwa cha Booking */}
              <div className="bg-[#087443] rounded-xl p-5 text-center mb-5">
                <h3 className="text-xl font-bold text-white mb-1">Book This Tour</h3>
                <p className="text-xs text-green-100">Secure your spot today!</p>
              </div>

              {/* Muda na Bei */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-1.5 text-sm font-semibold text-gray-700">
                  <Clock size={16} className="text-[#087443]" /> {tour.duration}
                </div>
                <div className="text-right">
                  <span className="text-3xl font-bold text-[#087443]">${tour.price}.00</span>
                  <span className="text-xs text-gray-500 font-medium"> / {tour.priceUnit || 'person'}</span>
                  <p className="mt-1 text-sm font-bold text-[#10243A]" aria-live="polite">
                    {estimatedTotal !== null ? `Total for ${guestCount}: $${estimatedTotal}.00` : 'Total for 5+ guests: To be confirmed'}
                  </p>
                </div>
              </div>

              {/* Vitufe vya Meta */}
              <div className="grid grid-cols-3 gap-2 mb-5">
                <div className="flex flex-col items-center justify-center bg-white border border-gray-100 rounded-lg p-2 text-center shadow-sm">
                  <ShieldCheck size={18} className="text-[#087443] mb-1" />
                  <span className="text-[10px] font-bold text-gray-700">Secure</span>
                </div>
                <div className="flex flex-col items-center justify-center bg-white border border-gray-100 rounded-lg p-2 text-center shadow-sm">
                  <Headset size={18} className="text-[#087443] mb-1" />
                  <span className="text-[10px] font-bold text-gray-700">24/7 Support</span>
                </div>
                <div className="flex flex-col items-center justify-center bg-white border border-gray-100 rounded-lg p-2 text-center shadow-sm">
                  <Gem size={18} className="text-[#087443] mb-1" />
                  <span className="text-[10px] font-bold text-gray-700">Licensed</span>
                </div>
              </div>

              {/* Accommodation Info */}
              <div className="flex items-center gap-2 bg-[#F5B91B]/10 border border-[#F5B91B]/30 p-3 rounded-lg mb-5">
                <Hotel size={20} className="text-[#F5B91B]" />
                <span className="text-xs font-semibold text-[#10243A]">Accommodation can be arranged upon request.</span>
              </div>

              {/* FOMU YA BOOKING */}
              <form ref={bookingFormRef} onSubmit={handleReviewBooking} className="space-y-3 mb-5">
                
                {/* Tarehe na Idadi ya Wageni */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="relative">
                    <label htmlFor="tour-date" className="block text-[10px] font-bold text-[#10243A] mb-1 ml-1">Select Date</label>
                    <TravelDateInput id="tour-date" value={formData.date} onDateChange={(date) => setFormData((current) => ({ ...current, date }))} />
                  </div>
                  <div className="relative">
                    <label htmlFor="tour-guests" className="block text-[10px] font-bold text-[#10243A] mb-1 ml-1">Guests</label>
                    <div className="relative">
                      <select 
                        id="tour-guests"
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        className="w-full pl-10 pr-3 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-[#087443] appearance-none"
                      >
                        {!requiresTwoGuests && <option value="1 Person">1 Person</option>}
                        <option value="2 People">2 People</option>
                        <option value="3 People">3 People</option>
                        <option value="4 People">4 People</option>
                        <option value="5+ People">5+ People</option>
                      </select>
                      <Users size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>
                </div>

                {/* Jina, Email, Simu */}
                <div className="relative">
                  <input 
                    id="tour-name" required type="text" name="fullName" value={formData.fullName} onChange={handleChange}
                    aria-label="Full Name"
                    placeholder="Full Name *" 
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-[#087443]"
                  />
                  <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>

                <div className="relative">
                  <input 
                    id="tour-email" required type="email" name="email" value={formData.email} onChange={handleChange}
                    aria-label="Email Address"
                    placeholder="Email Address *" 
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-[#087443]"
                  />
                  <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>

                <div className="relative">
                  <input 
                    id="tour-phone" required type="tel" name="phone" value={formData.phone} onChange={handleChange}
                    aria-label="Phone / WhatsApp"
                    placeholder="Phone / WhatsApp *" 
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-[#087443]"
                  />
                  <Phone size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>

                <div className="relative">
                  <input id="tour-pickup" type="text" name="pickup" value={formData.pickup} onChange={handleChange} placeholder="Hotel / Pickup Location (optional)" aria-label="Hotel / Pickup Location (optional)" className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm focus:border-[#087443] focus:outline-none" />
                  <MapPin size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>

                {/* Special Requests */}
                <div className="relative">
                  <textarea 
                    aria-label="Special Requests (optional)"
                    name="specialRequests" value={formData.specialRequests} onChange={handleChange}
                    rows="2" placeholder="Special Requests (optional)" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-[#087443] resize-none"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold py-3.5 rounded-full hover:bg-[#1eb954] transition shadow-lg"
                >
                  <CheckCircle2 size={20} /> Review Booking Receipt
                </button>
              </form>

              <div className="flex items-center gap-4 my-2">
                <div className="flex-grow h-px bg-gray-200"></div>
                <span className="text-xs text-gray-400 font-medium">— or —</span>
                <div className="flex-grow h-px bg-gray-200"></div>
              </div>

              <button type="button" onClick={handleReviewBooking} className="w-full flex items-center justify-center gap-2 bg-white border-2 border-[#087443] text-[#087443] font-bold py-3.5 rounded-full hover:bg-[#087443] hover:text-white transition">
                <Mail size={18} /> Review Email Quote
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ================= TRUST BADGES ================= */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 mt-12 opacity-0 animate-slow-fade" style={{ animationDelay: '600ms' }}>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-wrap justify-between items-center gap-6">
          {[
            { icon: <ShieldCheck size={28} />, title: 'Secure Booking', sub: 'Protected' },
            { icon: <Headset size={28} />, title: '24/7 Support', sub: 'Always Available' },
            { icon: <Gem size={28} />, title: 'Licensed Operator', sub: 'Trusted Local' },
            { icon: <TreePalm size={28} />, title: 'Authentic Zanzibar', sub: 'Experiences' },
            { icon: <Handshake size={28} />, title: 'Best Price', sub: 'Guarantee' }
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="text-[#087443]">{item.icon}</div>
              <div>
                <h5 className="text-sm font-bold text-[#10243A]">{item.title}</h5>
                <p className="text-xs text-gray-500">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= RELATED TOURS ================= */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 mt-16">
        <div className="text-center mb-8">
          <span className="text-[#087443] text-xs font-bold tracking-widest uppercase">MORE AMAZING TOURS</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#10243A] mt-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            Related Tours
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedTours.map((item, idx) => (
            <Link
              to={`/tour/${item.id}`}
              key={item.id}
              className={`group relative h-48 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 opacity-0 ${idx % 2 === 0 ? 'animate-slow-left' : 'animate-slow-right'}`}
              style={{ animationDelay: `${idx * 200}ms` }}
            >
              <img src={item.images[0]} alt={item.title} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-full p-4 flex justify-between items-end">
                <div>
                  <h3 className="text-white font-bold text-lg leading-tight mb-1">{item.title}</h3>
                  <p className="text-gray-300 text-xs">{item.location}</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#087443] text-white flex items-center justify-center shrink-0 group-hover:bg-[#F5B91B] group-hover:text-[#10243A] transition-colors">
                  <ArrowRight size={16} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <BookingReceipt open={receiptOpen} receipt={receiptData} onClose={() => setReceiptOpen(false)} onWhatsApp={handleBookWhatsApp} onEmail={handleEmailQuote} />
    </div>
  );
};

export default TourDetails;
