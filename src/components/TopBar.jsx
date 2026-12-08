
const TopBar = () => {
  return (
    <div
      style={{
        backgroundColor: '#1B4D3E', // Kijani cheusi kutoka kwenye logo yako
        color: '#ffffff',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '10px 40px',
        fontSize: '13px',
        fontFamily: '"Montserrat", sans-serif',
        letterSpacing: '0.5px',
        width: '100%',
        boxSizing: 'border-box',
        zIndex: 1001, // Ili iwe juu ya Navbar
      }}
    >
      {/* SEHEMU YA KUSHOTO: Mawasiliano */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        {/* Simu */}
        <a
          href="tel:+255655125014"
          style={{
            color: '#ffffff',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'color 0.3s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#F59E0B')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#ffffff')}
        >
          <span style={{ fontSize: '14px' }}>📞</span>
          <span>0655125014</span>
        </a>

        {/* Barua Pepe */}
        <a
          href="mailto:info@suleshtours.com"
          style={{
            color: '#ffffff',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'color 0.3s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#F59E0B')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#ffffff')}
        >
          <span style={{ fontSize: '14px' }}>✉️</span>
          <span>info@suleshtours.com</span>
        </a>
      </div>

      {/* SEHEMU YA KATI: Location */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontWeight: '500',
        }}
      >
        <span style={{ fontSize: '14px' }}>📍</span>
        <span>Amani, Zanzibar, Tanzania</span>
      </div>

      {/* SEHEMU YA KULIA: Social Media & Support */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        {/* Social Media Icons (Tumia FontAwesome au SVG kama unayo) */}
        <div style={{ display: 'flex', gap: '12px' }}>
          {[
            { platform: 'Facebook', href: null },
            { platform: 'Instagram', href: 'https://www.instagram.com/suleshtours96?cnvx=MXhydW1za2JoemRvNw' },
            { platform: 'YouTube', href: null },
            { platform: 'TikTok', href: 'https://www.tiktok.com/@suleshtours457' }
          ].map(({ platform, href }) => (
            href ? <a
              key={platform}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={platform}
              style={{
                color: '#ffffff',
                textDecoration: 'none',
                fontSize: '12px',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#F59E0B')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#ffffff')}
            >
              {/* Badilisha hizi na icons halisi za SVG baadaye */}
              {platform === 'Instagram' && 'IG'}
              {platform === 'TikTok' && 'TK'}
            </a> : <span
              key={platform}
              aria-label={`${platform} (not available)`}
              title={`${platform} is not available yet`}
              style={{ color: '#ffffff80', fontSize: '12px', cursor: 'not-allowed' }}
            >
              {platform === 'Facebook' && 'F'}
              {platform === 'YouTube' && 'YT'}
            </span>
          ))}
        </div>

        {/* Mstari wa Kutenganisha */}
        <div
          style={{
            width: '1px',
            height: '15px',
            backgroundColor: 'rgba(255, 255, 255, 0.3)',
          }}
        ></div>

        {/* Support */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontSize: '12px' }}>🕒</span>
          <span>24/7 Support</span>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
