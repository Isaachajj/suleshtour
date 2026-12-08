import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Clock, Compass, Heart, MapPin, MessageCircle, Search, Sparkles, Star } from 'lucide-react';
import zanzibarDestinations from '../config/zanzibarDestinations';

const WHATSAPP_NUMBER = '255655125014';

const categories = ['All Places', 'Ocean', 'Culture', 'Nature', 'Island'];

const Counter = ({ end, pad = 2, duration = 1800 }) => {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(end * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [end, duration]);
  return <>{String(value).padStart(pad, '0')}</>;
};

const Destinations = ({ preview = false }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All Places');
  const heroImageRef = useRef(null);
  const progressRef = useRef(null);

  const destinations = useMemo(() => zanzibarDestinations.filter((place) => {
    const matchesSearch = `${place.name} ${place.subtitle}`.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All Places' || place.category === activeCategory;
    return matchesSearch && matchesCategory;
  }), [searchTerm, activeCategory]);

  const particles = useMemo(() => Array.from({ length: 16 }, (_, i) => ({
    left: `${(i * 37 + 8) % 96}%`,
    size: 3 + (i % 4) * 2,
    duration: 9 + (i % 6) * 2.2,
    delay: (i % 8) * 0.9
  })), []);

  const marqueeNames = useMemo(() => zanzibarDestinations.map((place) => place.name), []);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      if (heroImageRef.current && y < 900) {
        heroImageRef.current.style.transform = `translate3d(0, ${y * 0.22}px, 0) scale(1.12)`;
      }
      if (progressRef.current) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const cards = document.querySelectorAll('[data-destination-card]');
    if (!('IntersectionObserver' in window)) {
      cards.forEach((card) => card.classList.add('destination-card-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('destination-card-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [destinations]);

  const handleMove = (event) => {
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    element.style.setProperty('--mx', `${x * 100}%`);
    element.style.setProperty('--my', `${y * 100}%`);
    element.style.setProperty('--rx', `${(0.5 - y) * 8}deg`);
    element.style.setProperty('--ry', `${(x - 0.5) * 10}deg`);
  };

  const handleLeave = (event) => {
    const element = event.currentTarget;
    element.style.setProperty('--rx', '0deg');
    element.style.setProperty('--ry', '0deg');
  };

  const titleWords = ['Find', 'your', 'place', 'in'];
  const accentWord = 'Zanzibar'.split('');

  if (preview) {
    return (
      <section className="bg-[#F7F8F4] px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 text-center md:mb-12">
            <div className="mx-auto max-w-2xl">
              <span className="mb-3 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.22em] text-[#A66B00]"><Sparkles size={15} /> The island, your way</span>
              <h2 className="font-serif text-4xl font-bold text-[#173B31] md:text-5xl">Explore Zanzibar destinations</h2>
              <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-600">From coral reefs and historic streets to forest trails, find a place that inspires your next island adventure.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {zanzibarDestinations.slice(0, 6).map((place, index) => (
              <Link key={place.id} to={`/destination/${place.id}`} className="group relative isolate flex min-h-[320px] overflow-hidden rounded-[24px] bg-[#173B31] shadow-[0_14px_40px_rgba(23,59,49,.12)] transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(23,59,49,.22)] md:min-h-[350px]">
                <img src={place.image} alt={place.name} loading="lazy" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#102B25]/95 via-[#102B25]/30 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-black/25 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.16em] text-white backdrop-blur-md">{place.category}</span>
                <span className="absolute right-5 top-4 font-serif text-5xl font-bold text-white/55">{String(index + 1).padStart(2, '0')}</span>
                <div className="mt-auto w-full p-5 md:p-6">
                  <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold tracking-wider text-[#FFD16A]"><MapPin size={13} /> ZANZIBAR, TANZANIA</div>
                  <h3 className="font-serif text-2xl font-bold text-white md:text-[27px]">{place.name}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-white/80">{place.subtitle}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-white/20 pt-3 text-sm font-bold text-white"><span>Discover this place</span><span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5B91B] text-[#173B31] transition group-hover:translate-x-1"><ArrowRight size={16} /></span></div>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center md:mt-12">
            <Link to="/destinations" className="inline-flex items-center gap-2 rounded-full bg-[#1B4D3E] px-6 py-3 font-bold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#087443]">
              View All Destinations <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F7F8F4] font-sans">
      <style>{`
        @keyframes destKenBurns { from { transform: scale(1.02); } to { transform: scale(1.14); } }
        @keyframes destWordUp { from { opacity: 0; transform: translateY(110%) rotate(4deg); filter: blur(8px); } to { opacity: 1; transform: translateY(0) rotate(0); filter: blur(0); } }
        @keyframes destLetterIn { from { opacity: 0; transform: translateY(60%) scale(.8); filter: blur(10px); } to { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); } }
        @keyframes destShimmer { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        @keyframes destFade { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes destParticle { 0% { transform: translateY(0) scale(.6); opacity: 0; } 15% { opacity: .9; } 100% { transform: translateY(-560px) scale(1.1); opacity: 0; } }
        @keyframes destWave { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes destBounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(8px); } }
        @keyframes destMarquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes destRise { from { opacity: 0; transform: translateY(46px) scale(.94); filter: blur(10px); } to { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); } }
        @keyframes destUnveil { from { clip-path: inset(100% 0 0 0); transform: scale(1.25); } to { clip-path: inset(0 0 0 0); transform: scale(1); } }
        @keyframes destBreathe { 0%, 100% { opacity: .35; transform: scale(.95); } 50% { opacity: .75; transform: scale(1.08); } }
        @keyframes destRing { 0% { transform: scale(.8); opacity: .6; } 100% { transform: scale(2.2); opacity: 0; } }

        .dest-hero-img { animation: destKenBurns 22s ease-in-out infinite alternate; }
        .dest-word-mask { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: .12em; }
        .dest-word { display: inline-block; opacity: 0; animation: destWordUp 1s cubic-bezier(.2,.8,.2,1) forwards; }
        .dest-letter { display: inline-block; opacity: 0; animation: destLetterIn .9s cubic-bezier(.2,.8,.2,1) forwards; }
        .dest-shimmer { background: linear-gradient(90deg, #F5B91B 0%, #FFE9A8 25%, #F5B91B 50%, #FFE9A8 75%, #F5B91B 100%); background-size: 200% 100%; -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent; animation: destShimmer 4s linear infinite; }
        .dest-letter.dest-shimmer { animation: destLetterIn .9s cubic-bezier(.2,.8,.2,1) forwards, destShimmer 4s linear infinite; }
        .dest-fade { opacity: 0; animation: destFade .9s cubic-bezier(.2,.7,.2,1) forwards; }
        .dest-particle { position: absolute; bottom: -20px; border-radius: 9999px; background: radial-gradient(circle, #FFD16A, rgba(245,185,27,0)); animation: destParticle linear infinite; }
        .dest-wave { animation: destWave 14s linear infinite; }
        .dest-wave-slow { animation: destWave 24s linear infinite reverse; }
        .dest-scroll-hint { animation: destBounce 1.8s ease-in-out infinite; }
        .dest-marquee-track { display: flex; width: max-content; animation: destMarquee 38s linear infinite; }
        .dest-marquee:hover .dest-marquee-track { animation-play-state: paused; }

        .destination-card { opacity: 0; }
        .destination-card-visible { animation: destRise 1s cubic-bezier(.2,.75,.25,1) forwards; }
        .destination-card .dest-img-wrap { clip-path: inset(100% 0 0 0); }
        .destination-card-visible .dest-img-wrap { animation: destUnveil 1.4s cubic-bezier(.2,.75,.25,1) forwards; animation-delay: inherit; }
        .dest-tilt { transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); transition: transform .3s ease-out, box-shadow .5s ease; will-change: transform; }
        .dest-spot { background: radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(255,209,106,.32), transparent 55%); }
        .dest-outline-number { -webkit-text-stroke: 1.5px rgba(255,255,255,.55); color: transparent; }
        .dest-cta-glow { animation: destBreathe 6s ease-in-out infinite; }
        .dest-ring { animation: destRing 2.6s ease-out infinite; }
        .dest-ring-2 { animation-delay: 1.3s; }

        @media (prefers-reduced-motion: reduce) {
          .dest-hero-img, .dest-word, .dest-letter, .dest-shimmer, .dest-fade, .dest-particle, .dest-wave, .dest-wave-slow,
          .dest-scroll-hint, .dest-marquee-track, .destination-card, .destination-card-visible, .destination-card .dest-img-wrap,
          .destination-card-visible .dest-img-wrap, .dest-cta-glow, .dest-ring { animation: none !important; opacity: 1 !important; transform: none !important; clip-path: none !important; filter: none !important; }
        }
      `}</style>

      <div ref={progressRef} className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#087443] via-[#F5B91B] to-[#FFD16A]" />

      <section className="relative isolate min-h-[620px] overflow-hidden bg-[#102B25] md:min-h-[700px]">
        <div ref={heroImageRef} className="absolute inset-0 z-0 will-change-transform">
          <img src="/images/mnemba1.jpeg" alt="Mnemba Atoll in Zanzibar" className="dest-hero-img h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#102B25]/85 via-[#102B25]/50 to-[#102B25]/10" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#102B25]/70 via-transparent to-transparent" />

        <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
          {particles.map((particle, index) => (
            <span key={index} className="dest-particle" style={{ left: particle.left, width: particle.size, height: particle.size, animationDuration: `${particle.duration}s`, animationDelay: `${particle.delay}s` }} />
          ))}
        </div>

        <div className="relative z-20 mx-auto flex min-h-[620px] max-w-7xl items-center px-6 pb-28 pt-16 md:min-h-[700px] md:px-10">
          <div className="max-w-4xl text-white">
            <div className="dest-fade mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-[#FFD16A] backdrop-blur-md" style={{ animationDelay: '.1s' }}>
              <Compass size={15} /> Seven island experiences
            </div>

            <h1 className="mb-6 font-serif text-5xl font-bold leading-[1.08] md:text-7xl">
              {titleWords.map((word, index) => (
                <span key={word} className="dest-word-mask mr-[.25em]">
                  <span className="dest-word" style={{ animationDelay: `${0.25 + index * 0.14}s` }}>{word}</span>
                </span>
              ))}
              <br />
              <span className="dest-word-mask">
                {accentWord.map((letter, index) => (
                  <span key={index} className="dest-letter dest-shimmer" style={{ animationDelay: `${0.9 + index * 0.07}s, 0s` }}>{letter}</span>
                ))}
              </span>
            </h1>

            <p className="dest-fade max-w-2xl text-base leading-8 text-white/85 md:text-xl" style={{ animationDelay: '1.5s' }}>From coral gardens and tropical forest to historic streets and quiet sandbanks, explore the places behind our island tours.</p>

            <a href="#destination-list" className="dest-fade mt-9 inline-flex items-center gap-3 rounded-full bg-[#F5B91B] px-7 py-4 font-bold text-[#173B31] shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-white" style={{ animationDelay: '1.75s' }}>
              Explore destinations <ArrowDown size={18} className="dest-scroll-hint" />
            </a>

            <div className="dest-fade mt-12 flex flex-wrap gap-8 border-t border-white/20 pt-6" style={{ animationDelay: '2s' }}>
              <div><strong className="block font-serif text-3xl text-white"><Counter end={7} /></strong><span className="text-xs uppercase tracking-widest text-white/65">Handpicked places</span></div>
              <div><strong className="block font-serif text-3xl text-white"><Counter end={1} /></strong><span className="text-xs uppercase tracking-widest text-white/65">Island to explore</span></div>
              <div><strong className="block font-serif text-3xl text-white">∞</strong><span className="text-xs uppercase tracking-widest text-white/65">Ways to remember it</span></div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 h-24 overflow-hidden md:h-28">
          <svg className="dest-wave-slow absolute bottom-0 left-0 h-full w-[200%] opacity-40" viewBox="0 0 2880 120" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 60 C240 100 480 100 720 60 S1200 20 1440 60 S1920 100 2160 60 S2640 20 2880 60 V120 H0 Z" fill="#F5B91B" />
          </svg>
          <svg className="dest-wave absolute bottom-0 left-0 h-[80%] w-[200%]" viewBox="0 0 2880 120" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 60 C240 100 480 100 720 60 S1200 20 1440 60 S1920 100 2160 60 S2640 20 2880 60 V120 H0 Z" fill="#F7F8F4" />
          </svg>
        </div>
      </section>

      <section className="dest-marquee overflow-hidden border-b border-[#173B31]/10 bg-white py-5" aria-hidden="true">
        <div className="dest-marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {marqueeNames.map((name, index) => (
                <span key={`${copy}-${index}`} className="flex items-center whitespace-nowrap font-serif text-2xl font-bold text-[#173B31]/80 md:text-3xl">
                  <span className="px-8">{name}</span>
                  <Sparkles size={18} className="text-[#F5B91B]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section id="destination-list" className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24">
        <div className="mb-10 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="mb-3 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.22em] text-[#A66B00]"><Sparkles size={15} /> The island, your way</span>
            <h2 className="font-serif text-4xl font-bold text-[#173B31] md:text-5xl">Where would you like to go?</h2>
            <p className="mt-4 max-w-xl leading-7 text-gray-600">Browse the seven destinations featured in our Zanzibar tours. Open a place to see its story, highlights and matching experience.</p>
          </div>
          <label className="relative block w-full md:max-w-xs">
            <span className="sr-only">Search destinations</span>
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search places..." className="w-full rounded-full border border-[#173B31]/10 bg-white py-3.5 pl-11 pr-5 text-sm shadow-sm outline-none transition focus:border-[#087443] focus:ring-4 focus:ring-[#087443]/10" />
          </label>
        </div>

        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button key={category} type="button" onClick={() => setActiveCategory(category)} className={`rounded-full px-5 py-2.5 text-sm font-bold transition duration-300 hover:-translate-y-0.5 ${activeCategory === category ? 'bg-[#173B31] text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-[#EAF0EB] hover:text-[#173B31]'}`}>
              {category}
            </button>
          ))}
          <span className="ml-auto self-center text-sm text-gray-500">{destinations.length} {destinations.length === 1 ? 'place' : 'places'}</span>
        </div>

        {destinations.length ? (
          <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((place, index) => (
              <div key={place.id} data-destination-card style={{ animationDelay: `${(index % 3) * 160}ms` }} className="destination-card lg:[&:nth-child(3n+2)]:mt-14">
                <Link
                  to={`/destination/${place.id}`}
                  onMouseMove={handleMove}
                  onMouseLeave={handleLeave}
                  className="dest-tilt group relative isolate block min-h-[400px] overflow-hidden rounded-[26px] bg-[#173B31] shadow-[0_14px_40px_rgba(23,59,49,.12)] hover:shadow-[0_28px_60px_rgba(23,59,49,.28)] md:min-h-[460px]"
                >
                  <div className="dest-img-wrap absolute inset-0 -z-20" style={{ animationDelay: `${(index % 3) * 160 + 120}ms` }}>
                    <img src={place.image} alt={place.name} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-[1400ms] ease-out group-hover:scale-110" />
                  </div>
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#102B25]/95 via-[#102B25]/30 to-transparent transition duration-500 group-hover:from-[#102B25]/90" />
                  <div className="dest-spot pointer-events-none absolute inset-0 z-10 opacity-0 transition duration-500 group-hover:opacity-100" />

                  <span className="absolute left-5 top-5 z-20 rounded-full border border-white/25 bg-black/25 px-4 py-2 text-[10px] font-bold uppercase tracking-[.18em] text-white backdrop-blur-md">{place.category}</span>
                  <span className="dest-outline-number absolute right-6 top-24 z-20 select-none font-serif text-7xl font-bold opacity-80 transition duration-500 group-hover:-translate-y-1 group-hover:opacity-100" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>

                  <div className="absolute inset-x-0 bottom-0 z-20 p-6 md:p-7">
                    <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#FFD16A]"><MapPin size={14} /> ZANZIBAR, TANZANIA</div>
                    <h3 className="mb-2 font-serif text-2xl font-bold text-white md:text-3xl">
                      <span className="relative inline-block">
                        {place.name}
                        <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-[#F5B91B] transition-all duration-700 ease-out group-hover:w-full" />
                      </span>
                    </h3>
                    <p className="max-w-sm text-sm leading-6 text-white/80 transition duration-500 group-hover:text-white">{place.subtitle}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-white/20 pt-4 text-sm font-bold text-white">
                      <span>Discover this place</span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5B91B] text-[#173B31] transition duration-500 group-hover:translate-x-1.5 group-hover:scale-110"><ArrowRight size={17} /></span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div className="dest-fade rounded-3xl bg-white px-6 py-16 text-center shadow-sm">
            <Compass size={40} className="mx-auto mb-4 text-[#087443]" />
            <h3 className="font-serif text-2xl font-bold text-[#173B31]">No places found</h3>
            <p className="mt-2 text-gray-600">Try a different search or category.</p>
            <button type="button" onClick={() => { setSearchTerm(''); setActiveCategory('All Places'); }} className="mt-5 font-bold text-[#087443] hover:underline">Clear filters</button>
          </div>
        )}
      </section>

      <section className="relative isolate overflow-hidden bg-[#102B25] px-6 pb-24 pt-32 text-center md:px-10 md:pb-32 md:pt-44">
        <img src="/images/jozani1.jpeg" alt="Zanzibar forest and mangroves" loading="lazy" className="dest-hero-img absolute inset-0 -z-30 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 -z-20 bg-gradient-to-b from-[#102B25] via-[#102B25]/80 to-[#102B25]/95" />
        <div className="dest-cta-glow pointer-events-none absolute left-1/2 top-1/3 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-[#F5B91B]/25 blur-3xl" />

        <div className="pointer-events-none absolute left-0 right-0 top-0 h-20 rotate-180 overflow-hidden md:h-24" aria-hidden="true">
          <svg className="dest-wave-slow absolute bottom-0 left-0 h-full w-[200%] opacity-40" viewBox="0 0 2880 120" preserveAspectRatio="none">
            <path d="M0 60 C240 100 480 100 720 60 S1200 20 1440 60 S1920 100 2160 60 S2640 20 2880 60 V120 H0 Z" fill="#F5B91B" />
          </svg>
          <svg className="dest-wave absolute bottom-0 left-0 h-[80%] w-[200%]" viewBox="0 0 2880 120" preserveAspectRatio="none">
            <path d="M0 60 C240 100 480 100 720 60 S1200 20 1440 60 S1920 100 2160 60 S2640 20 2880 60 V120 H0 Z" fill="#F7F8F4" />
          </svg>
        </div>

        <div className="mx-auto max-w-4xl" data-destination-card>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-[#FFD16A] backdrop-blur">
            <Star size={14} /> Make it your journey
          </span>
          <h2 className="mt-7 font-serif text-5xl font-bold leading-[1.05] text-white md:text-7xl">
            Your <span className="dest-shimmer">Zanzibar story</span> is waiting.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/80 md:text-xl">
            Found a place you love? Tell us your dates and interests and our local team will shape the trip around you.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
            <Link to="/zanzibar-tours" className="inline-flex items-center gap-2 rounded-full bg-[#F5B91B] px-8 py-4 font-bold text-[#173B31] shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-white">
              See our tours <ArrowRight size={18} />
            </Link>
            <div className="relative">
              <span className="dest-ring pointer-events-none absolute inset-0 rounded-full border border-white/60" />
              <span className="dest-ring dest-ring-2 pointer-events-none absolute inset-0 rounded-full border border-white/60" />
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="relative inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/10 px-8 py-4 font-bold text-white backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#173B31]">
                <MessageCircle size={18} /> Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="mt-14 grid gap-4 border-t border-white/15 pt-8 text-left sm:grid-cols-3">
            {[
              { icon: <MapPin size={20} />, title: 'Local team', text: 'Based on the island' },
              { icon: <Heart size={20} />, title: 'Made for you', text: 'Trips shaped around your plans' },
              { icon: <Clock size={20} />, title: 'Quick reply', text: 'Send a message any time' }
            ].map((item) => (
              <div key={item.title} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white/10">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F5B91B] text-[#173B31]">{item.icon}</span>
                <div>
                  <p className="text-sm font-bold text-white">{item.title}</p>
                  <p className="text-xs text-white/65">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Destinations;
