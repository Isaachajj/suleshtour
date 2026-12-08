import { Link } from 'react-router-dom';
import {
  Phone, Mail, MapPin, Clock,
  MessageCircle, Send, ArrowRight,
  CheckCircle2, Award, TreePalm, Handshake, ShieldCheck
} from 'lucide-react';

const socialLinks = [
  { label: 'Facebook', shortLabel: 'f', href: null },
  { label: 'Instagram', shortLabel: 'ig', href: 'https://www.instagram.com/suleshtours96?cnvx=MXhydW1za2JoemRvNw' },
  { label: 'YouTube', shortLabel: '▶', href: null },
  { label: 'TikTok', shortLabel: '♪', href: 'https://www.tiktok.com/@suleshtours457' }
];

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Zanzibar Tours', to: '/zanzibar-tours' },
  { label: 'Tanzania Safaris', to: '/safaris' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Request a Quote', to: '/request-quote' },
  { label: 'Contact', to: '/contact' }
];

const tourLinks = [
  { label: 'Stone Town Tour', to: '/tour/2' },
  { label: 'Dolphin Snorkeling', to: '/tour/1' },
  { label: 'Spice Farm Tour', to: '/tour/8' },
  { label: 'Safari Blue', to: '/tour/3' },
  { label: 'Sunset Dhow Cruise', to: '/tour/5' },
  { label: 'Prison Island', to: '/tour/7' }
];

const Footer = () => {
  return (
    <footer className="w-full font-sans overflow-hidden">

      {/* ================= 1. CTA SECTION ================= */}

      <div className="footer-cta relative w-full bg-[#1B4D3E] py-16 overflow-hidden">
        {/* Badilisha picha hapa kama unayo yako */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1519046904884-53103b34b206?q=85&w=2000&auto=format&fit=crop')"
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#1B4D3E]/95 via-[#1B4D3E]/85 to-[#1B4D3E]/65" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 text-center">

          <h2
            className="text-3xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Ready for Your Adventure?
          </h2>

          <p className="text-gray-200 text-base md:text-lg mb-8 max-w-2xl mx-auto">
            Let our local experts craft your perfect Zanzibar tour or Tanzania safari.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

            <Link
              to="/zanzibar-tours"
              className="flex items-center justify-center gap-2 bg-[#0F2E25] text-white font-bold px-8 py-3 rounded-full hover:bg-[#123328] transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto shadow-lg"
            >
              Zanzibar Tours <ArrowRight size={18} />
            </Link>

            <Link
              to="/safaris"
              className="flex items-center justify-center gap-2 bg-[#F59E0B] text-[#1B4D3E] font-bold px-8 py-3 rounded-full hover:bg-[#D97706] transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto shadow-lg"
            >
              Tanzania Safaris <ArrowRight size={18} />
            </Link>

            <Link
              to="/request-quote"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-white/60 bg-white/10 px-8 py-3 font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#1B4D3E] sm:w-auto"
            >
              Request a Quote <ArrowRight size={18} />
            </Link>

            <a
              href="https://wa.me/255655125014"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-8 py-3 rounded-full hover:bg-green-600 transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto shadow-lg"
            >
              <MessageCircle size={18} /> WhatsApp Us
            </a>

          </div>
        </div>
      </div>


      {/* ================= 2. MAIN FOOTER CONTENT ================= */}

      <div
        className="footer-main relative w-full overflow-hidden border-t-4 border-[#F59E0B] bg-cover bg-center pt-16 pb-12 text-white"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1519046904884-53103b34b206?q=85&w=2000&auto=format&fit=crop')",
          backgroundPosition: 'center 55%',
          backgroundSize: 'cover'
        }}
      >

        <div className="absolute inset-0 bg-[#0F2E25]/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F2E25]/85 via-[#1B4D3E]/60 to-[#0F2E25]/75" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0F2E25]/55" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

            {/* Column 1: Logo & Brand */}

            <div>

              <div className="flex items-center gap-3 mb-6">

                <div className="w-16 h-16 bg-white rounded-full p-1 shrink-0 shadow-lg">
                  <img
                    src="/logo.jpeg"
                    alt="Sulesh Tours & Safaris Logo"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain rounded-full"
                  />
                </div>

                <div>
                  <h3
                    className="text-xl font-bold leading-tight"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Sulesh Tours
                  </h3>

                  <p className="text-xs text-[#F59E0B] font-semibold tracking-widest uppercase mt-1">
                    Tours &amp; Safaris
                  </p>
                </div>

              </div>

              <p className="text-white/95 text-sm leading-relaxed mb-6">
                Premium Zanzibar Tours & Tanzania Safari Adventures. Custom Safaris, Kilimanjaro Treks & Zanzibar Holidays designed by our local team in Amani, Zanzibar.
              </p>

              <div className="flex items-center gap-3 mb-6">

                {socialLinks.map(({ label, shortLabel, href }) => (
                  href ? <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="w-9 h-9 rounded-full bg-white/15 border border-white/15 text-white flex items-center justify-center hover:bg-[#F59E0B] hover:text-[#1B4D3E] hover:-translate-y-1 transition-all duration-300 font-bold text-sm shadow-md"
                  >
                    {shortLabel}
                  </a> : <span
                    key={label}
                    aria-label={`${label} (not available)`}
                    title={`${label} is not available yet`}
                    className="w-9 h-9 rounded-full bg-white/15 border border-white/15 text-white/60 flex items-center justify-center cursor-not-allowed font-bold text-sm shadow-md"
                  >
                    {shortLabel}
                  </span>
                ))}

              </div>

              <div className="flex flex-wrap gap-2">

                <span className="inline-flex items-center gap-1.5 bg-[#1B4D3E]/60 backdrop-blur-sm text-[#A7E9C1] text-xs font-bold px-3 py-1.5 rounded-md border border-[#A7E9C1]/40">
                  <ShieldCheck size={14} /> Licensed Tour Operator
                </span>

                <span className="inline-flex items-center gap-1.5 bg-[#F59E0B]/20 backdrop-blur-sm text-[#FFD54F] text-xs font-bold px-3 py-1.5 rounded-md border border-[#F59E0B]/50">
                  <CheckCircle2 size={14} /> 5.0 Rating
                </span>

              </div>

            </div>


            {/* Column 2: Quick Links */}

            <div>

              <h4
                className="text-lg font-bold mb-6 text-white pb-2 border-b-2 border-[#F59E0B] inline-block"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Quick Links
              </h4>

              <ul className="space-y-3 text-sm text-white/95 mt-2">

                {quickLinks.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="flex items-center gap-2 hover:text-[#F59E0B] transition-colors group"
                    >
                      <span className="text-[#A7E9C1] font-bold group-hover:translate-x-1 transition-transform">
                        »
                      </span>
                      {label}
                    </Link>
                  </li>
                ))}

              </ul>

            </div>


            {/* Column 3: Zanzibar Tours */}

            <div>

              <h4
                className="text-lg font-bold mb-6 text-white pb-2 border-b-2 border-[#F59E0B] inline-block"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Zanzibar Tours
              </h4>

              <ul className="space-y-3 text-sm text-white/95 mt-2">

                {tourLinks.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="flex items-center gap-2 hover:text-[#F59E0B] transition-colors group"
                    >
                      <span className="text-[#A7E9C1] font-bold group-hover:translate-x-1 transition-transform">
                        »
                      </span>
                      {label}
                    </Link>
                  </li>
                ))}

              </ul>

            </div>


            {/* Column 4: Contact Us */}

            <div>

              <h4
                className="text-lg font-bold mb-6 text-white pb-2 border-b-2 border-[#F59E0B] inline-block"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Contact Us
              </h4>

              <ul className="space-y-4 text-sm text-white/95 mb-6 mt-2">

                <li className="flex items-start gap-3">
                  <MapPin size={16} className="text-[#A7E9C1] shrink-0 mt-1" />
                  <a
                    href="https://maps.google.com/?q=Amani,Zanzibar,Tanzania"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#F59E0B] transition-colors"
                  >
                    Amani, Zanzibar, Tanzania
                  </a>
                </li>

                <li className="flex items-center gap-3">
                  <Phone size={16} className="text-[#A7E9C1] shrink-0" />
                  <a href="tel:+255655125014" className="hover:text-[#F59E0B] transition-colors">
                    0655125014
                  </a>
                </li>

                <li className="flex items-center gap-3">
                  <Mail size={16} className="text-[#A7E9C1] shrink-0" />
                  <a
                    href="mailto:info@suleshtours.com"
                    className="hover:text-[#F59E0B] transition-colors break-all"
                  >
                    info@suleshtours.com
                  </a>
                </li>

                <li className="flex items-center gap-3">
                  <MessageCircle size={16} className="text-[#25D366] shrink-0" />
                  <a
                    href="https://wa.me/255655125014"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#F59E0B] transition-colors"
                  >
                    0655125014
                  </a>
                </li>

                <li className="flex items-center gap-3">
                  <Clock size={16} className="text-[#A7E9C1] shrink-0" />
                  <span>Open 24 hours, 7 days a week</span>
                </li>

              </ul>


              <form
                className="flex items-center bg-[#0F2E25]/50 backdrop-blur-md rounded-full overflow-hidden p-1 border border-white/40 focus-within:border-[#F59E0B] transition-colors"
                onSubmit={(e) => e.preventDefault()}
              >

                <input
                  type="email"
                  aria-label="Email address for deals"
                  placeholder="Your email for deals"
                  className="w-full min-w-0 bg-transparent text-white text-sm px-4 py-2 focus:outline-none placeholder-white/80"
                  required
                />

                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="bg-[#F59E0B] text-[#1B4D3E] w-8 h-8 rounded-full flex items-center justify-center hover:bg-white transition-colors shrink-0"
                >
                  <Send size={14} />
                </button>

              </form>

            </div>

          </div>
        </div>
      </div>


      {/* ================= 3. TRUST BADGES ================= */}

      <div className="relative z-10 border-t border-white/20 bg-[#1B4D3E]/95">

        <div className="max-w-[1440px] mx-auto px-6 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 items-center">

          <div className="flex items-center justify-center lg:justify-start gap-3">
            <CheckCircle2 size={28} className="text-[#A7E9C1] shrink-0" />
            <div>
              <h5 className="text-sm font-bold text-white">Safe & Secure</h5>
              <p className="text-xs text-white/80">Bookings</p>
            </div>
          </div>

          <div className="flex items-center justify-center lg:justify-start gap-3 lg:border-l lg:border-white/15 lg:pl-8">
            <Award size={28} className="text-[#A7E9C1] shrink-0" />
            <div>
              <h5 className="text-sm font-bold text-white">Trusted Travel</h5>
              <p className="text-xs text-white/80">Partner</p>
            </div>
          </div>

          <div className="flex items-center justify-center lg:justify-start gap-3 lg:border-l lg:border-white/15 lg:pl-8">
            <TreePalm size={28} className="text-[#A7E9C1] shrink-0" />
            <div>
              <h5 className="text-sm font-bold text-white">Explore Zanzibar</h5>
              <p className="text-xs text-white/80">with Confidence</p>
            </div>
          </div>

          <div className="flex items-center justify-center lg:justify-start gap-3 lg:border-l lg:border-white/15 lg:pl-8">
            <Handshake size={28} className="text-[#A7E9C1] shrink-0" />
            <div>
              <h5 className="text-sm font-bold text-white">Your Satisfaction</h5>
              <p className="text-xs text-white/80">Our Priority</p>
            </div>
          </div>

        </div>
      </div>


      {/* ================= 4. BOTTOM COPYRIGHT ================= */}

      <div className="w-full bg-[#0A1F19] border-t border-white/15">

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-200">

          <div className="text-center md:text-left">
            <p>
              © {new Date().getFullYear()} Sulesh Tours &amp; Safaris. All rights reserved. | Licensed Tour Operator - Zanzibar, Tanzania
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 md:gap-5">

            <a
              href="mailto:info@suleshtours.com?subject=Privacy%20Policy%20Request"
              className="hover:text-[#F59E0B] transition-colors"
            >
              Privacy Policy
            </a>

            <a
              href="mailto:info@suleshtours.com?subject=Terms%20of%20Service%20Request"
              className="hover:text-[#F59E0B] transition-colors"
            >
              Terms of Service
            </a>

            <a
              href="mailto:info@suleshtours.com?subject=Booking%20Terms%20Request"
              className="hover:text-[#F59E0B] transition-colors"
            >
              Booking Terms
            </a>

          </div>

          <p className="text-center md:text-right flex items-center gap-1">
            Proudly based in Amani, Zanzibar, Tanzania — The Spice Island 🌴
          </p>

        </div>
      </div>

    </footer>
  );
};

export default Footer;
