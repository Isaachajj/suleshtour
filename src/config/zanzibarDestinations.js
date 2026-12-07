const zanzibarDestinations = [
  {
    id: 'mnemba-island', tourId: '1', name: 'Mnemba Atoll', category: 'Ocean',
    subtitle: 'Snorkel above brilliant coral reefs and discover Zanzibar’s marine life.',
    image: '/images/mnemba1.jpeg', icon: '🐬',
    highlights: ['Guided snorkeling', 'Coral reefs and tropical fish', 'Boat trip around Mnemba Atoll']
  },
  {
    id: 'stone-town', tourId: '2', name: 'Stone Town', category: 'Culture',
    subtitle: 'Wander historic lanes shaped by Zanzibar’s rich coastal cultures.',
    image: '/images/town1.jpeg', icon: '🏛️',
    highlights: ['Historic streets and architecture', 'Local markets', 'UNESCO heritage and culture']
  },
  {
    id: 'jozani-forest', tourId: '4', name: 'Jozani Forest', category: 'Nature',
    subtitle: 'Meet the red colobus monkeys and explore the island’s forest and mangroves.',
    image: '/images/jozani1.jpeg', icon: '🌿',
    highlights: ['Zanzibar red colobus monkeys', 'Tropical forest walk', 'Mangrove boardwalk']
  },
  {
    id: 'prison-island', tourId: '7', name: 'Prison Island', category: 'Island',
    subtitle: 'Discover island history and encounter giant Aldabra tortoises.',
    image: '/images/prison1.jpeg', icon: '🐢',
    highlights: ['Giant Aldabra tortoises', 'Historic island buildings', 'Boat trip from Stone Town']
  },
  {
    id: 'spice-farm', tourId: '8', name: 'Zanzibar Spice Farm', category: 'Culture',
    subtitle: 'Follow the aromas of cloves, cinnamon and other island spices.',
    image: '/images/pice1.jpeg', icon: '🌱',
    highlights: ['Guided spice farm walk', 'Learn about tropical spices', 'Zanzibar’s agricultural heritage']
  },
  {
    id: 'nakupenda', tourId: '10', name: 'Nakupenda Sandbank', category: 'Ocean',
    subtitle: 'Spend time on a bright white sandbank surrounded by turquoise water.',
    image: '/images/nakupenda1.jpg', icon: '🏝️',
    highlights: ['White sandbank', 'Swimming and relaxation', 'Snorkeling when conditions allow']
  },
  {
    id: 'salaam-cave', tourId: '12', name: 'Salaam Cave', category: 'Nature',
    subtitle: 'Visit the cave, see sea turtles and learn about marine conservation.',
    image: '/images/salamcave1.jpeg', icon: '🐢',
    highlights: ['Natural cave experience', 'Sea turtle conservation', 'Swimming subject to site rules']
  },
  {
    id: 'dolphin-watching', tourId: '16', name: 'Dolphin Watching', category: 'Ocean',
    subtitle: 'Head out by boat into Zanzibar’s blue waters and look for dolphins in their natural habitat.',
    image: '/images/dolphins1.jpeg', icon: '🐬',
    highlights: ['Dolphin watching', 'Private boat trip', 'Minimum booking of two people']
  },
  {
    id: 'tumbatu-island', tourId: '17', name: 'Tumbatu Island', category: 'Island',
    subtitle: 'Discover the colorful reef scenery around Tumbatu Island on a snorkeling trip.',
    image: '/images/tumbatu-snorkeling1.jpeg', icon: '🏝️',
    highlights: ['Island snorkeling', 'Clear Indian Ocean water', 'Minimum booking of two people']
  },
  {
    id: 'sea-turtles-aquarium', tourId: '18', name: 'Sea Turtles Aquarium', category: 'Nature',
    subtitle: 'Meet sea turtles and learn about efforts to protect marine life in Zanzibar.',
    image: '/images/sea-turtles-aquarium1.jpeg', icon: '🐢',
    highlights: ['Sea turtle experience', 'Marine conservation', 'Suitable for families']
  },
  {
    id: 'maalum-cave', tourId: '19', name: 'Maalum Cave', category: 'Nature',
    subtitle: 'Swim in a naturally formed pool beneath the open sky at Maalum Cave in Paje.',
    image: '/images/maalum-cave1.jpeg', icon: '💧',
    highlights: ['Natural cave pool', 'Sculpted rock formations', 'Peaceful setting in Paje']
  },
  {
    id: 'kae-funk', tourId: '21', name: 'Kae Funk, Michamvi', category: 'Ocean',
    subtitle: 'Enjoy the shoreline, Indian Ocean views and sunset atmosphere at Michamvi’s Kae Funk.',
    image: '/images/kae-funk.1.jpeg', icon: '🌅',
    highlights: ['Michamvi coast', 'Sunset views', 'Relaxed beach atmosphere']
  },
  {
    id: 'blue-lagoon', tourId: '22', name: 'Blue Lagoon', category: 'Ocean',
    subtitle: 'Snorkel above the reef and tropical fish in clear water near Michamvi.',
    image: '/images/blue-lagoon1.jpeg', icon: '🐠',
    highlights: ['Lagoon snorkeling', 'Private boat excursion', 'Tropical fish and reef']
  },
  {
    id: 'fukuchani-cave', tourId: '23', name: 'Fukuchani Cave', category: 'Nature',
    subtitle: 'Explore a cave and the quieter coastal scenery of Zanzibar’s northern shore.',
    image: '/images/fukuchani-cave.1.jpeg', icon: '🪨',
    highlights: ['Cave exploration', 'Northern coast scenery', 'Private outing']
  },
  {
    id: 'jet-ski', tourId: '24', name: 'Zanzibar Jet Ski', category: 'Ocean',
    subtitle: 'Ride across Zanzibar’s turquoise sea and take in the coastline from the water.',
    image: '/images/jet-ski1.jpeg', icon: '🌊',
    highlights: ['15-minute ride', 'Jet ski for one', 'Ocean coastline views']
  },
  {
    id: 'glass-kayak', tourId: '25', name: 'Glass Kayak Experience', category: 'Ocean',
    subtitle: 'Paddle across clear coastal water and see the blue hues beneath your glass kayak.',
    image: '/images/glass-kayak1.jpeg', icon: '🛶',
    highlights: ['Glass-bottom kayak', 'Clear coastal water', 'Photo-friendly ocean views']
  },
  {
    id: 'quad-biking', tourId: '26', name: 'Zanzibar Quad Biking', category: 'Nature',
    subtitle: 'Trade the beach for an off-road ride through Zanzibar’s inland scenery.',
    image: '/images/quad-biking.1.jpeg', icon: '🏍️',
    highlights: ['Off-road adventure', 'Scenic inland routes', 'Price per quad']
  },
  {
    id: 'tanzania-day-safari', tourId: '27', name: 'Tanzania Day Safari', category: 'Nature',
    subtitle: 'Take a day trip from Zanzibar to see Tanzania’s wildlife and landscapes.',
    image: '/images/day-trips-safari1.jpeg', icon: '🦒',
    highlights: ['Wildlife viewing', 'Full-day safari', 'Elephants, giraffes and more']
  },
  {
    id: 'zanzibar-transfers', tourId: '28', name: 'Zanzibar Airport & Ferry Transfers', category: 'Island',
    subtitle: 'Travel from Zanzibar airport or ferry terminal directly to your hotel.',
    image: '/images/airport-transfer.1.jpeg', icon: '🚐',
    highlights: ['Airport or ferry pickup', 'Private transfer', 'Hotel drop-off']
  }
];

export default zanzibarDestinations;
