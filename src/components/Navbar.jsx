const Navbar = () => {
  return (
    <nav
      style={{
   // Uweke hivi:
position: 'sticky',
top: 0,
        left: 0,
        width: '100%',
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '15px 40px',
        transition: 'all 0.4s ease-in-out',
        // Inakuwa nyeupe na yenye kivuli inaposcroll, au inakuwa transparent ikiwa juu kabisa
        backgroundColor: 'rgba(255, 255, 255, 0.98)',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
        borderBottom: '1px solid rgba(0,0,0,0.05)',
      }}
    >
      {/* SEHEMU YA LOGO */}
      <a href="/" aria-label="Sulesh Tours home" style={{ color: '#1B4D3E', textDecoration: 'none', fontFamily: '"Playfair Display", serif', fontSize: '24px', fontWeight: 700 }}>
        Sulesh Tours
      </a>

      {/* SEHEMU YA VIUNGO (LINKS) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '30px',
        }}
      >
        {/* Orodha ya viungo */}
        {[['Home', '/'], ['Safaris', '/safaris'], ['Zanzibar Tours', '/zanzibar-tours'], ['Destinations', '/destinations'], ['About Us', '/about']].map(([item, path]) => (
          <a
            key={item}
            href={path}
            style={{
              textDecoration: 'none',
              // Rangi inategemea kama tuko juu au tumescroll
              color: '#1B4D3E', 
              fontWeight: '600',
              fontSize: '15px',
              fontFamily: '"Montserrat", sans-serif',
              position: 'relative',
              transition: 'color 0.3s ease',
              letterSpacing: '0.5px',
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#F59E0B'} // Rangi ya Machungwa inapoguswa
            onMouseLeave={(e) => e.currentTarget.style.color = '#1B4D3E'}
          >
            {item}
          </a>
        ))}

        {/* KITUFE CHA BOOK NOW (Machungwa - Accent Color) */}
        <a
          href="/contact"
          style={{
            textDecoration: 'none',
            backgroundColor: '#F59E0B', // Rangi ya Machungwa kutoka logo yako
            color: '#ffffff',
            padding: '12px 24px',
            borderRadius: '30px', // Pembe zilizozungushwa (Modern look)
            fontWeight: 'bold',
            fontSize: '14px',
            fontFamily: '"Montserrat", sans-serif',
            letterSpacing: '0.5px',
            boxShadow: '0 4px 15px rgba(245, 158, 11, 0.3)',
            transition: 'all 0.3s ease',
            marginLeft: '10px',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#D97706'; // Machungwa cheusi kidogo
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(245, 158, 11, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#F59E0B';
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(245, 158, 11, 0.3)';
          }}
        >
          Book Now
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
