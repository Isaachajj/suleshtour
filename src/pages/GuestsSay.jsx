// src/components/GuestsSay.jsx
import { useEffect, useState } from 'react';
import {
  Star, ChevronLeft, ChevronRight, MessageCircle, Quote
} from 'lucide-react';

const reviews = [
  {
    id: 1,
    stars: 5,
    text: "The Zanzibar Tour was simply amazing! Our guide was fantastic and the experience unforgettable.",
    name: "Sarah Mitchell",
    country: "United Kingdom",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    id: 2,
    stars: 5,
    text: "Sulesh Tours provided excellent service. Highly recommended!",
    name: "James Thompson",
    country: "Australia",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    id: 3,
    stars: 5,
    text: "Beautiful beaches, wonderful people and great organization.",
    name: "Maria Gonzalez",
    country: "Spain",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg"
  },
  {
    id: 4,
    stars: 5,
    text: "An unforgettable experience in Zanzibar. We will definitely come back!",
    name: "David Wilson",
    country: "Canada",
    avatar: "https://randomuser.me/api/portraits/men/75.jpg"
  },
  {
    id: 5,
    stars: 5,
    text: "The Safari was out of this world. Our guide knew exactly where to find the Big Five!",
    name: "Emma Watson",
    country: "USA",
    avatar: "https://randomuser.me/api/portraits/women/90.jpg"
  },
  {
    id: 6,
    stars: 5,
    text: "From the moment we landed, everything was taken care of. A truly premium experience.",
    name: "Liam Neeson",
    country: "Ireland",
    avatar: "https://randomuser.me/api/portraits/men/22.jpg"
  }
];

const GuestsSay = () => {
  const [startIndex, setStartIndex] = useState(0);
  const itemsToShow = 4;

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      document.querySelectorAll('.guest-review-card').forEach((card) => {
        card.classList.add('guest-visible');
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [startIndex]);

  const nextSlide = () => {
    if (startIndex + itemsToShow < reviews.length) {
      setStartIndex(startIndex + 1);
    }
  };

  const prevSlide = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - 1);
    }
  };

  const visibleReviews = reviews.slice(startIndex, startIndex + itemsToShow);

  return (
    <section style={{
      position: 'relative',
      width: '100%',
      backgroundColor: '#ffffff',
      padding: '80px 24px',
      fontFamily: '"Montserrat", sans-serif',
      overflow: 'hidden'
    }}>
      <style>{`
        .guest-review-card {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.7s ease, transform 0.7s cubic-bezier(0.22, 0.68, 0.22, 1);
        }
        .guest-review-card.guest-visible {
          opacity: 1;
          transform: translateY(0);
        }
        @media (prefers-reduced-motion: reduce) {
          .guest-review-card {
            opacity: 1 !important;
            transform: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <div style={{ maxWidth: '1440px', margin: '0 auto', position: 'relative', zIndex: 10 }}>

        {/* Kichwa cha Sehemu */}
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 20px',
            borderRadius: '999px',
            border: '1px solid rgba(27,77,62,0.2)',
            backgroundColor: 'rgba(27,77,62,0.05)',
            color: '#1B4D3E',
            fontWeight: '700',
            letterSpacing: '2px',
            fontSize: '12px',
            marginBottom: '20px',
            boxShadow: '0 4px 10px rgba(0,0,0,0.03)'
          }}>
            <MessageCircle size={16} color="#F59E0B" />
            REVIEWS
          </div>
          <h2 style={{
            fontFamily: '"Playfair Display", serif',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: '700',
            color: '#1B4D3E',
            marginBottom: '16px'
          }}>
            What Our Guests Say
          </h2>
          <p style={{ color: '#777', maxWidth: '600px', margin: '0 auto', fontSize: '16px', lineHeight: '1.7' }}>
            Real experiences from travelers who explored Zanzibar and Tanzania with us.
          </p>

          {/* Takwimu za Rating */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '40px',
            marginTop: '32px',
            flexWrap: 'wrap'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                fontSize: '32px',
                fontWeight: '800',
                color: '#1B4D3E'
              }}>
                <Star size={28} color="#F59E0B" fill="#F59E0B" />
                4.8
              </div>
              <p style={{ fontSize: '13px', color: '#888', marginTop: '4px' }}>Average Rating</p>
            </div>
            <div style={{ width: '1px', height: '48px', backgroundColor: '#e5e7eb' }}></div>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                fontSize: '32px',
                fontWeight: '800',
                color: '#1B4D3E'
              }}>
                <Star size={28} color="#F59E0B" fill="#F59E0B" />
                5.0
              </div>
              <p style={{ fontSize: '13px', color: '#888', marginTop: '4px' }}>From 1,000+ Reviews</p>
            </div>
          </div>
        </div>

        {/* Slider ya Kadi */}
        <div style={{ position: 'relative' }}>

          {/* Vishale vya Kushoto na Kulia */}
          <button
            onClick={prevSlide}
            disabled={startIndex === 0}
            aria-label="Previous reviews"
            style={{
              position: 'absolute',
              left: '-20px',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 20,
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              backgroundColor: startIndex === 0 ? '#e5e7eb' : '#1B4D3E',
              color: '#fff',
              border: 'none',
              cursor: startIndex === 0 ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 10px 25px rgba(27,77,62,0.2)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              if (startIndex !== 0) {
                e.currentTarget.style.backgroundColor = '#F59E0B';
                e.currentTarget.style.color = '#1B4D3E';
                e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
              }
            }}
            onMouseLeave={(e) => {
              if (startIndex !== 0) {
                e.currentTarget.style.backgroundColor = '#1B4D3E';
                e.currentTarget.style.color = '#fff';
                e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
              }
            }}
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={nextSlide}
            disabled={startIndex + itemsToShow >= reviews.length}
            aria-label="Next reviews"
            style={{
              position: 'absolute',
              right: '-20px',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 20,
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              backgroundColor: startIndex + itemsToShow >= reviews.length ? '#e5e7eb' : '#1B4D3E',
              color: '#fff',
              border: 'none',
              cursor: startIndex + itemsToShow >= reviews.length ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 10px 25px rgba(27,77,62,0.2)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              if (startIndex + itemsToShow < reviews.length) {
                e.currentTarget.style.backgroundColor = '#F59E0B';
                e.currentTarget.style.color = '#1B4D3E';
                e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
              }
            }}
            onMouseLeave={(e) => {
              if (startIndex + itemsToShow < reviews.length) {
                e.currentTarget.style.backgroundColor = '#1B4D3E';
                e.currentTarget.style.color = '#fff';
                e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
              }
            }}
          >
            <ChevronRight size={24} />
          </button>

          {/* Grid ya Maoni */}
          <div
            key={startIndex}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px'
            }}
          >
            {visibleReviews.map((review) => (
              <div
                key={review.id}
                className="guest-review-card"
                style={{
                  backgroundColor: '#fff',
                  borderRadius: '20px',
                  padding: '28px',
                  border: '1px solid #f0f0f0',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  transition: 'all 0.4s ease',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 20px 50px rgba(27,77,62,0.12)';
                  e.currentTarget.style.borderColor = 'rgba(245,158,11,0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
                  e.currentTarget.style.borderColor = '#f0f0f0';
                }}
              >
                {/* Mstari wa Juu wa Machungwa */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: 'linear-gradient(90deg, #1B4D3E, #F59E0B)'
                }} />

                {/* Alama ya Quote */}
                <Quote
                  size={40}
                  style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    color: 'rgba(27,77,62,0.06)',
                    zIndex: 0
                  }}
                />

                <div style={{ position: 'relative', zIndex: 1 }}>
                  {/* Stars */}
                  <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
                    {[...Array(review.stars)].map((_, i) => (
                      <Star key={i} size={16} color="#F59E0B" fill="#F59E0B" />
                    ))}
                  </div>

                  {/* Text */}
                  <p style={{
                    minHeight: '88px',
                    color: '#555',
                    fontSize: '14px',
                    fontStyle: 'italic',
                    marginBottom: '24px',
                    lineHeight: '1.7'
                  }}>
                    "{review.text}"
                  </p>
                </div>

                {/* Mtu (Avatar & Name) */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  position: 'relative',
                  zIndex: 1,
                  marginTop: 'auto',
                  paddingTop: '16px',
                  borderTop: '1px solid #f5f5f5'
                }}>
                  <img
                    src={review.avatar}
                    alt={review.name}
                    loading="lazy"
                    decoding="async"
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '2px solid #F59E0B',
                      boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
                    }}
                  />
                  <div>
                    <h4 style={{ fontSize: '15px', fontWeight: '700', color: '#1B4D3E', margin: 0 }}>
                      {review.name}
                    </h4>
                    <p style={{ fontSize: '12px', color: '#888', margin: '4px 0 0' }}>
                      {review.country}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default GuestsSay;