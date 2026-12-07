import { useEffect } from 'react';
import { ArrowLeft, CalendarDays, CheckCircle2, Clock3, Mail, MapPin, MessageCircle, ShieldCheck, UserRound, Users } from 'lucide-react';
import { formatBookingCurrency } from './bookingReceiptUtils';
import { useLanguage } from '../i18n/useLanguage.js';

const ReceiptRow = ({ icon: Icon, label, value }) => (
  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', borderBottom: '1px solid #f0f0f0', padding: '12px 0' }}>
    <Icon size={17} color="#1B4D3E" style={{ marginTop: '2px', flexShrink: 0 }} />
    <div style={{ minWidth: 0, flex: 1 }}>
      <p style={{ fontSize: '10px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px', color: '#999', margin: 0 }}>{label}</p>
      <p style={{ marginTop: '2px', wordBreak: 'break-word', fontSize: '14px', fontWeight: '600', color: '#10243A', margin: 0 }}>{value || '—'}</p>
    </div>
  </div>
);

const BookingReceipt = ({ open, receipt, onClose, onWhatsApp, onEmail }) => {
  const { language } = useLanguage();
  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open || !receipt) return null;

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 100, display: 'flex',
        alignItems: 'flex-end', justifyContent: 'center',
        backgroundColor: 'rgba(7,21,34,0.7)', padding: 0,
        backdropFilter: 'blur(4px)'
      }}
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-receipt-title"
        style={{
          display: 'flex', maxHeight: '96vh', width: '100%', maxWidth: '640px',
          flexDirection: 'column', overflow: 'hidden',
          borderRadius: '24px 24px 0 0', backgroundColor: '#f7f9f7',
          boxShadow: '0 25px 60px rgba(0,0,0,0.3)'
        }}
      >
        {/* Header */}
        <header style={{
          position: 'relative', overflow: 'hidden',
          backgroundColor: '#1B4D3E', padding: '20px 24px', color: '#fff',
          borderTop: '4px solid #F59E0B'
        }}>
          <div style={{ position: 'absolute', right: '-32px', top: '-64px', width: '160px', height: '160px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.1)' }} />
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img src="/logo.jpeg" alt="Sulesh Tours & Safaris logo" style={{ width: '48px', height: '48px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.7)', backgroundColor: '#fff', objectFit: 'cover' }} />
            <div style={{ minWidth: 0, flex: 1 }}>
              <p style={{ fontSize: '10px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '2px', color: '#F59E0B', margin: 0 }}>Sulesh Tours</p>
              <h2 id="booking-receipt-title" style={{ fontFamily: '"Playfair Display", serif', fontSize: '18px', fontWeight: '700', lineHeight: '1.2', margin: '2px 0 0 0' }}>Review your booking</h2>
              <p style={{ marginTop: '2px', fontSize: '12px', color: 'rgba(255,255,255,0.7)', margin: 0 }}>Tours &amp; Safaris · Zanzibar, Tanzania</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', borderRadius: '999px', border: '1px solid rgba(245,158,11,0.3)', backgroundColor: 'rgba(245,158,11,0.1)', padding: '8px 12px', fontSize: '10px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px', color: '#F59E0B' }}>
              <Clock3 size={13} /> Pending
            </div>
          </div>
          <div style={{ position: 'relative', marginTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', backgroundColor: 'rgba(255,255,255,0.05)', padding: '12px 16px' }}>
            <div>
              <p style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'rgba(255,255,255,0.55)', margin: 0 }}>Booking reference</p>
              <p style={{ marginTop: '2px', fontFamily: 'monospace', fontSize: '18px', fontWeight: '700', letterSpacing: '1px', color: '#fff', margin: 0 }}>{receipt.reference}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'rgba(255,255,255,0.55)', margin: 0 }}>Requested on</p>
              <p style={{ marginTop: '4px', fontSize: '12px', fontWeight: '600', color: '#fff', margin: 0 }}>{receipt.bookingDate}</p>
            </div>
          </div>
        </header>

        {/* Body */}
        <div style={{ overflowY: 'auto', padding: '16px 24px' }}>
          <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', borderRadius: '12px', border: '1px solid rgba(245,158,11,0.3)', backgroundColor: 'rgba(245,158,11,0.08)', padding: '12px 16px', fontSize: '12px', lineHeight: '1.5', color: '#92400E' }}>
            <ShieldCheck size={18} color="#D97706" style={{ flexShrink: 0 }} />
            <span><strong>Pending confirmation.</strong> This is a booking request, not a confirmed or paid reservation. The team will confirm availability and final pricing.</span>
          </div>

          <div style={{ display: 'grid', gap: '16px' }}>
            {/* Trip Details */}
            <section style={{ borderRadius: '16px', border: '1px solid #f0f0f0', backgroundColor: '#fff', padding: '0 16px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #f0f0f0', padding: '12px 0', fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.5px', color: '#1B4D3E', margin: 0 }}>
                <MapPin size={15} /> Trip details
              </h3>
              <ReceiptRow icon={MapPin} label={`${receipt.category} package`} value={receipt.productName} />
              <ReceiptRow icon={Clock3} label="Duration" value={receipt.duration} />
              <ReceiptRow icon={MapPin} label="Destination" value={receipt.destination} />
              <ReceiptRow icon={CalendarDays} label="Travel date" value={receipt.travelDate || 'Flexible / To be confirmed'} />
              {receipt.adults !== undefined ? (
                <>
                  <ReceiptRow icon={Users} label="Adults" value={receipt.adults} />
                  <ReceiptRow icon={Users} label="Children" value={receipt.children} />
                </>
              ) : <ReceiptRow icon={Users} label="Travelers" value={receipt.travelers} />}
            </section>

            {/* Customer Details */}
            <section style={{ borderRadius: '16px', border: '1px solid #f0f0f0', backgroundColor: '#fff', padding: '0 16px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #f0f0f0', padding: '12px 0', fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.5px', color: '#1B4D3E', margin: 0 }}>
                <UserRound size={15} /> Customer details
              </h3>
              <ReceiptRow icon={UserRound} label="Full name" value={receipt.customer.fullName} />
              <ReceiptRow icon={Mail} label="Email address" value={receipt.customer.email} />
              <ReceiptRow icon={MessageCircle} label="WhatsApp / phone" value={receipt.customer.phone} />
              <ReceiptRow icon={MapPin} label="Hotel / pickup" value={receipt.customer.pickup || 'Not provided'} />
              <ReceiptRow icon={CheckCircle2} label="Special requests" value={receipt.customer.requests || 'None'} />
            </section>
          </div>

          {/* Price Summary */}
          <section style={{ marginTop: '16px', borderRadius: '16px', border: '1px solid rgba(27,77,62,0.15)', backgroundColor: 'rgba(27,77,62,0.04)', padding: '16px' }}>
            <h3 style={{ fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.5px', color: '#1B4D3E', margin: 0 }}>Price summary</h3>
            <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', fontSize: '14px', color: '#555' }}>
              <span>{receipt.pricePerPersonLabel || 'Price per person'}</span>
              <span style={{ fontWeight: '600', color: '#10243A' }}>{formatBookingCurrency(receipt.pricePerPerson, language)}</span>
            </div>
            <div style={{ marginTop: '8px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '16px', borderTop: '1px solid rgba(27,77,62,0.15)', paddingTop: '12px' }}>
              <div>
                <p style={{ fontSize: '14px', fontWeight: '700', color: '#10243A', margin: 0 }}>{receipt.totalLabel || 'Estimated total'}</p>
                <p style={{ marginTop: '4px', fontSize: '10px', lineHeight: '1.5', color: '#888', margin: 0 }}>Final price and availability are confirmed by our team.</p>
              </div>
              <p style={{ fontSize: '24px', fontWeight: '800', color: '#1B4D3E', margin: 0 }}>{formatBookingCurrency(receipt.totalEstimated, language)}</p>
            </div>
          </section>

          <p style={{ marginTop: '16px', textAlign: 'center', fontSize: '11px', lineHeight: '1.6', color: '#888' }}>
            Thank you for choosing Sulesh Tours &amp; Safaris. We will contact you shortly to confirm your request.<br />
            <a style={{ fontWeight: '600', color: '#1B4D3E' }} href="mailto:info@suleshtours.com">info@suleshtours.com</a> · 0655125014
          </p>
          <p style={{ margin: '10px 0 0', textAlign: 'center', fontSize: '10px', lineHeight: '1.5', color: '#888' }}>
            On supported phones, choose WhatsApp or email from the share menu to send the receipt image. Otherwise, the image downloads and the formatted message opens for you to attach it.
          </p>
        </div>

        {/* Footer */}
        <footer style={{ borderTop: '1px solid #e5e7eb', backgroundColor: '#fff', padding: '16px 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '8px' }}>
            <button type="button" onClick={onClose} style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              borderRadius: '12px', border: '1px solid #e5e7eb', padding: '12px 16px',
              fontSize: '13px', fontWeight: '700', color: '#555', backgroundColor: '#fff',
              cursor: 'pointer', transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f9fafb'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#fff'; }}
            >
              <ArrowLeft size={16} /> Edit details
            </button>
            <button type="button" onClick={onWhatsApp} style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              borderRadius: '12px', backgroundColor: '#25D366', padding: '12px 16px',
              fontSize: '13px', fontWeight: '700', color: '#fff', border: 'none',
              cursor: 'pointer', transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#1eb954'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#25D366'; }}
            >
              <MessageCircle size={17} /> WhatsApp Receipt
            </button>
            <button type="button" onClick={onEmail} style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              borderRadius: '12px', backgroundColor: '#1B4D3E', padding: '12px 16px',
              fontSize: '13px', fontWeight: '700', color: '#fff', border: 'none',
              cursor: 'pointer', transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#F59E0B'; e.currentTarget.style.color = '#1B4D3E'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#1B4D3E'; e.currentTarget.style.color = '#fff'; }}
            >
              <Mail size={17} /> Email Receipt
            </button>
          </div>
        </footer>
      </section>
    </div>
  );
};

export default BookingReceipt;
