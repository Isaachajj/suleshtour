// src/components/Packages.jsx
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Star, ArrowRight, Compass, ShieldCheck,
  Map, PawPrint
} from 'lucide-react';
import heroImages from '../config/heroImages';

// ==========================================
// 1. DATA YA SAFARI PACKAGES
// ==========================================
export const safariPackages = [
  {
    id: 1,
    badge: 'Premium',
    badgeColor: 'bg-[#F59E0B]',
    badgeTextColor: 'text-gray-900',
    duration: '4 Days / 3 Nights',
    image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?q=80&w=900&auto=format&fit=crop',
    price: '1,450',
    title: 'Serengeti Classic Migration Safari',
    description: 'Witness the Great Migration in Serengeti with millions of wildebeest, zebra and luxury tented camps.',
    tags: ['Great Migration viewing', 'Big Five sightings', 'Luxury tented camps', 'Expert-guided game drives'],
    rating: 5.0,
    reviews: 378
  },
  {
    id: 2,
    badge: 'Epic',
    badgeColor: 'bg-green-600',
    badgeTextColor: 'text-white',
    duration: '9 Days / 8 Nights',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=900&auto=format&fit=crop',
    price: '3,850',
    title: 'Ultimate Tanzania Grand Safari',
    description: 'Explore Tarangire, Serengeti, Ngorongoro & Lake Natron on this ultimate 9-day adventure.',
    tags: ['Five national parks', 'Great Migration (seasonal)', 'Big Five encounters', 'Scenic lodge stays'],
    rating: 5.0,
    reviews: 198
  },
  {
    id: 3,
    badge: 'Iconic',
    badgeColor: 'bg-[#1B4D3E]',
    badgeTextColor: 'text-white',
    duration: '4 Days / 3 Nights',
    image: 'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?q=80&w=900&auto=format&fit=crop',
    price: '1,350',
    title: 'Serengeti & Ngorongoro Crater Safari',
    description: 'Two icons in one safari – Serengeti plains and Ngorongoro Crater with the Big Five.',
    tags: ['Serengeti National Park', 'Ngorongoro Crater descent', 'Big Five wildlife', 'Guided game drives'],
    rating: 4.9,
    reviews: 312
  },
  {
    id: 4,
    badge: 'Best Seller',
    badgeColor: 'bg-[#F59E0B]',
    badgeTextColor: 'text-gray-900',
    duration: '6 Days / 5 Nights',
    image: 'https://images.unsplash.com/photo-1521651201144-634f700b36ef?q=80&w=900&auto=format&fit=crop',
    price: '2,250',
    title: 'Classic Tanzania Northern Circuit Safari',
    description: 'Tarangire, Manyara, Serengeti, and Ngorongoro in one epic 6-day journey.',
    tags: ['Four iconic parks', 'Big Five & Great Migration', 'Daily game drives', 'Lodge & camp stays'],
    rating: 4.9,
    reviews: 267
  },
  {
    id: 5,
    badge: 'Romantic',
    badgeColor: 'bg-rose-500',
    badgeTextColor: 'text-white',
    duration: '3 Days / 2 Nights',
    image: 'https://images.unsplash.com/photo-1519066629447-267fffa62d4b?q=80&w=900&auto=format&fit=crop',
    price: '980',
    title: 'Ngorongoro Highlands & Crater Safari',
    description: '3-day Ngorongoro adventure with crater game drive, rim walk, and authentic Maasai cultural experience.',
    tags: ['Ngorongoro Crater descent', 'Crater rim walk', 'Maasai cultural visit', 'Highland lodge stay'],
    rating: 4.9,
    reviews: 234
  },
  {
    id: 6,
    badge: 'Wildlife',
    badgeColor: 'bg-teal-500',
    badgeTextColor: 'text-white',
    duration: '6 Days / 5 Nights',
    image: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?q=80&w=900&auto=format&fit=crop',
    price: '2,650',
    title: 'Serengeti Deep Wilderness Safari',
    description: 'Deep Serengeti immersion – 6 days exploring remote areas, walking safaris, and authentic bush camping.',
    tags: ['Remote Serengeti areas', 'Walking safari', 'Authentic bush camping', 'Wildlife tracking'],
    rating: 5.0,
    reviews: 156
  },
  {
    id: 7,
    badge: 'ELEPHANT COUNTRY',
    badgeColor: 'bg-amber-700',
    badgeTextColor: 'text-white',
    duration: '3 Days / 2 Nights',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=900&auto=format&fit=crop',
    price: '890',
    title: 'Tarangire Elephants & Baobabs Safari',
    description: 'Explore Tarangire’s baobab-dotted savannah and follow its large elephant herds on guided game drives.',
    tags: ['Tarangire National Park', 'Elephants & baobabs', 'Guided game drives', 'Savannah landscapes'],
    rating: 4.9,
    reviews: 143
  },
  {
    id: 8,
    badge: 'SCENIC ESCAPE',
    badgeColor: 'bg-sky-700',
    badgeTextColor: 'text-white',
    duration: '3 Days / 2 Nights',
    image: 'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?q=80&w=900&auto=format&fit=crop',
    price: '920',
    title: 'Lake Manyara Wildlife Safari',
    description: 'Discover Lake Manyara’s forest and lakeshore, with chances to spot tree-climbing lions and flamingos.',
    tags: ['Tree-climbing lions', 'Rift Valley scenery', 'Lakeshore wildlife', 'Flamingo spotting'],
    rating: 4.8,
    reviews: 118
  },
  {
    id: 9,
    badge: 'FROM ZANZIBAR',
    badgeColor: 'bg-teal-700',
    badgeTextColor: 'text-white',
    duration: '2 Days / 1 Night',
    image: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?q=80&w=900&auto=format&fit=crop',
    price: '780',
    title: 'Mikumi Short Safari from Zanzibar',
    description: 'Take a quick flight from Zanzibar for game drives across Mikumi’s open plains and wildlife-rich waterholes.',
    tags: ['Flight from Zanzibar', 'Mikumi game drives', 'Open savannah plains', 'Overnight safari stay'],
    rating: 4.9,
    reviews: 96
  },
  {
    id: 10,
    badge: 'HIKING & NATURE',
    badgeColor: 'bg-emerald-700',
    badgeTextColor: 'text-white',
    duration: '3 Days / 2 Nights',
    image: 'https://images.unsplash.com/photo-1521651201144-634f700b36ef?q=80&w=900&auto=format&fit=crop',
    price: '1,050',
    title: 'Udzungwa Waterfalls & Forest Trek',
    description: 'Hike through lush mountain forest to scenic waterfalls and look for Udzungwa’s endemic primates.',
    tags: ['Waterfall hikes', 'Endemic primates', 'Mountain forest trails', 'Local hiking guide'],
    rating: 4.8,
    reviews: 74
  }
];

// ==========================================
// 2. COMPONENT KUU (PackagesSection)
// ==========================================
const Packages = ({ showHero = true, showDestinations = true }) => {
  const heroSlide = { image: heroImages.safari, title: 'Wildlife Safari Adventures', subtitle: 'Discover Tanzania wildlife, migration and legendary national parks' };

  useEffect(() => {
    const elements = document.querySelectorAll('[data-safari-reveal]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('safari-visible');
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
        [data-safari-reveal] { opacity: 0; transform: translateY(36px); }
        [data-safari-reveal].safari-visible { opacity: 1; transform: none; transition: opacity .8s ease, transform .8s cubic-bezier(.22,.68,.22,1); }
        .safari-visible[data-delay='1'] { transition-delay: .08s; }
        .safari-visible[data-delay='2'] { transition-delay: .16s; }
        .safari-visible[data-delay='3'] { transition-delay: .24s; }
        .safari-visible[data-delay='4'] { transition-delay: .32s; }
        .safari-visible[data-delay='5'] { transition-delay: .40s; }
        .safari-visible[data-delay='6'] { transition-delay: .48s; }
        @keyframes safariHeroText { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: none; } }
        .safari-hero-text { animation: safariHeroText 1.1s ease-out both; }
        @media (max-width: 1024px) {
          .safari-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .safari-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {showHero && (
        <section style={{
          position: 'relative', height: '520px', width: '100%', overflow: 'hidden',
          backgroundColor: '#1B4D3E'
        }}>
          <img src={heroSlide.image} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(27,77,62,0.9), rgba(27,77,62,0.4), transparent)' }} />
          <div style={{ position: 'absolute', inset: 0, zIndex: 10, display: 'flex', alignItems: 'center', padding: '0 24px' }} className="safari-hero-text">
            <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
              <div style={{ maxWidth: '600px', color: '#fff' }}>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px', borderRadius: '999px',
                  border: '1px solid rgba(245,158,11,0.6)', backgroundColor: 'rgba(0,0,0,0.2)',
                  padding: '8px 16px', fontSize: '11px', fontWeight: '700',
                  letterSpacing: '3px', color: '#F59E0B', marginBottom: '20px'
                }}>
                  <PawPrint size={16} /> WILDLIFE ADVENTURES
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
                <Link to="/packages" style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  borderRadius: '999px', backgroundColor: '#F59E0B', color: '#1B4D3E',
                  padding: '16px 32px', fontWeight: '700', textDecoration: 'none',
                  boxShadow: '0 10px 25px rgba(245,158,11,0.4)', transition: 'all 0.3s ease'
                }}>
                  View Safari Packages <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <section style={{ position: 'relative', width: '100%', backgroundColor: '#FCFBF8', padding: '80px 24px', fontFamily: '"Montserrat", sans-serif', overflow: 'hidden' }}>

        <div style={{ maxWidth: '1440px', margin: '0 auto', position: 'relative', zIndex: 10 }}>

          {/* HEADER */}
          <div style={{ textAlign: 'center', marginBottom: '64px' }} data-safari-reveal="up">
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              padding: '8px 20px', borderRadius: '999px',
              border: '1px solid rgba(27,77,62,0.15)', backgroundColor: 'rgba(27,77,62,0.05)',
              color: '#1B4D3E', fontWeight: '700', letterSpacing: '2px', fontSize: '12px',
              marginBottom: '20px'
            }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#F59E0B' }} />
              WILDLIFE ADVENTURES
            </div>

            <h2 style={{
              fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              fontWeight: '700', color: '#1B4D3E', marginBottom: '16px', lineHeight: '1.2'
            }}>
              Tanzania Safari <br />
              <span style={{ color: '#F59E0B', fontStyle: 'italic' }}>Packages</span>
            </h2>

            <p style={{ fontSize: '17px', color: '#666', maxWidth: '600px', margin: '0 auto', lineHeight: '1.7' }}>
              Experience the thrill of African wildlife with our expertly crafted safari packages
            </p>

            {/* Mistari Mitatu ya Mapambo */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', width: '120px', margin: '24px auto 0' }}>
              <span style={{ height: '4px', flex: 1, borderRadius: '999px', backgroundColor: '#1B4D3E' }}></span>
              <span style={{ height: '10px', width: '10px', transform: 'rotate(45deg)', borderRadius: '2px', backgroundColor: '#F59E0B' }}></span>
              <span style={{ height: '4px', flex: 1, borderRadius: '999px', backgroundColor: 'rgba(27,77,62,0.25)' }}></span>
            </div>
          </div>

          {/* SAFARI CARDS GRID (3 kwa mstari) */}
          <div className="safari-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '32px'
          }}>
            {safariPackages.map((pkg, index) => (
              <div key={pkg.id} data-safari-reveal="up" data-delay={(index % 6) + 1}>
                <SafariCard pkg={pkg} />
              </div>
            ))}
          </div>

          {!showDestinations && (
            <div style={{ textAlign: 'center', marginTop: '40px' }}>
              <Link to="/safaris" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', borderRadius: '999px', backgroundColor: '#1B4D3E', color: '#fff', padding: '13px 24px', fontWeight: '700', textDecoration: 'none' }}>
                View All Tanzania Safaris <ArrowRight size={17} />
              </Link>
            </div>
          )}

        </div>

        {/* SAFARI DESTINATIONS */}
        {showDestinations && (
          <section style={{ position: 'relative', overflow: 'hidden', backgroundColor: '#F8FBF9', padding: '80px 24px', marginTop: '80px', borderTop: '1px solid rgba(27,77,62,0.1)' }}>
            <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
              <div style={{ textAlign: 'center', marginBottom: '48px' }} data-safari-reveal="up">
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  borderRadius: '999px', backgroundColor: 'rgba(27,77,62,0.08)',
                  padding: '8px 16px', fontSize: '11px', fontWeight: '700',
                  letterSpacing: '3px', color: '#1B4D3E'
                }}>
                  <Map size={15} /> SAFARI DESTINATIONS
                </span>
                <h2 style={{
                  marginTop: '20px', fontFamily: '"Playfair Display", serif',
                  fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: '700', color: '#1B4D3E'
                }}>
                  Where We Take You
                </h2>
                <p style={{ marginTop: '16px', color: '#666', fontSize: '17px' }}>
                  Explore Tanzania's most iconic national parks and reserves
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', width: '120px', margin: '24px auto 0' }}>
                  <span style={{ height: '4px', flex: 1, borderRadius: '999px', backgroundColor: '#1B4D3E' }}></span>
                  <span style={{ height: '10px', width: '10px', transform: 'rotate(45deg)', borderRadius: '2px', backgroundColor: '#F59E0B' }}></span>
                  <span style={{ height: '4px', flex: 1, borderRadius: '999px', backgroundColor: 'rgba(27,77,62,0.25)' }}></span>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                {[
                  { name: 'Serengeti', description: 'Witness the Great Migration & Big Five', icon: '🦁', image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?q=80&w=900&auto=format&fit=crop', packageId: 1 },
                  { name: 'Ngorongoro', description: 'World’s largest intact caldera', icon: '🌋', image: 'https://images.unsplash.com/photo-1519066629447-267fffa62d4b?q=80&w=900&auto=format&fit=crop', packageId: 5 },
                  { name: 'Tarangire', description: 'Massive elephant herds & baobabs', icon: '🐘', image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=900&auto=format&fit=crop', packageId: 7 },
                  { name: 'Lake Manyara', description: 'Tree-climbing lions & flamingos', icon: '🦩', image: 'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?q=80&w=900&auto=format&fit=crop', packageId: 8 },
                  { name: 'Mikumi', description: 'Perfect short safari from Zanzibar', icon: '🦒', image: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?q=80&w=900&auto=format&fit=crop', packageId: 9 },
                  { name: 'Udzungwa', description: 'Hiking, waterfalls & endemic primates', icon: '🌿', image: 'https://images.unsplash.com/photo-1521651201144-634f700b36ef?q=80&w=900&auto=format&fit=crop', packageId: 10 }
                ].map((destination, index) => (
                  <Link
                    key={destination.name}
                    to={`/safari/${destination.packageId}`}
                    style={{
                      position: 'relative', height: '280px', overflow: 'hidden',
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
                    data-safari-reveal="up"
                    data-delay={(index % 6) + 1}
                  >
                    <img src={destination.image} alt={`${destination.name} safari`} loading="lazy" decoding="async" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(27,77,62,0.95), rgba(27,77,62,0.3), transparent)' }} />
                    <span style={{
                      position: 'absolute', left: '20px', top: '20px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      width: '48px', height: '48px', borderRadius: '50%',
                      backgroundColor: 'rgba(0,0,0,0.25)', border: '1px solid rgba(255,255,255,0.2)',
                      fontSize: '24px', backdropFilter: 'blur(5px)'
                    }} aria-hidden="true">{destination.icon}</span>
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '24px', color: '#fff' }}>
                      <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '24px', fontWeight: '700', margin: 0 }}>{destination.name}</h3>
                      <p style={{ marginTop: '8px', fontSize: '14px', color: 'rgba(255,255,255,0.8)' }}>{destination.description}</p>
                      <span style={{
                        display: 'inline-flex', alignItems: 'center', gap: '8px',
                        marginTop: '16px', fontSize: '14px', fontWeight: '700', color: '#F59E0B'
                      }}>
                        Explore destination <ArrowRight size={16} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </section>
    </>
  );
};

// ==========================================
// 3. SAFARI CARD COMPONENT (HAIJABADILISHWA)
// ==========================================
const SafariCard = ({ pkg }) => {
  return (
    <div
      className="experience-card safari-card-shell"
      style={{ backgroundColor: '#fff', borderRadius: '20px', overflow: 'hidden', display: 'flex', flexDirection: 'column', position: 'relative' }}
    >
      {/* Image Area */}
      <div style={{ position: 'relative', height: '240px', overflow: 'hidden' }}>
        <img
          src={pkg.image}
          alt={pkg.title}
          loading="lazy"
          decoding="async"
          className="experience-card-image"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />

        {/* Badges */}
        <div style={{
          position: 'absolute', top: '16px', left: '16px',
          backgroundColor: '#1B4D3E', color: '#fff',
          padding: '6px 14px', borderRadius: '8px',
          display: 'flex', alignItems: 'center', gap: '6px',
          fontSize: '11px', fontWeight: '700',
          boxShadow: '0 4px 15px rgba(27,77,62,0.3)'
        }}>
          <Star size={12} fill="#F59E0B" color="#F59E0B" />
          {pkg.badge}
        </div>
        <div style={{
          position: 'absolute', top: '16px', right: '16px',
          backgroundColor: 'rgba(0,0,0,0.7)', color: '#fff',
          padding: '6px 12px', borderRadius: '8px',
          display: 'flex', alignItems: 'center', gap: '6px',
          fontSize: '11px', fontWeight: '600'
        }}>
          <Compass size={12} />
          {pkg.duration}
        </div>

        {/* Price Box */}
        <div style={{
          position: 'absolute', bottom: '16px', right: '16px',
          backgroundColor: '#fff', borderRadius: '12px',
          padding: '10px 16px', textAlign: 'center',
          boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
          borderTop: '4px solid #F59E0B'
        }}>
          <span style={{ fontSize: '10px', color: '#888', display: 'block', textTransform: 'uppercase', fontWeight: '600' }}>FROM</span>
          <span style={{ fontSize: '22px', fontWeight: '800', color: '#1B4D3E', display: 'block', lineHeight: 1 }}>${pkg.price}</span>
          <span style={{ fontSize: '10px', color: '#888', display: 'block' }}>/ person</span>
        </div>
      </div>

      {/* Content Area */}
      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <h3 style={{
          fontFamily: '"Playfair Display", serif', fontSize: '20px',
          fontWeight: '700', color: '#1B4D3E', marginBottom: '8px',
          lineHeight: '1.3'
        }}>
          {pkg.title}
        </h3>

        <p style={{ color: '#666', fontSize: '14px', marginBottom: '16px', lineHeight: '1.6' }}>
          {pkg.description}
        </p>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
          {pkg.tags.map((tag, index) => (
            <span key={index} style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              backgroundColor: 'rgba(27,77,62,0.06)', color: '#1B4D3E',
              fontSize: '12px', fontWeight: '600',
              padding: '7px 11px', borderRadius: '8px',
              border: '1px solid rgba(27,77,62,0.1)'
            }}>
              <ShieldCheck size={12} color="#1B4D3E" />
              {tag}
            </span>
          ))}
        </div>

        {/* Footer: Rating & Button */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid #f0f0f0'
        }}>
          <div className="experience-rating" aria-label={`${pkg.rating} out of 5 stars`} style={{ fontSize: '14px', fontWeight: '600', color: '#555' }}>
            <span aria-hidden="true" style={{ display: 'inline-flex', color: '#F59E0B', letterSpacing: '1px', fontSize: '15px' }}>
              {Array.from({ length: 5 }, (_, starIndex) => <span key={starIndex} style={{ opacity: pkg.rating >= starIndex + 1 ? 1 : pkg.rating > starIndex ? 0.55 : 0.2 }}>★</span>)}
            </span>
            <span>{pkg.rating}</span>
            <span style={{ color: '#999', fontWeight: '400', fontSize: '12px' }}>({pkg.reviews})</span>
          </div>

          <Link
            to={`/safari/${pkg.id}`}
            style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              backgroundColor: '#1B4D3E', color: '#fff',
              fontSize: '13px', fontWeight: '700',
              padding: '10px 18px', borderRadius: '8px',
              textDecoration: 'none', transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#F59E0B';
              e.currentTarget.style.color = '#1B4D3E';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#1B4D3E';
              e.currentTarget.style.color = '#fff';
            }}
          >
            View Safari
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Packages;
