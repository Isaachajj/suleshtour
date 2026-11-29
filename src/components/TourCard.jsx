// src/components/CardTour.jsx
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Clock, Star, ArrowRight,
  Waves, Ship, MapPin, Camera,
  Utensils, Users, TreePalm, Landmark
} from 'lucide-react';
import heroImages from '../config/heroImages';

const tours = [
  { id: 5, badge: 'ROMANTIC', badgeColor: 'bg-rose-600', duration: '3 Hours', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=85&w=1200&auto=format&fit=crop', price: 20, title: 'Sunset Dhow Cruise', description: 'Sail on a traditional dhow at sunset with sparkling wine, snacks, and breathtaking ocean views.', tags: [{ icon: <Ship size={14} />, text: 'Traditional dhow sailing' }, { icon: <Camera size={14} />, text: 'Stunning sunset views' }, { icon: <Utensils size={14} />, text: 'Sparkling wine & light snacks' }], rating: 4.9, reviews: 210 },
  { id: 1, badge: 'TOP RATED', badgeColor: 'bg-green-600', duration: '5 Hours', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=85&w=1200&auto=format&fit=crop', price: 45, title: 'Mnemba Island Dolphin & Snorkeling', description: 'Swim with wild dolphins and snorkel vibrant coral reefs at the famous Mnemba Atoll marine paradise.', tags: [{ icon: <Waves size={14} />, text: 'Wild dolphin encounter' }, { icon: <Ship size={14} />, text: 'Mnemba Atoll snorkeling' }, { icon: <Camera size={14} />, text: 'Coral reefs & tropical fish' }], rating: 5.0, reviews: 684 },
  { id: 7, badge: 'POPULAR', badgeColor: 'bg-blue-600', duration: '4 Hours', image: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=85&w=1200&auto=format&fit=crop', price: 50, title: 'Prison Island Tour', description: 'Visit historic Prison Island, meet giant 100-year-old tortoises, and snorkel in crystal-clear waters.', tags: [{ icon: <TreePalm size={14} />, text: 'Giant Aldabra tortoises' }, { icon: <Landmark size={14} />, text: 'Historic prison ruins' }, { icon: <Waves size={14} />, text: 'Snorkeling & boat ride' }], rating: 4.7, reviews: 286 },
  { id: 8, badge: 'TOP RATED', badgeColor: 'bg-purple-600', duration: '6 Hours', image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=85&w=1200&auto=format&fit=crop', price: 55, title: 'Spice Farm Tour & Swahili Cooking Class', description: 'Discover aromatic spice farms and learn to cook authentic Swahili dishes in a hands-on class.', tags: [{ icon: <TreePalm size={14} />, text: 'Spice farm walk' }, { icon: <Camera size={14} />, text: 'Taste fresh spices' }, { icon: <Utensils size={14} />, text: 'Cooking class & lunch' }], rating: 4.9, reviews: 241 },
  { id: 2, badge: 'BESTSELLER', badgeColor: 'bg-yellow-500', duration: '4 Hours', image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=85&w=1200&auto=format&fit=crop', price: 65, title: 'Stone Town Historical Tour', description: 'UNESCO World Heritage walking tour through historic Stone Town’s alleys, markets, and landmarks.', tags: [{ icon: <Landmark size={14} />, text: 'UNESCO World Heritage site' }, { icon: <MapPin size={14} />, text: 'House of Wonders' }, { icon: <Users size={14} />, text: 'Darajani Market & local guide' }], rating: 4.9, reviews: 512 },
  { id: 4, badge: 'NATURE', badgeColor: 'bg-emerald-700', duration: '4 Hours', image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?q=85&w=1200&auto=format&fit=crop', price: 65, title: 'Jozani Forest Adventure', description: 'Encounter rare Red Colobus monkeys and explore mystical mangrove boardwalks in Zanzibar’s only national park.', tags: [{ icon: <TreePalm size={14} />, text: 'Red Colobus monkeys' }, { icon: <Waves size={14} />, text: 'Mangrove boardwalk' }, { icon: <Camera size={14} />, text: 'Forest walk & bird watching' }], rating: 4.8, reviews: 345 },
  { id: 9, badge: 'ICONIC', badgeColor: 'bg-amber-600', duration: '3 Hours', image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=85&w=1200&auto=format&fit=crop', price: 75, title: 'The Rock Restaurant Experience', description: 'Dine at the iconic Rock Restaurant perched in the Indian Ocean with fresh seafood and stunning views.', tags: [{ icon: <Utensils size={14} />, text: 'Iconic ocean restaurant' }, { icon: <Waves size={14} />, text: '3-course seafood meal' }, { icon: <MapPin size={14} />, text: 'Ocean views & transfers' }], rating: 4.8, reviews: 319 },
  { id: 10, badge: 'PARADISE', badgeColor: 'bg-cyan-600', duration: '5 Hours', image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=85&w=1200&auto=format&fit=crop', price: 85, title: 'Nakupenda Sandbank Paradise', description: 'Relax on the stunning Nakupenda Sandbank with white sand, turquoise waters, and fresh seafood BBQ.', tags: [{ icon: <Waves size={14} />, text: 'Pristine sandbank' }, { icon: <Utensils size={14} />, text: 'Seafood BBQ lunch' }, { icon: <Camera size={14} />, text: 'Swimming & sunbathing' }], rating: 4.8, reviews: 294 },
  { id: 3, badge: 'FULL DAY', badgeColor: 'bg-blue-700', duration: '8 Hours', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=85&w=1200&auto=format&fit=crop', price: 85, title: 'Safari Blue Adventure', description: 'Full-day ocean adventure with snorkeling, dolphins, seafood BBQ, and dhow sailing in Menai Bay.', tags: [{ icon: <Waves size={14} />, text: 'Dolphin watching & snorkeling' }, { icon: <Utensils size={14} />, text: 'Seafood BBQ on sandbank' }, { icon: <Ship size={14} />, text: 'Traditional dhow sailing' }], rating: 4.9, reviews: 723 },
  { id: 11, badge: 'FAMILY FUN', badgeColor: 'bg-orange-500', duration: '3 Hours', image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=85&w=1200&auto=format&fit=crop', price: 30, title: 'Starfish Watching Adventure', description: 'Discover beautiful starfish in shallow crystal waters at a secluded sandbank—perfect for families.', tags: [{ icon: <Waves size={14} />, text: 'Starfish viewing' }, { icon: <Users size={14} />, text: 'Shallow water walk' }, { icon: <TreePalm size={14} />, text: 'Marine conservation talk' }], rating: 4.7, reviews: 176 },
  { id: 12, badge: 'HIDDEN GEM', badgeColor: 'bg-violet-700', duration: '3 Hours', image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?q=85&w=1200&auto=format&fit=crop', price: 65, title: 'Salaam Cave Swimming Adventure', description: 'Swim in a hidden natural freshwater cave surrounded by tropical vegetation—a peaceful paradise.', tags: [{ icon: <Waves size={14} />, text: 'Natural freshwater cave' }, { icon: <MapPin size={14} />, text: 'Cave exploration' }, { icon: <TreePalm size={14} />, text: 'Tropical surroundings' }], rating: 4.6, reviews: 112 },
  { id: 13, badge: 'CULTURAL', badgeColor: 'bg-amber-800', duration: '3 Hours', image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=85&w=1200&auto=format&fit=crop', price: 65, title: 'Kuza Cave Cultural Experience', description: 'Explore a sacred cave with natural swimming pool, traditional drumming, and rich cultural history.', tags: [{ icon: <MapPin size={14} />, text: 'Sacred cave exploration' }, { icon: <Waves size={14} />, text: 'Natural swimming pool' }, { icon: <Users size={14} />, text: 'Live drumming & stories' }], rating: 4.7, reviews: 148 },
  { id: 14, badge: 'AUTHENTIC', badgeColor: 'bg-teal-700', duration: '5 Hours', image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=85&w=1200&auto=format&fit=crop', price: 170, title: 'Traditional Local Fishing Experience', description: 'Fish like a local using traditional techniques, visit fishing villages, and cook your catch for lunch.', tags: [{ icon: <Ship size={14} />, text: 'Traditional fishing methods' }, { icon: <MapPin size={14} />, text: 'Fishing village visit' }, { icon: <Utensils size={14} />, text: 'Cook your catch' }], rating: 4.6, reviews: 87 },
  { id: 15, badge: 'PREMIUM', badgeColor: 'bg-slate-800', duration: '6 Hours', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=85&w=1200&auto=format&fit=crop', price: 550, title: 'Deep Sea Game Fishing - Half Day', description: 'World-class deep sea fishing for marlin, sailfish, tuna, and more with professional crew and equipment.', tags: [{ icon: <Waves size={14} />, text: 'Deep sea fishing' }, { icon: <Ship size={14} />, text: 'Professional equipment' }, { icon: <Users size={14} />, text: 'Experienced crew' }], rating: 4.8, reviews: 96 }
];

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
            {tours.slice(0, showAll ? tours.length : 6).map((tour, index) => (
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
                    <span style={{ fontSize: '10px', color: '#888', display: 'block' }}>/ person</span>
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
              { name: 'Nungwi Beach', desc: 'Pristine white sand & crystal waters', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=85&w=1200&auto=format&fit=crop', icon: '🏖️' },
              { name: 'Stone Town', desc: 'UNESCO World Heritage Site', image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=85&w=1200&auto=format&fit=crop', icon: '🏛️' },
              { name: 'Mnemba Island', desc: 'Dolphin watching & snorkeling', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=85&w=1200&auto=format&fit=crop', icon: '🐬' },
              { name: 'Jozani Forest', desc: 'Home to red colobus monkeys', image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?q=85&w=1200&auto=format&fit=crop', icon: '🐒' },
              { name: 'Prison Island', desc: 'Giant tortoise sanctuary', image: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=85&w=1200&auto=format&fit=crop', icon: '🐢' },
              { name: 'Kendwa Beach', desc: 'Famous full moon parties', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=85&w=1200&auto=format&fit=crop', icon: '🌅' },
              { name: 'Spice Farms', desc: 'Aromatic spice tours', image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=85&w=1200&auto=format&fit=crop', icon: '🌿' },
              { name: 'Nakupenda', desc: 'Stunning sandbank paradise', image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=85&w=1200&auto=format&fit=crop', icon: '🏝️' }
            ].map((destination, index) => (
              <Link
                key={destination.name}
                to="/destination"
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
                <div style={{ position: 'absolute', top: '16px', left: '16px', fontSize: '24px', filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.3))' }} aria-hidden="true">{destination.icon}</div>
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
