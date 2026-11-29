// src/pages/Destination.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin, ArrowRight, Search, Compass, TreePalm, Waves, Landmark,
  Utensils, MessageCircle, ShieldCheck
} from 'lucide-react';
import heroImages from '../config/heroImages';

// ==========================================
// 1. DATA YA DESTINATIONS (12 kwa jumla)
// ==========================================
const destinationsData = [
  { id: 'jozani-forest', name: 'Jozani Forest', subtitle: 'Home to red colobus monkeys', category: 'Nature', image: '/Trip/jozani.webp' },
  { id: 'kendwa', name: 'Kendwa', subtitle: 'Famous for full moon parties', category: 'Beaches', image: '/Trip/kendwa.jpeg' },
  { id: 'kizimkazi', name: 'Kizimkazi', subtitle: 'Dolphin watching destination', category: 'Beaches', image: '/Trip/kizimkazi.webp' },
  { id: 'lake-manyara', name: 'Lake Manyara National Park', subtitle: 'Tree-climbing lions', category: 'Safari', image: 'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?q=80&w=900&auto=format&fit=crop' },
  { id: 'mikumi', name: 'Mikumi National Park', subtitle: 'Wildlife and savannah', category: 'Safari', image: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?q=80&w=900&auto=format&fit=crop' },
  { id: 'mnemba-island', name: 'Mnemba Island', subtitle: 'Private island with amazing marine life', category: 'Islands', image: '/Trip/mnemba.jpeg' },
  { id: 'mount-kilimanjaro', name: 'Mount Kilimanjaro', subtitle: 'The roof of Africa', category: 'Safari', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=900&auto=format&fit=crop' },
  { id: 'ngorongoro-crater', name: 'Ngorongoro Crater', subtitle: 'Crater wildlife paradise', category: 'Safari', image: 'https://images.unsplash.com/photo-1519066629447-267fffa62d4b?q=80&w=900&auto=format&fit=crop' },
  { id: 'prison-island', name: 'Prison Island', subtitle: 'Giant Aldabra tortoises', category: 'Islands', image: '/Trip/prisonIland.jpg' },
  { id: 'stone-town', name: 'Stone Town', subtitle: 'UNESCO World Heritage Site', category: 'Cultural', image: '/Trip/stonetown.jpeg' },
  { id: 'nungwi-beach', name: 'Nungwi Beach', subtitle: 'Stunning white sands & sunsets', category: 'Beaches', image: '/Trip/kendwa.jpeg' },
  { id: 'the-rock', name: 'The Rock Restaurant', subtitle: 'Iconic ocean dining experience', category: 'Dining', image: '/Trip/forodhani.jpeg' }
];

const Destination = ({ showHero = true }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Beaches', 'Cultural', 'Islands', 'Nature', 'Safari', 'Dining'];
  const categoryIcons = {
    All: Compass, Beaches: Waves, Cultural: Landmark,
    Islands: TreePalm, Nature: TreePalm, Safari: Compass, Dining: Utensils
  };

  const heroSlide = { image: heroImages.beach, title: 'Discover Zanzibar', subtitle: 'Beaches, culture and unforgettable island experiences' };

  const filteredDestinations = destinationsData.filter(dest => {
    const matchesSearch = dest.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || dest.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  useEffect(() => {
    const elements = document.querySelectorAll('[data-destination-reveal]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('destination-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [searchTerm, activeCategory]);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FCFBF8', fontFamily: '"Montserrat", sans-serif', paddingBottom: '96px' }}>
      <style>{`
        [data-destination-reveal] { opacity: 0; transform: translateY(30px); }
        [data-destination-reveal].destination-visible { opacity: 1; transform: none; transition: opacity .7s ease, transform .7s cubic-bezier(.2,.75,.25,1); }
        .destination-visible[data-delay='1'] { transition-delay: .06s; }
        .destination-visible[data-delay='2'] { transition-delay: .12s; }
        .destination-visible[data-delay='3'] { transition-delay: .18s; }
        .destination-visible[data-delay='4'] { transition-delay: .24s; }
        .destination-visible[data-delay='5'] { transition-delay: .30s; }
        .destination-visible[data-delay='6'] { transition-delay: .36s; }
        @keyframes destinationHeroText { from { opacity: 0; transform: translateY(26px); } to { opacity: 1; transform: none; } }
        .destination-hero-text { animation: destinationHeroText .85s ease-out both; }
        @media (max-width: 1100px) {
          .dest-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 900px) {
          .dest-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .dest-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* ================= 1. HERO (Split-Screen) ================= */}
      {showHero && (
        <section style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          minHeight: '80vh',
          backgroundColor: '#1B4D3E'
        }}>
          <div style={{
            display: 'flex', flexDirection: 'column', justifyContent: 'center',
            padding: '80px 6vw', color: '#fff'
          }} className="destination-hero-text">
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '8px 16px', borderRadius: '999px',
              border: '1px solid rgba(245,158,11,0.6)',
              backgroundColor: 'rgba(0,0,0,0.2)', color: '#F59E0B',
              fontSize: '11px', fontWeight: '700', letterSpacing: '3px',
              marginBottom: '24px', width: 'fit-content'
            }}>
              <Compass size={16} /> EXPLORE TANZANIA
            </div>

            <h1 style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              fontWeight: '700', lineHeight: '1.1', marginBottom: '24px'
            }}>
              {heroSlide.title}
            </h1>

            <p style={{
              fontSize: '18px', lineHeight: '1.8', color: 'rgba(255,255,255,0.8)',
              maxWidth: '500px', marginBottom: '32px'
            }}>
              {heroSlide.subtitle}
            </p>

            <Link to="/zanzibar-tours" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              backgroundColor: '#F59E0B', color: '#1B4D3E',
              padding: '16px 32px', borderRadius: '999px',
              fontWeight: '700', textDecoration: 'none',
              boxShadow: '0 10px 25px rgba(245,158,11,0.4)',
              width: 'fit-content', transition: 'all 0.3s ease'
            }}>
              Explore Tours <ArrowRight size={18} />
            </Link>
          </div>

          <div style={{ position: 'relative', minHeight: '400px' }}>
            <img src={heroSlide.image} alt="Zanzibar" style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, #1B4D3E 0%, transparent 30%)' }} />
          </div>
        </section>
      )}

      {/* ================= 2. STATS BAR ================= */}
      {showHero && (
        <div style={{
          maxWidth: '900px', margin: '-40px auto 48px', padding: '0 24px',
          position: 'relative', zIndex: 20
        }} data-destination-reveal>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
            backgroundColor: '#fff', borderRadius: '20px',
            boxShadow: '0 20px 50px rgba(27,77,62,0.15)',
            padding: '24px', border: '1px solid rgba(27,77,62,0.08)'
          }}>
            {[['12', 'Handpicked places'], ['6', 'Experience types'], ['2', 'Regions to explore']].map(([value, label], i) => (
              <div key={label} style={{
                textAlign: 'center',
                borderLeft: i > 0 ? '1px solid #f0f0f0' : 'none',
                padding: '0 12px'
              }}>
                <p style={{ fontSize: '28px', fontWeight: '800', color: '#1B4D3E', margin: 0 }}>{value}</p>
                <p style={{ fontSize: '12px', color: '#888', marginTop: '4px', margin: 0 }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= 3. PAGE INTRO ================= */}
      <div style={{ padding: '0 24px 40px', textAlign: 'center' }} data-destination-reveal>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '12px', fontWeight: '700', letterSpacing: '3px', color: '#1B4D3E', marginBottom: '16px' }}>
          <MapPin size={15} /> MADE FOR EXPLORING
        </span>
        <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2rem, 4vw, 3.2rem)', fontWeight: '700', color: '#1B4D3E', marginBottom: '16px' }}>
          Our Destinations
        </h2>
        <div style={{ width: '80px', height: '4px', backgroundColor: '#F59E0B', margin: '0 auto 16px', borderRadius: '999px' }} />
        <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '16px', color: '#666', lineHeight: '1.7' }}>
          From Zanzibar beaches to Serengeti plains
        </p>
      </div>

      {/* ================= 4. FILTERS & SEARCH ================= */}
      <div style={{ maxWidth: '1320px', margin: '0 auto 40px', padding: '0 24px' }}>
        <div style={{
          display: 'flex', flexDirection: 'row', flexWrap: 'wrap',
          alignItems: 'center', justifyContent: 'space-between', gap: '20px',
          backgroundColor: '#fff', borderRadius: '20px', padding: '20px',
          boxShadow: '0 8px 30px rgba(27,77,62,0.06)',
          border: '1px solid rgba(27,77,62,0.08)'
        }} data-destination-reveal>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {categories.map((cat) => {
              const CategoryIcon = categoryIcons[cat];
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '6px',
                    padding: '10px 16px', borderRadius: '999px',
                    backgroundColor: isActive ? '#1B4D3E' : '#F3F7F3',
                    color: isActive ? '#fff' : '#555',
                    border: 'none', cursor: 'pointer',
                    fontSize: '13px', fontWeight: '600',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = 'rgba(27,77,62,0.08)';
                      e.currentTarget.style.color = '#1B4D3E';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = '#F3F7F3';
                      e.currentTarget.style.color = '#555';
                    }
                  }}
                >
                  <CategoryIcon size={14} />
                  {cat}
                </button>
              );
            })}
          </div>
          <div style={{ position: 'relative', width: '100%', maxWidth: '300px' }}>
            <input
              type="text"
              placeholder="Search destinations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%', padding: '12px 16px 12px 44px',
                borderRadius: '999px', border: '1px solid #e5e7eb',
                backgroundColor: '#F9FAFB', fontSize: '14px', outline: 'none',
                transition: 'all 0.3s ease'
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#1B4D3E';
                e.currentTarget.style.backgroundColor = '#fff';
                e.currentTarget.style.boxShadow = '0 0 0 4px rgba(27,77,62,0.1)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = '#e5e7eb';
                e.currentTarget.style.backgroundColor = '#F9FAFB';
                e.currentTarget.style.boxShadow = 'none';
              }}
            />
            <Search size={17} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#999' }} />
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 8px 0', fontSize: '13px', color: '#888' }}>
          <span>{filteredDestinations.length} {filteredDestinations.length === 1 ? 'place' : 'places'} to explore</span>
          {(searchTerm || activeCategory !== 'All') && (
            <button type="button" onClick={() => { setSearchTerm(''); setActiveCategory('All'); }} style={{ background: 'none', border: 'none', color: '#1B4D3E', fontWeight: '700', cursor: 'pointer' }}>
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* ================= 5. DESTINATIONS GRID (4 Columns kwenye Desktop) ================= */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 24px' }}>
        {filteredDestinations.length === 0 ? (
          <div style={{ borderRadius: '24px', backgroundColor: '#fff', padding: '80px 24px', textAlign: 'center', color: '#666', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }} data-destination-reveal>
            <Compass size={48} style={{ margin: '0 auto 16px', color: 'rgba(27,77,62,0.3)' }} />
            <p style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>No destinations found.</p>
            <p style={{ fontSize: '14px' }}>Try adjusting your search or filter.</p>
          </div>
        ) : (
          <div className="dest-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
            {filteredDestinations.map((dest, index) => (
              <Link
                to={dest.category === 'Safari' ? '/packages' : '/zanzibar-tours'}
                key={dest.id}
                data-destination-reveal
                data-delay={(index % 6) + 1}
                style={{
                  position: 'relative', display: 'block', height: '300px', width: '100%',
                  overflow: 'hidden', borderRadius: '18px',
                  boxShadow: '0 8px 25px rgba(27,77,62,0.08)',
                  textDecoration: 'none', transition: 'all 0.4s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 20px 45px rgba(27,77,62,0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(27,77,62,0.08)';
                }}
              >
                <img
                  src={dest.image}
                  alt={dest.name}
                  loading="lazy"
                  decoding="async"
                  style={{
                    position: 'absolute', inset: 0, width: '100%', height: '100%',
                    objectFit: 'cover', transition: 'transform 0.7s ease'
                  }}
                />

                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(27,77,62,0.95), rgba(27,77,62,0.2), transparent)' }} />

                <div style={{
                  position: 'absolute', left: '14px', top: '14px',
                  borderRadius: '999px', backgroundColor: 'rgba(0,0,0,0.35)',
                  padding: '5px 10px', fontSize: '9px', fontWeight: '700',
                  textTransform: 'uppercase', letterSpacing: '1px', color: '#fff',
                  backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.2)'
                }}>
                  {dest.category}
                </div>

                <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', padding: '20px' }}>
                  <h3 style={{
                    fontFamily: '"Playfair Display", serif', fontSize: '18px',
                    fontWeight: '700', color: '#fff', marginBottom: '4px',
                    lineHeight: '1.2'
                  }}>
                    {dest.name}
                  </h3>
                  <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.8)', margin: 0 }}>
                    {dest.subtitle}
                  </p>
                </div>

                <div style={{
                  position: 'absolute', bottom: '20px', right: '20px',
                  width: '36px', height: '36px', borderRadius: '50%',
                  backgroundColor: '#F59E0B', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 10px 25px rgba(245,158,11,0.4)',
                  transition: 'all 0.3s ease'
                }}>
                  <ArrowRight size={16} color="#1B4D3E" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* ================= 6. CTA SECTION ================= */}
      {showHero && (
        <section style={{ maxWidth: '1320px', margin: '80px auto 0', padding: '0 24px' }} data-destination-reveal>
          <div style={{
            position: 'relative', overflow: 'hidden', borderRadius: '32px',
            backgroundColor: '#1B4D3E', padding: '64px 32px',
            boxShadow: '0 30px 80px rgba(27,77,62,0.25)'
          }}>
            <img
              src="/slider/slider11.jpeg"
              alt="Zanzibar aerial"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.25 }}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(27,77,62,0.95), rgba(27,77,62,0.7))' }} />

            <div style={{ position: 'relative', zIndex: 2, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px', alignItems: 'center' }}>
              <div>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  borderRadius: '999px', border: '1px solid rgba(245,158,11,0.4)',
                  backgroundColor: 'rgba(245,158,11,0.1)', padding: '8px 16px',
                  fontSize: '11px', fontWeight: '700', letterSpacing: '2px', color: '#F59E0B'
                }}>
                  <Compass size={15} /> YOUR NEXT JOURNEY
                </span>
                <h2 style={{
                  marginTop: '20px', fontFamily: '"Playfair Display", serif',
                  fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: '700', color: '#fff', lineHeight: '1.2'
                }}>
                  Ready to explore these incredible places?
                </h2>
                <p style={{ marginTop: '16px', fontSize: '16px', color: 'rgba(255,255,255,0.8)', lineHeight: '1.7' }}>
                  Let our local team help you choose the right island tour or plan a Tanzania safari around the places you want to see.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '32px' }}>
                  <Link to="/zanzibar-tours" style={{
                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                    backgroundColor: '#F59E0B', color: '#1B4D3E',
                    padding: '14px 28px', borderRadius: '999px',
                    fontWeight: '700', textDecoration: 'none'
                  }}>
                    Explore Zanzibar Tours <ArrowRight size={17} />
                  </Link>
                  <Link to="/packages" style={{
                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                    border: '1px solid rgba(255,255,255,0.5)',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    color: '#fff', padding: '14px 28px',
                    borderRadius: '999px', fontWeight: '700', textDecoration: 'none'
                  }}>
                    View Tanzania Safaris <ArrowRight size={17} />
                  </Link>
                </div>
              </div>

              <div style={{
                borderRadius: '24px', border: '1px solid rgba(255,255,255,0.2)',
                backgroundColor: 'rgba(255,255,255,0.1)', padding: '32px',
                color: '#fff', backdropFilter: 'blur(10px)'
              }}>
                <div style={{
                  width: '56px', height: '56px', borderRadius: '50%',
                  backgroundColor: '#F59E0B', color: '#1B4D3E',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <ShieldCheck size={26} />
                </div>
                <h3 style={{ marginTop: '20px', fontFamily: '"Playfair Display", serif', fontSize: '22px', fontWeight: '700' }}>
                  Local experts, personal trips
                </h3>
                <p style={{ marginTop: '8px', fontSize: '14px', lineHeight: '1.7', color: 'rgba(255,255,255,0.8)' }}>
                  Get help with your itinerary, transport and the experiences that fit your travel plans.
                </p>
                <a href="https://wa.me/255789922539" target="_blank" rel="noreferrer" style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  marginTop: '24px', fontSize: '14px', fontWeight: '700',
                  color: '#F59E0B', textDecoration: 'none'
                }}>
                  <MessageCircle size={17} /> Chat with our team <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

    </div>
  );
};

export default Destination;