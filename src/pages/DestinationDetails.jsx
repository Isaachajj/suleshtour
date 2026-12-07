import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Compass, MapPin, Sparkles } from 'lucide-react';
import zanzibarDestinations from '../config/zanzibarDestinations';

const DestinationDetails = () => {
  const id = window.location.pathname.match(/\/destination\/([^/]+)/)?.[1];
  const place = zanzibarDestinations.find((destination) => destination.id === id);

  if (!place) {
    return (
      <section className="px-6 py-24 text-center">
        <h1 className="mb-4 font-serif text-3xl font-bold text-[#173B31]">Destination not found</h1>
        <Link to="/destinations" className="font-bold text-[#087443] hover:underline">Browse Zanzibar destinations</Link>
      </section>
    );
  }

  return (
    <main className="bg-[#F7F8F4] pb-20">
      <section className="group relative isolate flex min-h-[520px] items-end overflow-hidden bg-[#102B25]">
        <img src={place.image} alt={place.name} className="absolute inset-0 z-0 h-full w-full object-cover transition duration-[1200ms] group-hover:scale-[1.03]" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#102B25] via-[#102B25]/45 to-[#102B25]/10" />
        <div className="relative z-20 mx-auto w-full max-w-7xl px-6 pb-12 pt-24 md:px-10 md:pb-20">
          <Link to="/destinations" className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/20 px-5 py-2.5 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white hover:text-[#173B31]">
            <ArrowLeft size={16} /> All destinations
          </Link>
          <div className="max-w-4xl">
            <div className="mb-5 flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[.2em] text-[#FFD16A]">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 backdrop-blur"><MapPin size={14} /> Zanzibar, Tanzania</span>
              <span className="rounded-full bg-[#F5B91B] px-4 py-2 text-[#173B31]">{place.category}</span>
            </div>
            <h1 className="font-serif text-5xl font-bold leading-[1.02] text-white md:text-7xl">{place.name}</h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/85 md:text-xl">{place.subtitle}</p>
            <a href="#place-story" className="mt-8 inline-flex items-center gap-2 font-bold text-white transition hover:text-[#FFD16A]">Explore this destination <ArrowRight size={18} /></a>
          </div>
        </div>
        <span className="absolute right-8 top-24 z-20 hidden rounded-full border border-white/30 bg-white/10 px-5 py-3 text-3xl backdrop-blur-md md:block" aria-hidden="true">{place.icon}</span>
      </section>

      <section id="place-story" className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:px-10 md:py-24 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.22em] text-[#A66B00]"><Sparkles size={15} /> A Zanzibar highlight</span>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl font-bold leading-tight text-[#173B31] md:text-5xl">A place to experience, not just pass through.</h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-gray-600">{place.subtitle} This destination is part of our handpicked Zanzibar experiences. Explore its highlights below and discover the tour created for this place.</p>
          <div className="mt-9 grid gap-3 sm:grid-cols-2">
            {place.highlights.map((highlight) => (
              <div key={highlight} className="flex items-start gap-3 rounded-2xl border border-[#173B31]/5 bg-white p-4 shadow-sm">
                <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-[#087443]" />
                <span className="text-sm font-semibold leading-6 text-gray-700">{highlight}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div className="absolute -inset-3 -rotate-3 rounded-[32px] bg-[#F5B91B]/70" />
          <div className="relative overflow-hidden rounded-[28px] bg-[#173B31] shadow-2xl">
            <img src={place.image} alt={`${place.name} in Zanzibar`} loading="lazy" className="h-[520px] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102B25]/70 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 text-white md:p-8">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.2em] text-[#FFD16A]"><Compass size={15} /> Discover Zanzibar</span>
              <h3 className="mt-2 font-serif text-3xl font-bold">{place.name}</h3>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-6 overflow-hidden rounded-[30px] bg-[#173B31] md:mx-auto md:max-w-7xl">
        <div className="grid items-center gap-8 p-8 md:grid-cols-12 md:p-12 lg:p-16">
          <div className="md:col-span-8">
            <span className="text-xs font-bold uppercase tracking-[.22em] text-[#FFD16A]">Make it part of your trip</span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-white md:text-4xl">Explore {place.name} with a local experience</h2>
            <p className="mt-3 max-w-2xl leading-7 text-white/75">See the matching tour for details, duration, photos and booking enquiries.</p>
          </div>
          <div className="md:col-span-4 md:text-right">
            <Link to={`/tour/${place.tourId}`} className="inline-flex items-center gap-3 rounded-full bg-[#F5B91B] px-7 py-4 font-bold text-[#173B31] shadow-xl transition hover:-translate-y-1 hover:bg-white">View this tour <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      <div className="mt-10 text-center">
        <Link to="/destinations" className="inline-flex items-center gap-2 font-bold text-[#087443] hover:underline"><ArrowLeft size={16} /> Back to all Zanzibar destinations</Link>
      </div>
    </main>
  );
};

export default DestinationDetails;
