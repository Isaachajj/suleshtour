import { createElement } from 'react'
import { Waves, Ship, Camera, TreePalm, Landmark, Sun, Store } from 'lucide-react'

export const fullDayTripsData = [
  {
    id: 'mnemba-stone-town-forodhani',
    badge: 'Popular',
    badgeColor: 'bg-[#F5B91B]',
    badgeTextColor: 'text-white',
    duration: 'Full Day',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=85&w=1200&auto=format&fit=crop', // Snorkeling/Turtle
    price: 70,
    title: 'Mnemba, Stone Town & Forodhani Trip',
    description: 'Snorkeling, history and sunset vibes in one day.',
    location: 'Mnemba • Stone Town • Forodhani',
    features: [
      { icon: createElement(Waves, { size: 18 }), label: 'Snorkeling' },
      { icon: createElement(Landmark, { size: 18 }), label: 'Historical Tour' },
      { icon: createElement(Sun, { size: 18 }), label: 'Sunset Views' }
    ],
    rating: 4.8,
    reviews: 320
  },
  {
    id: 'safari-blue',
    badge: 'Best Seller',
    badgeColor: 'bg-[#087443]',
    badgeTextColor: 'text-white',
    duration: 'Full Day',
    image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=85&w=1200&auto=format&fit=crop',
    price: 65,
    title: 'Safari Blue Adventure',
    description: 'Sail, snorkel and relax on a stunning sandbank.',
    location: 'Kwale Island • Sandbank',
    features: [
      { icon: createElement(Ship, { size: 18 }), label: 'Dhow Cruise' },
      { icon: createElement(Waves, { size: 18 }), label: 'Snorkeling' },
      { icon: createElement(TreePalm, { size: 18 }), label: 'Sandbank' }
    ],
    rating: 4.9,
    reviews: 412
  },
  {
    id: 'stone-town-heritage',
    badge: 'Trending',
    badgeColor: 'bg-[#04A9E8]',
    badgeTextColor: 'text-white',
    duration: 'Full Day',
    image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=85&w=1200&auto=format&fit=crop',
    price: 35,
    title: 'Stone Town Heritage Tour',
    description: 'Explore Zanzibar\'s rich history and culture.',
    location: 'Stone Town',
    features: [
      { icon: createElement(Landmark, { size: 18 }), label: 'Historic Sites' },
      { icon: createElement(Camera, { size: 18 }), label: 'Walking Tour' },
      { icon: createElement(Store, { size: 18 }), label: 'Photo Stops' }
    ],
    rating: 4.7,
    reviews: 275
  }
];
