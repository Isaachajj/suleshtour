// src/pages/RequestQuote.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Send, MessageCircle, Mail, CheckCircle2, ShieldCheck,
  Clock, Star, ArrowRight, Compass
} from 'lucide-react';

const WHATSAPP_NUMBER = '255655125014';
const BUSINESS_EMAIL = 'info@suleshtours.com';

const RequestQuote = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    tripType: 'Zanzibar Tour',
    startDate: '',
    endDate: '',
    adults: '2',
    children: '0',
    budget: '',
    preferences: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((current) => ({
      ...current,
      [name]: value,
      ...(name === 'startDate' && current.endDate && current.endDate < value ? { endDate: '' } : {})
    }));
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    const elements = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('reveal-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;
    const details = [
      'I would like to request a custom quote:',
      '',
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Phone / WhatsApp: ${formData.phone}`,
      '',
      `Trip type: ${formData.tripType}`,
      `Travel dates: ${formData.startDate || 'Flexible'} to ${formData.endDate || 'Flexible'}`,
      `Travelers: ${formData.adults} adults, ${formData.children} children`,
      `Budget range: ${formData.budget || 'Not specified'}`,
      `Accommodation preference: ${formData.preferences || 'Not specified'}`,
      '',
      `Special requests: ${formData.message || 'None'}`
    ].join('\n');
    const channel = e.nativeEvent.submitter?.value;
    if (channel === 'email') {
      const subject = `Custom Quote Request - ${formData.tripType}`;
      window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(details)}`;
      return;
    }
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hello Sulesh Tours & Safaris!\n\n${details}`)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FCFBF8', fontFamily: '"Montserrat", sans-serif' }}>
      <style>{`
        [data-reveal] { opacity: 0; transform: translateY(40px); transition: opacity 0.8s ease, transform 0.8s cubic-bezier(0.22, 0.68, 0.22, 1); }
        [data-reveal].reveal-visible { opacity: 1; transform: none; }
        [data-reveal='left'] { transform: translateX(-40px); }
        [data-reveal='left'].reveal-visible { transform: translateX(0); }
        [data-reveal='right'] { transform: translateX(40px); }
        [data-reveal='right'].reveal-visible { transform: translateX(0); }
        [data-delay='1'] { transition-delay: 0.1s; }
        [data-delay='2'] { transition-delay: 0.2s; }
        [data-delay='3'] { transition-delay: 0.3s; }
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-15px); } }
        .float-anim { animation: float 4s ease-in-out infinite; }
        @keyframes pulse-ring { 0% { transform: scale(0.9); opacity: 1; } 100% { transform: scale(1.4); opacity: 0; } }
        .pulse-ring::before { content: ''; position: absolute; inset: -8px; border-radius: 50%; border: 2px solid #F59E0B; animation: pulse-ring 2s ease-out infinite; }
      `}</style>

      {/* ================= HERO ================= */}
      <section style={{
        position: 'relative', padding: '120px 24px 80px',
        background: 'linear-gradient(135deg, #1B4D3E 0%, #0F2E25 100%)',
        overflow: 'hidden', textAlign: 'center', color: '#fff'
      }}>
        <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,158,11,0.15), transparent 70%)', animation: 'float 6s ease-in-out infinite' }} />
        
        <div style={{ position: 'relative', zIndex: 2, maxWidth: '800px', margin: '0 auto' }}>
          <div className="float-anim" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 20px', borderRadius: '999px', border: '1px solid rgba(245,158,11,0.5)', backgroundColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', color: '#F59E0B', fontSize: '12px', fontWeight: '700', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '24px' }}>
            <Compass size={16} /> Request a Custom Quote
          </div>
          <h1 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: '700', lineHeight: '1.2', marginBottom: '20px' }}>
            Let's Plan Your <br />
            <span style={{ color: '#F59E0B', fontStyle: 'italic' }}>Dream Adventure</span>
          </h1>
          <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.8)', lineHeight: '1.7', maxWidth: '600px', margin: '0 auto' }}>
            Tell us your travel plans and we'll craft a personalized itinerary and quote just for you.
          </p>
        </div>
      </section>

      {/* ================= FORM SECTION ================= */}
      <section style={{ padding: '80px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '48px', alignItems: 'start' }}>

          {/* Left: Why Request a Quote */}
          <div data-reveal="left">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '999px', backgroundColor: 'rgba(27,77,62,0.08)', color: '#1B4D3E', fontWeight: '700', letterSpacing: '2px', fontSize: '12px', marginBottom: '20px' }}>
              <Star size={15} /> WHY REQUEST A QUOTE?
            </div>
            <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', fontWeight: '700', color: '#1B4D3E', marginBottom: '24px', lineHeight: '1.2' }}>
              A Tailor-Made Experience <br />
              <span style={{ color: '#F59E0B' }}>Just for You</span>
            </h2>
            <p style={{ color: '#555', fontSize: '16px', lineHeight: '1.9', marginBottom: '32px' }}>
              Every traveler is unique. By sharing your preferences, you'll receive a custom itinerary and a personalized quote that matches your budget and travel style.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '40px' }}>
              {[
                { icon: <CheckCircle2 size={22} />, title: 'Personalized Itinerary', desc: 'Built around your interests and schedule.' },
                { icon: <CheckCircle2 size={22} />, title: 'Best Price Guarantee', desc: 'Direct local rates with no hidden fees.' },
                { icon: <CheckCircle2 size={22} />, title: 'Local Expert Advice', desc: 'From guides who know Zanzibar & Tanzania.' },
                { icon: <CheckCircle2 size={22} />, title: 'Flexible & Fast', desc: 'Receive your quote within 24 hours.' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{ flexShrink: 0, width: '44px', height: '44px', borderRadius: '12px', backgroundColor: 'rgba(27,77,62,0.08)', color: '#1B4D3E', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {item.icon}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#1B4D3E', margin: 0 }}>{item.title}</h3>
                    <p style={{ fontSize: '14px', color: '#777', margin: '4px 0 0', lineHeight: '1.6' }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Trust Card */}
            <div className="pulse-ring" style={{ position: 'relative', padding: '24px', borderRadius: '20px', backgroundColor: '#fff', border: '1px solid rgba(27,77,62,0.08)', boxShadow: '0 15px 40px rgba(27,77,62,0.08)', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', backgroundColor: '#1B4D3E', color: '#F59E0B', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <ShieldCheck size={26} />
              </div>
              <div>
                <p style={{ fontSize: '14px', fontWeight: '700', color: '#1B4D3E', margin: 0 }}>100% Secure & Reliable</p>
                <p style={{ fontSize: '13px', color: '#777', margin: '4px 0 0' }}>Licensed operator · 24/7 support</p>
              </div>
            </div>
          </div>

          {/* Right: Quote Form */}
          <div data-reveal="right" style={{ backgroundColor: '#fff', borderRadius: '24px', padding: '40px', boxShadow: '0 25px 60px rgba(27,77,62,0.12)', border: '1px solid rgba(27,77,62,0.08)' }}>
            <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: '28px', fontWeight: '700', color: '#1B4D3E', marginBottom: '8px' }}>
              Tell Us About Your Trip
            </h2>
            <p style={{ fontSize: '14px', color: '#888', marginBottom: '28px' }}>
              Fill in the details below and we'll send you a personalized quote within 24 hours.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Name & Email */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#1B4D3E', marginBottom: '8px' }}>Full Name *</label>
                  <input name="name" value={formData.name} onChange={handleChange} required type="text" placeholder="John Doe" style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid #e5e7eb', backgroundColor: '#F9FAFB', fontSize: '14px', outline: 'none', transition: 'all 0.3s ease' }}
                  onFocus={(e) => { e.target.style.borderColor = '#1B4D3E'; e.target.style.boxShadow = '0 0 0 4px rgba(27,77,62,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#1B4D3E', marginBottom: '8px' }}>Email *</label>
                  <input name="email" value={formData.email} onChange={handleChange} required type="email" placeholder="john@email.com" style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid #e5e7eb', backgroundColor: '#F9FAFB', fontSize: '14px', outline: 'none', transition: 'all 0.3s ease' }}
                  onFocus={(e) => { e.target.style.borderColor = '#1B4D3E'; e.target.style.boxShadow = '0 0 0 4px rgba(27,77,62,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }} />
                </div>
              </div>

              {/* Phone & Trip Type */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#1B4D3E', marginBottom: '8px' }}>Phone / WhatsApp *</label>
                  <input name="phone" value={formData.phone} onChange={handleChange} required type="tel" placeholder="+255..." style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid #e5e7eb', backgroundColor: '#F9FAFB', fontSize: '14px', outline: 'none', transition: 'all 0.3s ease' }}
                  onFocus={(e) => { e.target.style.borderColor = '#1B4D3E'; e.target.style.boxShadow = '0 0 0 4px rgba(27,77,62,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#1B4D3E', marginBottom: '8px' }}>Trip Type *</label>
                  <select name="tripType" value={formData.tripType} onChange={handleChange} style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid #e5e7eb', backgroundColor: '#F9FAFB', fontSize: '14px', outline: 'none' }}>
                    <option>Zanzibar Tour</option>
                    <option>Tanzania Safari</option>
                    <option>Custom Package</option>
                  </select>
                </div>
              </div>

              {/* Travel dates */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                <div>
                  <label htmlFor="quote-start-date" style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#1B4D3E', marginBottom: '8px' }}>Start Date</label>
                  <input id="quote-start-date" name="startDate" value={formData.startDate} onChange={handleChange} type="date" min={new Date().toISOString().slice(0, 10)} style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid #e5e7eb', backgroundColor: '#F9FAFB', fontSize: '14px', outline: 'none' }} />
                </div>
                <div>
                  <label htmlFor="quote-end-date" style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#1B4D3E', marginBottom: '8px' }}>End Date</label>
                  <input id="quote-end-date" name="endDate" value={formData.endDate} onChange={handleChange} type="date" min={formData.startDate || new Date().toISOString().slice(0, 10)} style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid #e5e7eb', backgroundColor: '#F9FAFB', fontSize: '14px', outline: 'none' }} />
                </div>
              </div>

              {/* Travelers */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#1B4D3E', marginBottom: '8px' }}>Adults</label>
                  <input name="adults" value={formData.adults} onChange={handleChange} type="number" min="1" style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid #e5e7eb', backgroundColor: '#F9FAFB', fontSize: '14px', outline: 'none' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#1B4D3E', marginBottom: '8px' }}>Children</label>
                  <input name="children" value={formData.children} onChange={handleChange} type="number" min="0" style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid #e5e7eb', backgroundColor: '#F9FAFB', fontSize: '14px', outline: 'none' }} />
                </div>
              </div>

              {/* Budget */}
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#1B4D3E', marginBottom: '8px' }}>Budget Range</label>
                <select name="budget" value={formData.budget} onChange={handleChange} style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid #e5e7eb', backgroundColor: '#F9FAFB', fontSize: '14px', outline: 'none' }}>
                  <option value="">Select budget</option>
                  <option>Under $500</option>
                  <option>$500 - $1,500</option>
                  <option>$1,500 - $3,000</option>
                  <option>$3,000 - $5,000</option>
                  <option>$5,000+</option>
                </select>
              </div>

              {/* Accommodation preferences */}
              <div>
                <label htmlFor="quote-preferences" style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#1B4D3E', marginBottom: '8px' }}>Accommodation Preference</label>
                <select id="quote-preferences" name="preferences" value={formData.preferences} onChange={handleChange} style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid #e5e7eb', backgroundColor: '#F9FAFB', fontSize: '14px', outline: 'none' }}>
                  <option value="">Select a preference</option>
                  <option>Luxury</option>
                  <option>Mid-range</option>
                  <option>Budget-friendly</option>
                  <option>Camping</option>
                  <option>No preference</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#1B4D3E', marginBottom: '8px' }}>Your Message</label>
                <textarea name="message" value={formData.message} onChange={handleChange} rows="4" placeholder="Tell us more about your dream trip..." style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid #e5e7eb', backgroundColor: '#F9FAFB', fontSize: '14px', outline: 'none', resize: 'vertical' }} />
              </div>

              {/* Buttons */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                <button type="submit" name="channel" value="whatsapp" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', backgroundColor: '#25D366', color: '#fff', padding: '16px', borderRadius: '12px', fontWeight: '700', fontSize: '14px', border: 'none', cursor: 'pointer', transition: 'all 0.3s ease' }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#1eb954'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#25D366'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  <MessageCircle size={18} /> Send via WhatsApp
                </button>
                <button type="submit" name="channel" value="email" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', backgroundColor: '#F59E0B', color: '#1B4D3E', padding: '16px', borderRadius: '12px', fontWeight: '700', fontSize: '14px', border: 'none', cursor: 'pointer', transition: 'all 0.3s ease' }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#D97706'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#F59E0B'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  <Mail size={18} /> Send via Email
                </button>
              </div>

              <p style={{ fontSize: '12px', textAlign: 'center', color: '#999', margin: 0 }}>
                We typically respond within 24 hours. Your information is safe with us.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section style={{ padding: '80px 24px', backgroundColor: '#1B4D3E', textAlign: 'center', color: '#fff' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }} data-reveal="up">
          <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: '700', marginBottom: '16px' }}>
            Prefer to Talk Directly?
          </h2>
          <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.8)', marginBottom: '32px' }}>
            Our team is available 24/7 to answer your questions and help you plan.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: '#25D366', color: '#fff', padding: '14px 28px', borderRadius: '999px', fontWeight: '700', textDecoration: 'none', transition: 'all 0.3s ease' }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 10px 25px rgba(37,211,102,0.4)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <MessageCircle size={18} /> WhatsApp Us
            </a>
            <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', border: '2px solid #F59E0B', color: '#F59E0B', padding: '14px 28px', borderRadius: '999px', fontWeight: '700', textDecoration: 'none', transition: 'all 0.3s ease' }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#F59E0B'; e.currentTarget.style.color = '#1B4D3E'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#F59E0B'; }}
            >
              Contact Page <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RequestQuote;
