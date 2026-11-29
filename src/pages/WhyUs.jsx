// src/components/WhyUs.jsx
import { useEffect } from 'react';
import {
  Star, Diamond, ShieldCheck, Lock,
  Headphones, Zap, TreePalm
} from 'lucide-react';

const features = [
  {
    icon: <Star size={28} />,
    title: 'Local Expert Guides',
    description: 'Explore Zanzibar with experienced local guides who know every hidden gem.'
  },
  {
    icon: <Diamond size={28} />,
    title: 'Tailor-Made Itineraries',
    description: 'Custom tours designed just for you, matching your interests and travel style.'
  },
  {
    icon: <ShieldCheck size={28} />,
    title: 'Best Price Guarantee',
    description: 'Get the best value for your money with our transparent pricing.'
  },
  {
    icon: <Lock size={28} />,
    title: 'Licensed & Insured',
    description: 'Travel with confidence and peace of mind knowing you are fully protected.'
  },
  {
    icon: <Headphones size={28} />,
    title: '24/7 Support',
    description: 'We are always here to assist you before, during and after your journey.'
  },
  {
    icon: <Zap size={28} />,
    title: 'Fast Response',
    description: 'Quick and responsive service — we reply to all inquiries within 24 hours.'
  }
];

const WhyUs = () => {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-why-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('why-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section style={{
      position: 'relative',
      width: '100%',
      overflow: 'hidden',
      backgroundColor: '#F8FBF9',
      padding: '80px 24px',
      fontFamily: '"Montserrat", sans-serif'
    }}>
      <style>{`
        [data-why-reveal] {
          opacity: 0;
          transform: translateY(50px);
          transition: opacity 0.8s ease, transform 0.8s cubic-bezier(0.22, 0.68, 0.22, 1);
        }
        [data-why-reveal].why-visible {
          opacity: 1;
          transform: translateY(0);
        }
        [data-why-reveal][data-delay='1'] { transition-delay: 0.1s; }
        [data-why-reveal][data-delay='2'] { transition-delay: 0.2s; }
        [data-why-reveal][data-delay='3'] { transition-delay: 0.3s; }
        [data-why-reveal][data-delay='4'] { transition-delay: 0.4s; }
        [data-why-reveal][data-delay='5'] { transition-delay: 0.5s; }
        [data-why-reveal][data-delay='6'] { transition-delay: 0.6s; }
        @media (prefers-reduced-motion: reduce) {
          [data-why-reveal] { opacity: 1 !important; transform: none !important; transition: none !important; }
        }
      `}</style>

      <div style={{ position: 'relative', zIndex: 10, maxWidth: '1440px', margin: '0 auto' }}>

        {/* Kichwa cha Sehemu */}
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 20px',
            borderRadius: '999px',
            border: '1px solid rgba(245,158,11,0.4)',
            backgroundColor: '#fff',
            color: '#1B4D3E',
            fontWeight: '700',
            letterSpacing: '2px',
            fontSize: '12px',
            marginBottom: '20px',
            boxShadow: '0 4px 10px rgba(0,0,0,0.03)'
          }}>
            <TreePalm size={16} color="#F59E0B" />
            WHY CHOOSE US
          </div>

          <h2 style={{
            fontFamily: '"Playfair Display", serif',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: '700',
            color: '#1B4D3E',
            marginBottom: '16px'
          }}>
            Why Choose Sulesh Tours
          </h2>

          <p style={{
            maxWidth: '600px',
            margin: '0 auto',
            fontSize: '16px',
            lineHeight: '1.7',
            color: '#557078'
          }}>
            Experience the best of Zanzibar and Tanzania with our professional and reliable tour services.
          </p>

          {/* Mstari wa Mapambo */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            width: '112px',
            margin: '24px auto 0'
          }}>
            <span style={{ height: '4px', flex: 1, borderRadius: '999px', backgroundColor: '#1B4D3E' }}></span>
            <span style={{ height: '10px', width: '10px', transform: 'rotate(45deg)', borderRadius: '2px', backgroundColor: '#F59E0B' }}></span>
            <span style={{ height: '4px', flex: 1, borderRadius: '999px', backgroundColor: 'rgba(27,77,62,0.25)' }}></span>
          </div>
        </div>

        {/* Grid ya Kadi 6 (Vertical Layout) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px'
        }}>
          {features.map((feature, index) => (
            <div
              key={index}
              data-why-reveal="up"
              data-delay={(index % 6) + 1}
              style={{
                position: 'relative',
                backgroundColor: '#fff',
                borderRadius: '24px',
                padding: '32px 28px',
                border: '1px solid #E4EEE8',
                boxShadow: '0 10px 30px rgba(7,86,109,0.05)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                overflow: 'hidden',
                transition: 'all 0.4s ease',
                cursor: 'default'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.boxShadow = '0 25px 60px rgba(27,77,62,0.15)';
                e.currentTarget.style.borderColor = 'rgba(245,158,11,0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(7,86,109,0.05)';
                e.currentTarget.style.borderColor = '#E4EEE8';
              }}
            >
              {/* Mstari wa Juu wa Gradient */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: 'linear-gradient(90deg, #1B4D3E, #F59E0B)',
                transform: 'scaleX(0.3)',
                transformOrigin: 'center',
                transition: 'transform 0.4s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scaleX(1)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scaleX(0.3)'}
              />

              {/* Namba Kubwa ya Background */}
              <span style={{
                position: 'absolute',
                top: '16px',
                right: '20px',
                fontFamily: '"Playfair Display", serif',
                fontSize: '72px',
                fontWeight: '700',
                color: 'rgba(27,77,62,0.05)',
                lineHeight: 1,
                zIndex: 0,
                userSelect: 'none'
              }}>
                0{index + 1}
              </span>

              {/* Icon */}
              <div style={{
                position: 'relative',
                zIndex: 1,
                width: '72px',
                height: '72px',
                borderRadius: '20px',
                backgroundColor: 'rgba(27,77,62,0.08)',
                color: '#1B4D3E',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '24px',
                transition: 'all 0.4s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#1B4D3E';
                e.currentTarget.style.color = '#F59E0B';
                e.currentTarget.style.transform = 'rotate(-8deg) scale(1.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(27,77,62,0.08)';
                e.currentTarget.style.color = '#1B4D3E';
                e.currentTarget.style.transform = 'rotate(0) scale(1)';
              }}
              >
                {feature.icon}
              </div>

              {/* Kichwa */}
              <h3 style={{
                position: 'relative',
                zIndex: 1,
                fontFamily: '"Playfair Display", serif',
                fontSize: '20px',
                fontWeight: '700',
                color: '#1B4D3E',
                marginBottom: '12px',
                transition: 'color 0.3s ease'
              }}>
                {feature.title}
              </h3>

              {/* Maelezo */}
              <p style={{
                position: 'relative',
                zIndex: 1,
                fontSize: '14px',
                lineHeight: '1.7',
                color: '#557078',
                margin: 0
              }}>
                {feature.description}
              </p>

              {/* Mstari wa Chini */}
              <div style={{
                width: '40px',
                height: '3px',
                marginTop: '20px',
                borderRadius: '999px',
                background: 'linear-gradient(90deg, #1B4D3E, #F59E0B)',
                transition: 'width 0.4s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.width = '64px'}
              onMouseLeave={(e) => e.currentTarget.style.width = '40px'}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;