// src/components/CardTour.jsx
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Clock, Star, ArrowRight,
  Waves, Ship, MapPin, Camera,
  Utensils, Users, TreePalm, Landmark, Hotel
} from 'lucide-react';
import heroImages from '../config/heroImages';

const allTours = [
  { id: 5, badge: 'ROMANTIC', badgeColor: 'bg-rose-600', duration: '3 Hours', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=85&w=1200&auto=format&fit=crop', price: 20, title: 'Sunset Dhow Cruise', description: 'Sail on a traditional dhow at sunset with sparkling wine, snacks, and breathtaking ocean views.', tags: [{ icon: <Ship size={14} />, text: 'Traditional dhow sailing' }, { icon: <Camera size={14} />, text: 'Stunning sunset views' }, { icon: <Utensils size={14} />, text: 'Sparkling wine & light snacks' }], rating: 4.9, reviews: 210 },
  { id: 1, badge: 'TOP RATED', badgeColor: 'bg-green-600', duration: '3–4 Hours', image: '/images/mnemba1.jpeg', price: 55, title: 'Mnemba Atoll Snorkeling Tour', description: 'Explore the coral reefs and marine life around Mnemba Atoll on a guided boat and snorkeling trip.', tags: [{ icon: <Waves size={14} />, text: 'Mnemba Atoll snorkeling' }, { icon: <Ship size={14} />, text: 'Boat excursion' }, { icon: <Camera size={14} />, text: 'Tropical fish & coral' }], rating: 5.0, reviews: 684 },
  { id: 7, badge: 'POPULAR', badgeColor: 'bg-blue-600', duration: '3–4 Hours', image: '/images/prison1.jpeg', price: 45, title: 'Prison Island Tour', description: 'Take a boat to Changuu Island, discover its history and meet the giant Aldabra tortoises.', tags: [{ icon: <TreePalm size={14} />, text: 'Giant Aldabra tortoises' }, { icon: <Landmark size={14} />, text: 'Historic island' }, { icon: <Waves size={14} />, text: 'Boat excursion' }], rating: 4.7, reviews: 286 },
  { id: 8, badge: 'TOP RATED', badgeColor: 'bg-purple-600', duration: '2–3 Hours', image: '/images/spicefarm1.jpeg', price: 30, title: 'Zanzibar Spice Farm Tour', description: 'Walk through a traditional spice farm and discover the plants, aromas and heritage of Zanzibar.', tags: [{ icon: <TreePalm size={14} />, text: 'Guided farm walk' }, { icon: <Camera size={14} />, text: 'Tropical spices' }, { icon: <Utensils size={14} />, text: 'Spice tasting (as arranged)' }], rating: 4.9, reviews: 241 },
  { id: 2, badge: 'BESTSELLER', badgeColor: 'bg-yellow-500', duration: '2–3 Hours', image: '/images/town1.jpeg', price: 30, title: 'Stone Town City & Culture Tour', description: 'Walk historic streets, visit local markets and learn about Stone Town’s cultures and architecture.', tags: [{ icon: <Landmark size={14} />, text: 'UNESCO heritage' }, { icon: <MapPin size={14} />, text: 'Historic landmarks' }, { icon: <Users size={14} />, text: 'Local guide & markets' }], rating: 4.9, reviews: 512 },
  { id: 4, badge: 'NATURE', badgeColor: 'bg-emerald-700', duration: '2–3 Hours', image: '/images/jozani1.jpeg', price: 30, title: 'Jozani Wildlife Forest Tour', description: 'See Zanzibar red colobus monkeys, walk through tropical forest and explore the mangrove boardwalk.', tags: [{ icon: <TreePalm size={14} />, text: 'Red Colobus monkeys' }, { icon: <Waves size={14} />, text: 'Mangrove boardwalk' }, { icon: <Camera size={14} />, text: 'Forest walk' }], rating: 4.8, reviews: 345 },
  { id: 9, badge: 'ICONIC', badgeColor: 'bg-amber-600', duration: '3 Hours', image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=85&w=1200&auto=format&fit=crop', price: 75, title: 'The Rock Restaurant Experience', description: 'Dine at the iconic Rock Restaurant perched in the Indian Ocean with fresh seafood and stunning views.', tags: [{ icon: <Utensils size={14} />, text: 'Iconic ocean restaurant' }, { icon: <Waves size={14} />, text: '3-course seafood meal' }, { icon: <MapPin size={14} />, text: 'Ocean views & transfers' }], rating: 4.8, reviews: 319 },
  { id: 10, badge: 'PARADISE', badgeColor: 'bg-cyan-600', duration: '4–5 Hours', image: '/images/nakupenda1.jpg', price: 55, title: 'Nakupenda Sandbank Tour', description: 'Relax, swim and enjoy the scenery at the white sands and turquoise waters of Nakupenda.', tags: [{ icon: <Waves size={14} />, text: 'Sandbank experience' }, { icon: <Utensils size={14} />, text: 'Optional seafood lunch' }, { icon: <Camera size={14} />, text: 'Swimming & photos' }], rating: 4.8, reviews: 294 },
  { id: 3, badge: 'FULL DAY', badgeColor: 'bg-blue-700', duration: '8 Hours', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=85&w=1200&auto=format&fit=crop', price: 85, title: 'Safari Blue Adventure', description: 'Full-day ocean adventure with snorkeling, dolphins, seafood BBQ, and dhow sailing in Menai Bay.', tags: [{ icon: <Waves size={14} />, text: 'Dolphin watching & snorkeling' }, { icon: <Utensils size={14} />, text: 'Seafood BBQ on sandbank' }, { icon: <Ship size={14} />, text: 'Traditional dhow sailing' }], rating: 4.9, reviews: 723 },
  { id: 11, badge: 'FAMILY FUN', badgeColor: 'bg-orange-500', duration: '3 Hours', image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=85&w=1200&auto=format&fit=crop', price: 30, title: 'Starfish Watching Adventure', description: 'Discover beautiful starfish in shallow crystal waters at a secluded sandbank—perfect for families.', tags: [{ icon: <Waves size={14} />, text: 'Starfish viewing' }, { icon: <Users size={14} />, text: 'Shallow water walk' }, { icon: <TreePalm size={14} />, text: 'Marine conservation talk' }], rating: 4.7, reviews: 176 },
  { id: 12, badge: 'HIDDEN GEM', badgeColor: 'bg-violet-700', duration: '1–2 Hours', image: '/images/salamcave1.jpeg', price: 30, title: 'Salaam Cave & Turtles Tour', description: 'Visit Salaam Cave, learn about sea turtle conservation and enjoy swimming where permitted.', tags: [{ icon: <Waves size={14} />, text: 'Cave swimming' }, { icon: <MapPin size={14} />, text: 'Sea turtles' }, { icon: <TreePalm size={14} />, text: 'Conservation experience' }], rating: 4.6, reviews: 112 },
  { id: 13, badge: 'CULTURAL', badgeColor: 'bg-amber-800', duration: '3 Hours', image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=85&w=1200&auto=format&fit=crop', price: 65, title: 'Kuza Cave Cultural Experience', description: 'Explore a sacred cave with natural swimming pool, traditional drumming, and rich cultural history.', tags: [{ icon: <MapPin size={14} />, text: 'Sacred cave exploration' }, { icon: <Waves size={14} />, text: 'Natural swimming pool' }, { icon: <Users size={14} />, text: 'Live drumming & stories' }], rating: 4.7, reviews: 148 },
  { id: 14, badge: 'AUTHENTIC', badgeColor: 'bg-teal-700', duration: '5 Hours', image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=85&w=1200&auto=format&fit=crop', price: 170, title: 'Traditional Local Fishing Experience', description: 'Fish like a local using traditional techniques, visit fishing villages, and cook your catch for lunch.', tags: [{ icon: <Ship size={14} />, text: 'Traditional fishing methods' }, { icon: <MapPin size={14} />, text: 'Fishing village visit' }, { icon: <Utensils size={14} />, text: 'Cook your catch' }], rating: 4.6, reviews: 87 },
  { id: 15, badge: 'PREMIUM', badgeColor: 'bg-slate-800', duration: '6 Hours', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=85&w=1200&auto=format&fit=crop', price: 550, title: 'Deep Sea Game Fishing - Half Day', description: 'World-class deep sea fishing for marlin, sailfish, tuna, and more with professional crew and equipment.', tags: [{ icon: <Waves size={14} />, text: 'Deep sea fishing' }, { icon: <Ship size={14} />, text: 'Professional equipment' }, { icon: <Users size={14} />, text: 'Experienced crew' }], rating: 4.8, reviews: 96 },
  { id: 16, badge: 'DOLPHINS', duration: 'Half Day', image: '/images/dolphins1.jpeg', price: 65, title: 'Dolphin Watching Tour', description: 'Head out by private boat into Zanzibar’s blue waters, where the excitement builds with every dolphin sighting. A memorable ocean escape for anyone who loves marine life. Minimum booking: 2 people.', tags: [{ icon: <Waves size={14} />, text: 'Dolphin watching' }, { icon: <Ship size={14} />, text: 'Private boat' }, { icon: <Users size={14} />, text: 'Minimum 2 people' }], rating: 4.8, reviews: 0 },
  { id: 17, badge: 'ISLAND ADVENTURE', duration: 'Half Day', image: '/images/tumbatu-snorkeling1.jpeg', price: 65, title: 'Tumbatu Island Snorkeling', description: 'Sail to Tumbatu Island for a private snorkeling adventure in clear Indian Ocean waters. Slip beneath the surface to discover the island’s colorful reef scenery. Minimum booking: 2 people.', tags: [{ icon: <Waves size={14} />, text: 'Island snorkeling' }, { icon: <Ship size={14} />, text: 'Private boat' }, { icon: <Users size={14} />, text: 'Minimum 2 people' }], rating: 4.8, reviews: 0 },
  { id: 18, badge: 'MARINE LIFE', duration: '2–3 Hours', image: '/images/sea-turtles-aquarium1.jpeg', price: 45, title: 'Sea Turtles Aquarium', description: 'Spend time with the gentle sea turtles at Zanzibar’s aquarium and learn about the island’s efforts to protect marine life. A lovely, easy-paced stop for families and ocean lovers. Minimum booking: 2 people.', tags: [{ icon: <Waves size={14} />, text: 'Sea turtle experience' }, { icon: <TreePalm size={14} />, text: 'Conservation' }, { icon: <Users size={14} />, text: 'Minimum 2 people' }], rating: 4.8, reviews: 0 },
  { id: 19, badge: 'CAVE EXPERIENCE', duration: '2–3 Hours', image: '/images/maalum-cave1.jpeg', price: 95, title: 'Maalum Cave', description: 'Step into Maalum Cave in Paje and swim in its naturally formed pool beneath the open sky. Cool water, sculpted rock and a peaceful setting make this a refreshing pause from the beach. Minimum booking: 2 people.', tags: [{ icon: <Waves size={14} />, text: 'Natural cave pool' }, { icon: <Camera size={14} />, text: 'Cave experience' }, { icon: <Users size={14} />, text: 'Minimum 2 people' }], rating: 4.8, reviews: 0 },
  { id: 21, badge: 'CULTURE', duration: 'Half Day', image: '/images/kae-funk.1.jpeg', price: 75, title: 'Kae Funk Experience', description: 'Spend an afternoon at Michamvi’s Kae Funk, where the shoreline opens to wide Indian Ocean views and a laid-back beach atmosphere. Stay on for the sunset and see the coast take on its golden evening colors. Minimum booking: 2 people.', tags: [{ icon: <TreePalm size={14} />, text: 'Michamvi coast' }, { icon: <Camera size={14} />, text: 'Sunset views' }, { icon: <Users size={14} />, text: 'Minimum 2 people' }], rating: 4.8, reviews: 0 },
  { id: 22, badge: 'BLUE LAGOON', duration: 'Half Day', image: '/images/blue-lagoon1.jpeg', price: 75, title: 'Blue Lagoon Snorkeling', description: 'Explore the Blue Lagoon near Michamvi, a beautiful corner of Zanzibar’s southeast coast. Enjoy a private boat outing and snorkel through clear water above the reef, with tropical fish all around. Minimum booking: 2 people.', tags: [{ icon: <Waves size={14} />, text: 'Lagoon snorkeling' }, { icon: <Ship size={14} />, text: 'Private excursion' }, { icon: <Users size={14} />, text: 'Minimum 2 people' }], rating: 4.8, reviews: 0 },
  { id: 23, badge: 'CAVE EXPERIENCE', duration: '2–3 Hours', image: '/images/fukuchani-cave.1.jpeg', price: 60, title: 'Fukuchani Cave', description: 'Discover the quieter northern coast at Fukuchani, where a visit to the cave offers a change of pace from Zanzibar’s beaches. Take in the coastal surroundings and enjoy a private outing at your own pace. Minimum booking: 2 people.', tags: [{ icon: <MapPin size={14} />, text: 'Cave exploration' }, { icon: <Camera size={14} />, text: 'Coastal scenery' }, { icon: <Users size={14} />, text: 'Minimum 2 people' }], rating: 4.8, reviews: 0 },
  { id: 24, badge: 'WATER SPORTS', duration: '15 Minutes', image: '/images/jet-ski1.jpeg', price: 55, priceUnit: 'jet ski', title: 'Jet Ski Ride', description: 'Feel the rush as you skim across Zanzibar’s turquoise sea on a 15-minute jet ski ride. Take in the coastline from the water and add a burst of speed to your beach day. Price is per jet ski.', tags: [{ icon: <Waves size={14} />, text: '15-minute ride' }, { icon: <Ship size={14} />, text: 'One jet ski' }, { icon: <Camera size={14} />, text: 'Ocean adventure' }], rating: 4.8, reviews: 0 },
  { id: 25, badge: 'WATER SPORTS', duration: 'Flexible', image: '/images/glass-kayak1.jpeg', price: 85, title: 'Glass Kayak Experience', description: 'Paddle across Zanzibar’s clear coastal water in a glass kayak and watch the shifting blue hues beneath you. It is a calm, photo-friendly way to enjoy the island from the sea.', tags: [{ icon: <Waves size={14} />, text: 'Glass-bottom kayak' }, { icon: <Camera size={14} />, text: 'Ocean views' }, { icon: <TreePalm size={14} />, text: 'Coastal experience' }], rating: 4.8, reviews: 0 },
  { id: 26, badge: 'ADVENTURE', duration: 'Half Day', image: '/images/quad-biking.1.jpeg', price: 135, priceUnit: 'quad', title: 'Quad Biking', description: 'Trade the beach for an off-road ride and explore Zanzibar’s inland scenery by quad. Enjoy the freedom of the open track and a lively way to see more of the island. Price is per quad.', tags: [{ icon: <TreePalm size={14} />, text: 'Off-road adventure' }, { icon: <Camera size={14} />, text: 'Scenic routes' }, { icon: <Users size={14} />, text: 'One quad' }], rating: 4.8, reviews: 0 },
  { id: 27, badge: 'DAY TRIP', duration: 'Full Day', image: '/images/day-trips-safari1.jpeg', price: 415, title: 'Day Trips Safari', description: 'Swap island scenery for a full day among Tanzania’s remarkable wildlife landscapes. Watch for elephants, giraffes and other animals in their natural habitat, with each game drive bringing a new view. Price is per person.', tags: [{ icon: <TreePalm size={14} />, text: 'Safari experience' }, { icon: <Camera size={14} />, text: 'Wildlife viewing' }, { icon: <Users size={14} />, text: 'Per person' }], rating: 4.8, reviews: 0 },
  { id: 28, badge: 'TRANSFER', duration: 'Varies', image: '/images/airport-transfer.1.jpeg', price: 65, priceUnit: 'transfer', title: 'Airport or Ferry to Hotel Transfer', description: 'Start your Zanzibar stay smoothly with a private pickup from the airport or ferry terminal and a direct ride to your hotel. Price is per transfer.', tags: [{ icon: <MapPin size={14} />, text: 'Airport or ferry pickup' }, { icon: <Users size={14} />, text: 'Private transfer' }, { icon: <Hotel size={14} />, text: 'Hotel drop-off' }], rating: 4.8, reviews: 0 }
];

const tours = allTours.filter(({ id }) => [1, 2, 4, 7, 8, 10, 12, 16, 17, 18, 19, 21, 22, 23, 24, 25, 26, 27, 28].includes(id));

const CardTour = ({ showHero = true, showAll = true }) => {
  const heroSlide = { image: heroImages.zanzibarTour, title: 'Zanzibar Island Adventures', subtitle: 'Snorkeling, beaches, culture and unforgettable ocean experiences' };

  useEffect(() => {
    const elements = document.querySelectorAll('[data-tour-reveal]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('tour-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        [data-tour-reveal] { opacity: 0; transform: translateY(36px); }
        [data-tour-reveal].tour-visible { opacity: 1; transform: none; transition: opacity .8s ease, transform .8s cubic-bezier(.22,.68,.22,1); }
        .tour-visible[data-delay='1'] { transition-delay: .08s; }
        .tour-visible[data-delay='2'] { transition-delay: .16s; }
        .tour-visible[data-delay='3'] { transition-delay: .24s; }
        .tour-visible[data-delay='4'] { transition-delay: .32s; }
        @keyframes tourHeroText { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: none; } }
        .tour-hero-text { animation: tourHeroText 1.1s ease-out both; }
        @media (prefers-reduced-motion: reduce) { [data-tour-reveal], [data-tour-reveal].tour-visible { opacity: 1 !important; transform: none !important; transition: none !important; } }
        @media (max-width: 1024px) {
          .tour-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .tour-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {showHero && (
        <section style={{
          position: 'relative', height: '520px', width: '100%', overflow: 'hidden',
          backgroundColor: '#1B4D3E'
        }}>
          <img src={heroSlide.image} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(27,77,62,0.9), rgba(27,77,62,0.4), transparent)' }} />
          <div style={{ position: 'absolute', inset: 0, zIndex: 10, display: 'flex', alignItems: 'center', padding: '0 24px' }} className="tour-hero-text">
            <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
              <div style={{ maxWidth: '600px', color: '#fff' }}>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px', borderRadius: '999px',
                  border: '1px solid rgba(245,158,11,0.6)', backgroundColor: 'rgba(0,0,0,0.2)',
                  padding: '8px 16px', fontSize: '11px', fontWeight: '700',
                  letterSpacing: '3px', color: '#F59E0B', marginBottom: '20px'
                }}>
                  <TreePalm size={16} /> ZANZIBAR TOURS
                </div>
                <h1 style={{
                  fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2rem, 5vw, 4rem)',
                  fontWeight: '700', lineHeight: '1.1', marginBottom: '20px'
                }}>
                  {heroSlide.title}
                </h1>
                <p style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', lineHeight: '1.7', color: 'rgba(255,255,255,0.9)', marginBottom: '32px' }}>
                  {heroSlide.subtitle}
                </p>
                <Link to="/contact" style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  borderRadius: '999px', backgroundColor: '#F59E0B', color: '#1B4D3E',
                  padding: '16px 32px', fontWeight: '700', textDecoration: 'none',
                  boxShadow: '0 10px 25px rgba(245,158,11,0.4)', transition: 'all 0.3s ease'
                }}>
                  Book Your Tour <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 24px' }}>

        {/* Kichwa cha Sehemu */}
        <div style={{ textAlign: 'center', marginBottom: '64px', position: 'relative', zIndex: 10, paddingTop: showHero ? '60px' : '80px' }} data-tour-reveal>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            padding: '8px 20px', borderRadius: '999px',
            border: '1px solid rgba(27,77,62,0.15)', backgroundColor: 'rgba(27,77,62,0.05)',
            color: '#1B4D3E', fontWeight: '700', letterSpacing: '2px', fontSize: '12px',
            marginBottom: '20px'
          }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#F59E0B' }} />
            EXPLORE ZANZIBAR
          </div>

          <h2 style={{
            fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            fontWeight: '700', color: '#1B4D3E', marginBottom: '16px', lineHeight: '1.2'
          }}>
            Unforgettable Zanzibar <br />
            <span style={{ color: '#F59E0B', fontStyle: 'italic' }}>Experiences</span>
          </h2>

          <p style={{ fontSize: '17px', color: '#666', maxWidth: '600px', margin: '0 auto', lineHeight: '1.7' }}>
            Discover the magic of the Spice Island with our handpicked tours
          </p>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', width: '120px', margin: '24px auto 0' }}>
            <span style={{ height: '4px', flex: 1, borderRadius: '999px', backgroundColor: '#1B4D3E' }}></span>
            <span style={{ height: '10px', width: '10px', transform: 'rotate(45deg)', borderRadius: '2px', backgroundColor: '#F59E0B' }}></span>
            <span style={{ height: '4px', flex: 1, borderRadius: '999px', backgroundColor: 'rgba(27,77,62,0.25)' }}></span>
          </div>
        </div>

        {/* Grid ya Kadi (Cards) - 3 kwa mstari kwenye desktop */}
        <div className="group">
          <div className="tour-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '32px'
          }}>
            {tours.slice(0, showAll ? tours.length : 7).map((tour, index) => (
              <div data-tour-reveal data-delay={(index % 3) + 1}
                key={tour.id}
                className="experience-card tour-card-shell"
                style={{
                  backgroundColor: '#fff', borderRadius: '20px', overflow: 'hidden',
                  display: 'flex', flexDirection: 'column', position: 'relative'
                }}
              >
                {/* Sehemu ya Picha */}
                <div style={{ position: 'relative', height: '240px', overflow: 'hidden' }}>
                  <img
                    src={tour.image}
                    alt={tour.title}
                    loading="lazy"
                    decoding="async"
                    className="experience-card-image tour-card-image"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />

                  <div style={{
                    position: 'absolute', top: '16px', left: '16px',
                    backgroundColor: '#1B4D3E', color: '#fff',
                    padding: '6px 14px', borderRadius: '999px',
                    display: 'flex', alignItems: 'center', gap: '6px',
                    fontSize: '11px', fontWeight: '700',
                    boxShadow: '0 4px 15px rgba(27,77,62,0.3)'
                  }}>
                    <Star size={12} fill="#F59E0B" color="#F59E0B" />
                    {tour.badge}
                  </div>

                  <div style={{
                    position: 'absolute', top: '16px', right: '16px',
                    backgroundColor: 'rgba(0,0,0,0.6)', color: '#fff',
                    padding: '6px 12px', borderRadius: '999px',
                    display: 'flex', alignItems: 'center', gap: '6px',
                    fontSize: '11px', fontWeight: '600'
                  }}>
                    <Clock size={12} />
                    {tour.duration}
                  </div>

                  <div style={{
                    position: 'absolute', bottom: '16px', right: '16px',
                    backgroundColor: '#fff', borderRadius: '12px',
                    padding: '8px 14px', textAlign: 'center',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.15)'
                  }}>
                    <span style={{ fontSize: '10px', color: '#888', display: 'block', textTransform: 'uppercase' }}>From</span>
                    <span style={{ fontSize: '20px', fontWeight: '800', color: '#1B4D3E', display: 'block', lineHeight: 1 }}>${tour.price}</span>
                    <span style={{ fontSize: '10px', color: '#888', display: 'block' }}>/ {tour.priceUnit || 'person'}</span>
                  </div>
                </div>

                {/* Sehemu ya Maudhui */}
                <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <h3 style={{
                    fontFamily: '"Playfair Display", serif', fontSize: '20px',
                    fontWeight: '700', color: '#1B4D3E', marginBottom: '8px',
                    lineHeight: '1.3'
                  }}>
                    {tour.title}
                  </h3>

                  <p style={{ color: '#666', fontSize: '14px', marginBottom: '16px', lineHeight: '1.6' }}>
                    {tour.description}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                    {tour.tags.map((tag, index) => (
                      <span key={index} style={{
                        display: 'flex', alignItems: 'center', gap: '6px',
                        backgroundColor: 'rgba(27,77,62,0.06)', color: '#1B4D3E',
                        fontSize: '11px', fontWeight: '600',
                        padding: '6px 10px', borderRadius: '8px',
                        border: '1px solid rgba(27,77,62,0.1)'
                      }}>
                        {tag.icon}
                        {tag.text}
                      </span>
                    ))}
                  </div>

                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid #f0f0f0'
                  }}>
                    <div className="experience-rating" aria-label={`${tour.rating} out of 5 stars`} style={{ fontSize: '14px', fontWeight: '600', color: '#555' }}>
                      <span aria-hidden="true" style={{ display: 'inline-flex', color: '#F59E0B', letterSpacing: '1px', fontSize: '14px', whiteSpace: 'nowrap' }}>
                        {Array.from({ length: 5 }, (_, starIndex) => <span key={starIndex} style={{ opacity: tour.rating >= starIndex + 1 ? 1 : tour.rating > starIndex ? 0.55 : 0.2 }}>★</span>)}
                      </span>
                      <span>{tour.rating}</span>
                      <span style={{ color: '#999', fontWeight: '400', fontSize: '12px' }}>({tour.reviews})</span>
                    </div>

                    <Link
                      to={`/tour/${tour.id}`}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '6px',
                        backgroundColor: '#1B4D3E', color: '#fff',
                        fontSize: '13px', fontWeight: '700',
                        padding: '10px 18px', borderRadius: '999px',
                        textDecoration: 'none', transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#F59E0B';
                        e.currentTarget.style.color = '#1B4D3E';
                        e.currentTarget.style.transform = 'scale(1.05)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#1B4D3E';
                        e.currentTarget.style.color = '#fff';
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    >
                      View Tour
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {!showAll && <div style={{ display: 'flex', justifyContent: 'center', marginTop: '48px' }}>
            <Link
              to="/zanzibar-tours"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                backgroundColor: 'transparent', border: '2px solid #1B4D3E',
                color: '#1B4D3E', fontWeight: '700', padding: '14px 32px',
                borderRadius: '999px', textDecoration: 'none', transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#1B4D3E';
                e.currentTarget.style.color = '#fff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#1B4D3E';
              }}
            >
              View All Zanzibar Tours
              <ArrowRight size={18} />
            </Link>
          </div>}

        </div>

      </div>

      {/* ================= ZANZIBAR DESTINATIONS ================= */}
      {showAll && <section style={{
        marginTop: '80px', width: '100%', borderTop: '1px solid rgba(27,77,62,0.1)',
        borderBottom: '1px solid rgba(27,77,62,0.1)', backgroundColor: '#F8FBF9', padding: '80px 24px'
      }}>
        <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }} data-tour-reveal>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              borderRadius: '999px', backgroundColor: 'rgba(27,77,62,0.08)',
              padding: '8px 16px', fontSize: '11px', fontWeight: '700',
              letterSpacing: '3px', color: '#1B4D3E'
            }}>
              <MapPin size={15} /> DESTINATIONS
            </span>
            <h2 style={{
              marginTop: '20px', fontFamily: '"Playfair Display", serif',
              fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: '700', color: '#1B4D3E'
            }}>
              Where We Take You in Zanzibar
            </h2>
            <p style={{ marginTop: '16px', color: '#666', fontSize: '17px' }}>
              Explore the island's most beautiful and iconic locations
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
            {[
              { id: 1, name: 'Mnemba Atoll Snorkeling Tour', desc: 'Snorkeling and marine life around Mnemba Atoll', image: '/images/mnemba1.jpeg' },
              { id: 2, name: 'Stone Town City & Culture Tour', desc: 'Historic streets, architecture and local markets', image: '/images/town1.jpeg' },
              { id: 4, name: 'Jozani Wildlife Forest Tour', desc: 'Red colobus monkeys and mangrove forest', image: '/images/jozani1.jpeg' },
              { id: 7, name: 'Prison Island Tour', desc: 'Island history and giant Aldabra tortoises', image: '/images/prison1.jpeg' },
              { id: 8, name: 'Zanzibar Spice Farm Tour', desc: 'Discover Zanzibar’s aromatic spice heritage', image: '/images/spicefarm1.jpeg' },
              { id: 10, name: 'Nakupenda Sandbank Tour', desc: 'Relax and swim at the white sandbank', image: '/images/nakupenda1.jpg' },
              { id: 12, name: 'Salaam Cave & Turtles Tour', desc: 'Visit Salaam Cave and learn about sea turtle conservation', image: '/images/salamcave1.jpeg' }
            ].map((destination, index) => (
              <Link
                key={destination.id}
                to={`/tour/${destination.id}`}
                style={{
                  position: 'relative', height: '270px', overflow: 'hidden',
                  borderRadius: '20px', boxShadow: '0 10px 30px rgba(27,77,62,0.08)',
                  transition: 'all 0.4s ease', display: 'block', textDecoration: 'none'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 20px 50px rgba(27,77,62,0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(27,77,62,0.08)';
                }}
                data-tour-reveal
                data-delay={(index % 4) + 1}
              >
                <img src={destination.image} alt={destination.name} loading="lazy" decoding="async" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(27,77,62,0.95), rgba(27,77,62,0.2), transparent)' }} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px', color: '#fff' }}>
                  <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '20px', fontWeight: '700', margin: 0 }}>{destination.name}</h3>
                  <p style={{ marginTop: '4px', fontSize: '13px', color: 'rgba(255,255,255,0.85)' }}>{destination.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>}
    </>
  );
};

export default CardTour;
