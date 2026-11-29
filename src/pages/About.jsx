import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Compass, Heart, Shield, Users,
  MapPin, Star, MessageCircle, Globe, Sun, Waves, Palmtree, Award
} from 'lucide-react';

const WHATSAPP_NUMBER = '255789922539';

// ==== COUNTER COMPONENT ====
const Counter = ({ end, suffix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [started, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const AboutUs = () => {
  // ==== REVEAL ON SCROLL ====
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const stats = [
    { end: 10, suffix: '+', label: 'Years Experience', icon: <Award size={24} /> },
    { end: 500, suffix: '+', label: 'Happy Clients', icon: <Users size={24} /> },
    { end: 50, suffix: '+', label: 'Tour Packages', icon: <Compass size={24} /> },
    { end: 24, suffix: '/7', label: 'Support Available', icon: <MessageCircle size={24} /> }
  ];

  const values = [
    { icon: <Heart size={28} />, title: 'Our Mission', desc: 'To provide authentic, memorable and enjoyable travel experiences across Zanzibar and Tanzania through personalized service and local knowledge.' },
    { icon: <Globe size={28} />, title: 'Our Vision', desc: 'To become a trusted travel partner for visitors discovering the beauty, culture and natural wonders of East Africa.' },
    { icon: <Shield size={28} />, title: 'Our Values', desc: 'Authenticity, Customer First, Professionalism, Safety and Trust, Respect for Local Culture, Responsible Tourism.' }
  ];

  const whyUs = [
    { icon: <MapPin size={24} />, title: 'Local Knowledge', desc: 'Discover beautiful places and hidden gems with local destination knowledge.' },
    { icon: <Users size={24} />, title: 'Friendly Guides', desc: 'Enjoy your journey with welcoming guides who make your experience special.' },
    { icon: <Star size={24} />, title: 'Personalized Trips', desc: 'Choose experiences that match your interests, schedule and travel style.' },
    { icon: <MessageCircle size={24} />, title: 'Booking Assistance', desc: 'Get help with your questions and travel arrangements before your journey.' },
    { icon: <Waves size={24} />, title: 'Authentic Experiences', desc: 'Experience the beauty, culture and traditions of Zanzibar.' },
    { icon: <Sun size={24} />, title: 'Island & Safari Adventures', desc: 'Combine tropical island experiences with unforgettable mainland adventures.' }
  ];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FCFBF8', fontFamily: '"Montserrat", sans-serif', overflowX: 'hidden' }}>
      <style>{`
        [data-reveal] { opacity: 0; transform: translateY(50px); transition: opacity 0.9s ease, transform 0.9s cubic-bezier(0.22, 0.68, 0.22, 1); }
        [data-reveal].reveal-visible { opacity: 1; transform: translateY(0); }
        [data-reveal='left'] { transform: translateX(-60px); }
        [data-reveal='left'].reveal-visible { transform: translateX(0); }
        [data-reveal='right'] { transform: translateX(60px); }
        [data-reveal='right'].reveal-visible { transform: translateX(0); }
        [data-delay='1'] { transition-delay: 0.15s; }
        [data-delay='2'] { transition-delay: 0.3s; }
        [data-delay='3'] { transition-delay: 0.45s; }
        [data-delay='4'] { transition-delay: 0.6s; }
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-15px); } }
        @keyframes pulse-ring { 0% { transform: scale(0.9); opacity: 1; } 100% { transform: scale(1.4); opacity: 0; } }
        .float-anim { animation: float 4s ease-in-out infinite; }
        .pulse-ring::before { content: ''; position: absolute; inset: -8px; border-radius: 50%; border: 2px solid #F59E0B; animation: pulse-ring 2s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          [data-reveal], .float-anim, .pulse-ring::before { animation: none !important; transition: none !important; opacity: 1 !important; transform: none !important; }
        }
      `}</style>

      {/* ================= 1. OUR STORY (Split-Screen + Overlay Card) ================= */}
      <section style={{ padding: '100px 24px', maxWidth: '1300px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '64px', alignItems: 'center' }}>
          <div data-reveal="left" style={{ position: 'relative' }}>
            <div style={{
              position: 'relative', borderRadius: '30px', overflow: 'hidden',
              boxShadow: '0 30px 80px rgba(27,77,62,0.2)', transform: 'rotate(-2deg)',
              transition: 'transform 0.5s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'rotate(0deg) scale(1.02)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'rotate(-2deg) scale(1)'}
            >
              <img src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=85&w=1000&auto=format&fit=crop" alt="Zanzibar" style={{ width: '100%', height: '520px', objectFit: 'cover', display: 'block' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(27,77,62,0.7), transparent)' }} />
            </div>
            <div className="float-anim" style={{
              position: 'absolute', bottom: '-20px', right: '-10px', backgroundColor: '#fff',
              borderRadius: '20px', padding: '24px 28px', boxShadow: '0 20px 50px rgba(0,0,0,0.15)',
              display: 'flex', alignItems: 'center', gap: '16px'
            }}>
              <div className="pulse-ring" style={{ position: 'relative', width: '56px', height: '56px', borderRadius: '50%', backgroundColor: '#1B4D3E', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Award size={26} color="#F59E0B" />
              </div>
              <div>
                <p style={{ margin: 0, fontSize: '22px', fontWeight: '800', color: '#1B4D3E' }}>100% Local</p>
                <p style={{ margin: 0, fontSize: '13px', color: '#777' }}>Island Experts</p>
              </div>
            </div>
          </div>

          <div data-reveal="right">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 18px', borderRadius: '999px', backgroundColor: 'rgba(27,77,62,0.08)', color: '#1B4D3E', fontWeight: '700', letterSpacing: '2px', fontSize: '12px', marginBottom: '24px' }}>
              <Compass size={15} /> OUR STORY
            </div>
            <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2rem, 4vw, 3.2rem)', fontWeight: '700', color: '#1B4D3E', marginBottom: '28px', lineHeight: '1.2' }}>
              A Journey of Passion <br /><span style={{ color: '#F59E0B' }}>& Adventure</span>
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', color: '#555', lineHeight: '1.9', fontSize: '16px' }}>
              <p><strong style={{ color: '#1B4D3E' }}>Sulesh Tours & Safaris</strong> was born from a deep love for our beautiful island. Our mission is simple: to share the magic of Zanzibar and Tanzania with travelers from around the world.</p>
              <p>Our team is made up of passionate local experts who know the beauty of our destinations, from the historic streets of Stone Town to the beautiful waters around Mnemba Island.</p>
              <p>Whether you are looking for a relaxing beach escape, a cultural experience or an exciting wildlife safari, we are here to help you create unforgettable memories.</p>
            </div>
            <Link to="/safaris" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', backgroundColor: '#1B4D3E', color: '#fff', fontWeight: '700', padding: '18px 36px', borderRadius: '999px', marginTop: '36px', textDecoration: 'none', transition: 'all 0.3s ease', boxShadow: '0 15px 35px rgba(27,77,62,0.3)' }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#F59E0B'; e.currentTarget.style.color = '#1B4D3E'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#1B4D3E'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.transform = 'translateY(0)'; }}>
              Discover Our Tours <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= 2. STATS (Kadi 4 zenye Icon na Mistari) ================= */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg, #1B4D3E 0%, #0F2E25 100%)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px', position: 'relative', zIndex: 2 }}>
          {stats.map((stat, i) => (
            <div key={i} data-reveal="up" data-delay={i + 1} style={{
              backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '20px', padding: '32px 24px',
              textAlign: 'center', color: '#fff', border: '1px solid rgba(255,255,255,0.1)',
              transition: 'all 0.4s ease'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.borderColor = 'rgba(245,158,11,0.4)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
            >
              <span style={{ display: 'inline-flex', width: '56px', height: '56px', borderRadius: '16px', backgroundColor: 'rgba(245,158,11,0.15)', color: '#F59E0B', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>{stat.icon}</span>
              <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: '800', color: '#F59E0B', margin: 0, lineHeight: 1 }}>
                <Counter end={stat.end} suffix={stat.suffix} />
              </h3>
              <p style={{ marginTop: '8px', fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)' }}>{stat.label}</p>
              <div style={{ width: '40px', height: '3px', backgroundColor: '#F59E0B', margin: '16px auto 0', borderRadius: '999px' }} />
            </div>
          ))}
        </div>
      </section>

      {/* ================= 3. MISSION, VISION, VALUES (Kadi 3 Zenye Namba Kubwa) ================= */}
      <section style={{ padding: '100px 24px', backgroundColor: '#FCFBF8' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }} data-reveal="up">
            <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '700', color: '#1B4D3E', marginBottom: '16px' }}>What Drives Us</h2>
            <p style={{ color: '#666', maxWidth: '600px', margin: '0 auto' }}>Our mission, vision and values shape every journey we create for you.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px' }}>
            {values.map((item, i) => (
              <div key={i} data-reveal="up" data-delay={i + 1} style={{
                position: 'relative', backgroundColor: '#fff', borderRadius: '24px', padding: '40px 32px',
                boxShadow: '0 15px 40px rgba(27,77,62,0.08)', border: '1px solid rgba(27,77,62,0.08)',
                overflow: 'hidden', transition: 'all 0.4s ease'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = '0 25px 60px rgba(27,77,62,0.15)'; e.currentTarget.style.borderColor = 'rgba(245,158,11,0.3)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 15px 40px rgba(27,77,62,0.08)'; e.currentTarget.style.borderColor = 'rgba(27,77,62,0.08)'; }}
              >
                <span style={{ position: 'absolute', top: '20px', right: '24px', fontFamily: '"Playfair Display", serif', fontSize: '80px', fontWeight: '700', color: 'rgba(27,77,62,0.05)', lineHeight: 1 }}>0{i + 1}</span>
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <span style={{ display: 'inline-flex', width: '64px', height: '64px', borderRadius: '18px', backgroundColor: 'rgba(27,77,62,0.08)', color: '#1B4D3E', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>{item.icon}</span>
                  <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '26px', fontWeight: '700', color: '#1B4D3E', marginBottom: '12px' }}>{item.title}</h3>
                  <p style={{ color: '#666', fontSize: '15px', lineHeight: '1.8', margin: 0 }}>{item.desc}</p>
                </div>
                <div style={{ width: '48px', height: '3px', background: 'linear-gradient(90deg, #1B4D3E, #F59E0B)', borderRadius: '999px', marginTop: '24px' }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 4. WHY TRAVEL WITH US (Gridi 6 Kadi) ================= */}
      <section style={{ padding: '100px 24px', background: 'linear-gradient(135deg, #EAF8F5 0%, #FFF7E5 100%)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }} data-reveal="up">
            <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '700', color: '#1B4D3E', marginBottom: '16px' }}>Why Travel With Us</h2>
            <p style={{ color: '#666', maxWidth: '600px', margin: '0 auto' }}>Discover the difference of exploring Zanzibar and Tanzania with a team that cares.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {whyUs.map((item, i) => (
              <div key={i} data-reveal="up" data-delay={(i % 6) + 1} style={{
                backgroundColor: '#fff', borderRadius: '20px', padding: '32px 28px',
                boxShadow: '0 10px 30px rgba(27,77,62,0.06)', border: '1px solid rgba(27,77,62,0.08)',
                transition: 'all 0.4s ease', position: 'relative', overflow: 'hidden'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = '0 25px 50px rgba(27,77,62,0.12)'; e.currentTarget.style.borderColor = 'rgba(245,158,11,0.3)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(27,77,62,0.06)'; e.currentTarget.style.borderColor = 'rgba(27,77,62,0.08)'; }}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, #1B4D3E, #F59E0B)' }} />
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                  <span style={{ display: 'inline-flex', width: '56px', height: '56px', borderRadius: '16px', backgroundColor: 'rgba(27,77,62,0.08)', color: '#1B4D3E', alignItems: 'center', justifyContent: 'center' }}>{item.icon}</span>
                  <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '20px', fontWeight: '700', color: '#1B4D3E', margin: 0 }}>{item.title}</h3>
                </div>
                <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.7', margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 5. FINAL CTA (Picha ya Background + Vitufe 2) ================= */}
      <section style={{
        position: 'relative', padding: '120px 24px', overflow: 'hidden', textAlign: 'center',
        backgroundImage: 'linear-gradient(rgba(15,46,37,0.85), rgba(15,46,37,0.85)), url("https://images.unsplash.com/photo-1519046904884-53103b34b206?q=85&w=2000&auto=format&fit=crop")',
        backgroundSize: 'cover', backgroundPosition: 'center'
      }}>
        <div style={{ position: 'relative', zIndex: 2, maxWidth: '800px', margin: '0 auto' }} data-reveal="up">
          <Palmtree size={48} color="#F59E0B" style={{ margin: '0 auto 24px' }} />
          <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: '700', color: '#fff', lineHeight: '1.2', marginBottom: '24px' }}>
            Ready to Explore <br /><span style={{ color: '#F59E0B', fontStyle: 'italic' }}>Zanzibar & Tanzania?</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '18px', lineHeight: '1.8', maxWidth: '600px', margin: '0 auto 40px' }}>
            Let us help you plan an unforgettable trip through Zanzibar and Tanzania.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
            <Link to="/zanzibar-tours" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', borderRadius: '999px', padding: '16px 32px', backgroundColor: '#F59E0B', color: '#1B4D3E', fontWeight: 700, textDecoration: 'none', transition: 'all 0.3s ease' }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 15px 35px rgba(245,158,11,0.5)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              Explore Our Tours <ArrowRight size={18} />
            </Link>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', border: '2px solid #fff', borderRadius: '999px', padding: '16px 32px', color: '#fff', fontWeight: 700, textDecoration: 'none', transition: 'all 0.3s ease' }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#fff'; e.currentTarget.style.color = '#1B4D3E'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;