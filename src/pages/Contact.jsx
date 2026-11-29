// src/pages/ContactUs.jsx
import { useState, useEffect } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

const WHATSAPP_NUMBER = '255789922539';
const BUSINESS_EMAIL = 'info@suleshtours.co.tz';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `Hello Sulesh Tours & Safaris!\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FCFBF8', fontFamily: '"Montserrat", sans-serif' }}>
      <style>{`
        [data-reveal] { opacity: 0; transform: translateY(40px); transition: opacity 0.8s ease, transform 0.8s cubic-bezier(0.22, 0.68, 0.22, 1); }
        [data-reveal].reveal-visible { opacity: 1; transform: translateY(0); }
        @media (prefers-reduced-motion: reduce) {
          [data-reveal] { animation: none !important; transition: none !important; opacity: 1 !important; transform: none !important; }
        }
      `}</style>

      {/* ================= 1. SPLIT-SCREEN HERO (Tofauti na Nungwi) ================= */}
      <section style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
        minHeight: '85vh',
        backgroundColor: '#1B4D3E',
      }}>
        {/* Upande wa Kushoto: Maandishi (Kijani Cheusi) */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px 8vw',
          color: '#fff'
        }}>
          <span style={{
            color: '#F59E0B',
            fontSize: '12px',
            fontWeight: '700',
            letterSpacing: '4px',
            textTransform: 'uppercase',
            marginBottom: '24px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <span style={{ width: '40px', height: '2px', backgroundColor: '#F59E0B' }}></span>
            GET IN TOUCH
          </span>

          <h1 style={{
            fontFamily: '"Playfair Display", serif',
            fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
            fontWeight: '700',
            lineHeight: '1.1',
            marginBottom: '24px'
          }}>
            Let's Plan Your <br />
            <span style={{ color: '#F59E0B', fontStyle: 'italic' }}>Dream Escape</span>
          </h1>

          <p style={{
            fontSize: '17px',
            color: 'rgba(255,255,255,0.8)',
            lineHeight: '1.8',
            marginBottom: '40px',
            maxWidth: '500px'
          }}>
            Whether it's a safari on the mainland or a beach holiday in Zanzibar, our local experts are here to craft your perfect journey.
          </p>

          {/* Quick Contact Info - Mpangilio tofauti */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {[
              { icon: <Phone size={20} />, text: '+255 789 922 539', label: 'Call Us' },
              { icon: <Mail size={20} />, text: BUSINESS_EMAIL, label: 'Email Us' },
              { icon: <MapPin size={20} />, text: 'Nungwi Beach, Zanzibar', label: 'Visit Us' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <span style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  width: '48px', height: '48px', borderRadius: '12px',
                  backgroundColor: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B'
                }}>
                  {item.icon}
                </span>
                <div>
                  <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', margin: 0, textTransform: 'uppercase', letterSpacing: '1px' }}>{item.label}</p>
                  <p style={{ fontSize: '16px', fontWeight: '600', margin: 0 }}>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upande wa Kulia: Picha (Inagusa kingo) */}
        <div style={{ position: 'relative', minHeight: '400px' }}>
          <img
            src="https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=85&w=1200&auto=format&fit=crop"
            alt="Zanzibar Beach"
            style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }}
          />
          {/* Overlay ndogo kwa ajili ya kuunganisha rangi */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, #1B4D3E 0%, transparent 30%)' }} />
        </div>
      </section>

      {/* ================= 2. FOMU NA PICHA (Floating Card Design) ================= */}
      <section style={{ padding: '0 24px', marginTop: '-80px', position: 'relative', zIndex: 10, paddingBottom: '80px' }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          backgroundColor: '#fff',
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: '0 30px 80px rgba(0,0,0,0.1)'
        }}>
          {/* Picha ya Kushoto */}
          <div style={{ position: 'relative', minHeight: '500px' }}>
            <img
              src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=85&w=1000&auto=format&fit=crop"
              alt="Zanzibar Ocean"
              style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }}
            />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, rgba(27,77,62,0.95), rgba(27,77,62,0.3))',
              display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
              padding: '40px', color: '#fff'
            }}>
              <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '32px', marginBottom: '12px' }}>
                We're Here to Help
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '15px', lineHeight: '1.6' }}>
                Get in touch and let's create an itinerary that matches your dreams.
              </p>
            </div>
          </div>

          {/* Fomu ya Kulia */}
          <div style={{ padding: '48px 40px' }}>
            <h2 style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '32px',
              color: '#1B4D3E',
              marginBottom: '8px'
            }}>
              Send a Message
            </h2>
            <p style={{ color: '#888', fontSize: '14px', marginBottom: '32px' }}>
              Fill out the form below and we'll reply within 24 hours.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#1B4D3E', marginBottom: '8px' }}>Full Name *</label>
                <input required name="name" value={formData.name} onChange={handleChange} type="text" placeholder="John Doe"
                  style={{ width: '100%', padding: '14px 16px', borderRadius: '8px', border: '1px solid #e5e7eb', backgroundColor: '#F9FAFB', fontSize: '15px', outline: 'none', transition: 'border 0.3s' }}
                  onFocus={(e) => e.currentTarget.style.borderColor = '#1B4D3E'} onBlur={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#1B4D3E', marginBottom: '8px' }}>Email *</label>
                  <input required name="email" value={formData.email} onChange={handleChange} type="email" placeholder="john@email.com"
                    style={{ width: '100%', padding: '14px 16px', borderRadius: '8px', border: '1px solid #e5e7eb', backgroundColor: '#F9FAFB', fontSize: '15px', outline: 'none', transition: 'border 0.3s' }}
                    onFocus={(e) => e.currentTarget.style.borderColor = '#1B4D3E'} onBlur={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#1B4D3E', marginBottom: '8px' }}>Phone</label>
                  <input name="phone" value={formData.phone} onChange={handleChange} type="tel" placeholder="+255..."
                    style={{ width: '100%', padding: '14px 16px', borderRadius: '8px', border: '1px solid #e5e7eb', backgroundColor: '#F9FAFB', fontSize: '15px', outline: 'none', transition: 'border 0.3s' }}
                    onFocus={(e) => e.currentTarget.style.borderColor = '#1B4D3E'} onBlur={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#1B4D3E', marginBottom: '8px' }}>Subject</label>
                <select name="subject" value={formData.subject} onChange={handleChange}
                  style={{ width: '100%', padding: '14px 16px', borderRadius: '8px', border: '1px solid #e5e7eb', backgroundColor: '#F9FAFB', fontSize: '15px', outline: 'none' }}>
                  <option>General Inquiry</option>
                  <option>Zanzibar Tours</option>
                  <option>Tanzania Safari</option>
                  <option>Custom Package</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#1B4D3E', marginBottom: '8px' }}>Message *</label>
                <textarea required name="message" value={formData.message} onChange={handleChange} rows="4" placeholder="Tell us about your dream trip..."
                  style={{ width: '100%', padding: '14px 16px', borderRadius: '8px', border: '1px solid #e5e7eb', backgroundColor: '#F9FAFB', fontSize: '15px', outline: 'none', resize: 'vertical', transition: 'border 0.3s' }}
                  onFocus={(e) => e.currentTarget.style.borderColor = '#1B4D3E'} onBlur={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
                />
              </div>

              <button type="submit"
                style={{
                  width: '100%', padding: '16px', borderRadius: '8px', backgroundColor: '#F59E0B', color: '#1B4D3E',
                  fontWeight: '700', fontSize: '16px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                  transition: 'all 0.3s ease', boxShadow: '0 10px 20px rgba(245,158,11,0.3)'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#D97706'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#F59E0B'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                Send via WhatsApp <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ================= 3. WHY CONTACT US (Mpangilio tofauti) ================= */}
      <section style={{ padding: '0 24px 80px', backgroundColor: '#FCFBF8' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {[
              { icon: <Clock size={24} />, title: 'Fast Response', text: 'We reply to all inquiries within 24 hours.' },
              { icon: <CheckCircle2 size={24} />, title: 'Expert Advice', text: 'Get personalized recommendations from local experts.' },
              { icon: <MessageCircle size={24} />, title: '24/7 Support', text: 'Our team is available to assist you anytime.' }
            ].map((item, i) => (
              <div key={i} style={{
                display: 'flex', gap: '16px', padding: '24px', borderRadius: '16px',
                borderLeft: '4px solid #F59E0B', backgroundColor: '#fff', boxShadow: '0 5px 20px rgba(0,0,0,0.03)'
              }}>
                <span style={{ color: '#1B4D3E', flexShrink: 0 }}>{item.icon}</span>
                <div>
                  <h4 style={{ margin: '0 0 8px', color: '#1B4D3E', fontSize: '18px', fontWeight: '700' }}>{item.title}</h4>
                  <p style={{ margin: 0, color: '#777', fontSize: '14px', lineHeight: '1.6' }}>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 4. FULL-WIDTH MAP (Inagusa kingo zote) ================= */}
      <section style={{ width: '100%', height: '450px', position: 'relative' }}>
        <iframe
          title="Sulesh Tours Location"
          src="https://www.google.com/maps?q=Nungwi,Beach,Zanzibar&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
        />
        {/* Kadi ndogo inayoelea juu ya ramani */}
        <div style={{
          position: 'absolute', top: '50%', left: '10%', transform: 'translateY(-50%)',
          backgroundColor: '#1B4D3E', color: '#fff', padding: '32px', borderRadius: '16px',
          maxWidth: '320px', boxShadow: '0 20px 50px rgba(0,0,0,0.2)'
        }}>
          <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '24px', margin: '0 0 12px' }}>Visit Our Office</h3>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', margin: '0 0 20px', lineHeight: '1.6' }}>
            Nungwi Beach, Zanzibar<br />Tanzania
          </p>
          <a href="https://wa.me/255789922539" target="_blank" rel="noreferrer" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#F59E0B',
            fontSize: '14px', fontWeight: '700', textDecoration: 'none'
          }}>
            Get Directions <ArrowRight size={16} />
          </a>
        </div>
      </section>


    </div>
  );
};

export default ContactUs;