
const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/255655125014" // Badilisha na namba yako ya WhatsApp
      target="_blank"
      rel="noopener noreferrer"
      style={{
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        backgroundColor: '#25D366', // Rangi ya WhatsApp
        color: '#fff',
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '30px',
        boxShadow: '0 4px 15px rgba(37, 211, 102, 0.4)',
        zIndex: 1000,
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        textDecoration: 'none'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.1)';
        e.currentTarget.style.boxShadow = '0 6px 20px rgba(37, 211, 102, 0.6)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = '0 4px 15px rgba(37, 211, 102, 0.4)';
      }}
    >
      {/* Unaweza kubadilisha hii na SVG ya WhatsApp kama unayo */}
      💬
    </a>
  );
};

export default WhatsAppButton;