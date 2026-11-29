import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Compass, MapPin, Search, Sparkles } from 'lucide-react';
import zanzibarDestinations from '../config/zanzibarDestinations';

const categories = ['All Places', 'Ocean', 'Culture', 'Nature', 'Island'];

const Destinations = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All Places');
  const destinations = useMemo(() => zanzibarDestinations.filter((place) => {
    const matchesSearch = `${place.name} ${place.subtitle}`.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All Places' || place.category === activeCategory;
    return matchesSearch && matchesCategory;
  }), [searchTerm, activeCategory]);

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
    }, { threshold: 0.1 });
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [destinations]);

  return (
    <main className="min-h-screen bg-[#F7F8F4] pb-20 font-sans">
      <style>{`
        @keyframes destinationRise { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        .destination-card { opacity: 0; transform: translateY(24px); }
        .destination-card-visible { animation: destinationRise .65s cubic-bezier(.2,.75,.25,1) forwards; }
        @media (prefers-reduced-motion: reduce) { .destination-card, .destination-card-visible { opacity: 1; transform: none; animation: none; } }
      `}</style>

      <section className="relative isolate min-h-[520px] overflow-hidden bg-[#102B25]">
        <img src="/images/nakupenda1.jpg" alt="Turquoise water around Zanzibar’s Nakupenda Sandbank" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102B25]/95 via-[#102B25]/65 to-[#102B25]/10" />
        <div className="mx-auto flex min-h-[520px] max-w-7xl items-center px-6 py-16 md:px-10">
          <div className="max-w-3xl text-white">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-[#FFD16A] backdrop-blur-md">
              <Compass size={15} /> Seven island experiences
            </div>
            <h1 className="mb-6 font-serif text-5xl font-bold leading-[1.05] md:text-7xl">Find your place in <span className="text-[#F5B91B]">Zanzibar</span></h1>
            <p className="max-w-2xl text-base leading-8 text-white/85 md:text-xl">From coral gardens and tropical forest to historic streets and quiet sandbanks, explore the places behind our island tours.</p>
            <a href="#destination-list" className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#F5B91B] px-7 py-4 font-bold text-[#173B31] shadow-xl transition hover:-translate-y-1 hover:bg-white">
              Explore destinations <ArrowDown size={18} />
            </a>
            <div className="mt-12 flex flex-wrap gap-8 border-t border-white/20 pt-6">
              <div><strong className="block font-serif text-3xl text-white">07</strong><span className="text-xs uppercase tracking-widest text-white/65">Handpicked places</span></div>
              <div><strong className="block font-serif text-3xl text-white">01</strong><span className="text-xs uppercase tracking-widest text-white/65">Island to explore</span></div>
              <div><strong className="block font-serif text-3xl text-white">∞</strong><span className="text-xs uppercase tracking-widest text-white/65">Ways to remember it</span></div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 hidden h-28 w-1/3 rounded-tl-[100%] bg-[#F5B91B]/15 md:block" />
      </section>

      <section id="destination-list" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 md:px-10 md:py-24">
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

        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button key={category} type="button" onClick={() => setActiveCategory(category)} className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${activeCategory === category ? 'bg-[#173B31] text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-[#EAF0EB] hover:text-[#173B31]'}`}>
              {category}
            </button>
          ))}
          <span className="ml-auto self-center text-sm text-gray-500">{destinations.length} {destinations.length === 1 ? 'place' : 'places'}</span>
        </div>

        {destinations.length ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((place, index) => (
              <Link key={place.id} to={`/destination/${place.id}`} data-destination-card style={{ animationDelay: `${(index % 3) * 90}ms` }} className="destination-card group relative isolate min-h-[390px] overflow-hidden rounded-[26px] bg-[#173B31] shadow-[0_14px_40px_rgba(23,59,49,.12)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_24px_55px_rgba(23,59,49,.22)] md:min-h-[440px]">
                <img src={place.image} alt={place.name} loading="lazy" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#102B25]/95 via-[#102B25]/30 to-transparent" />
                <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-black/25 px-4 py-2 text-[10px] font-bold uppercase tracking-[.18em] text-white backdrop-blur-md">{place.category}</span>
                <span className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/15 text-xl backdrop-blur-md" aria-hidden="true">{place.icon}</span>
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                  <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#FFD16A]"><MapPin size={14} /> ZANZIBAR, TANZANIA</div>
                  <h3 className="mb-2 font-serif text-2xl font-bold text-white md:text-3xl">{place.name}</h3>
                  <p className="max-w-sm text-sm leading-6 text-white/80">{place.subtitle}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-white/20 pt-4 text-sm font-bold text-white">
                    <span>Discover this place</span><span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5B91B] text-[#173B31] transition group-hover:translate-x-1"><ArrowRight size={17} /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl bg-white px-6 py-16 text-center shadow-sm">
            <Compass size={40} className="mx-auto mb-4 text-[#087443]" />
            <h3 className="font-serif text-2xl font-bold text-[#173B31]">No places found</h3>
            <p className="mt-2 text-gray-600">Try a different search or category.</p>
            <button type="button" onClick={() => { setSearchTerm(''); setActiveCategory('All Places'); }} className="mt-5 font-bold text-[#087443] hover:underline">Clear filters</button>
          </div>
        )}

        <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-3xl bg-[#173B31] p-7 text-white md:flex-row md:p-10">
          <div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#FFD16A]">Make it your journey</p><h3 className="mt-2 font-serif text-2xl font-bold md:text-3xl">Ready to explore Zanzibar?</h3></div>
          <Link to="/zanzibar-tours" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#F5B91B] px-6 py-3.5 font-bold text-[#173B31] transition hover:bg-white">See our tours <ArrowRight size={17} /></Link>
        </div>
      </section>
    </main>
  );
};

export default Destinations;
