import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, CheckCircle2, Clock, Gem,
  Headset, Heart, MapPin, PawPrint, Phone, ShieldCheck, TreePalm, User, Users
} from 'lucide-react';
import { safariPackages } from '../config/safariPackages';

const SafariDetails = () => {
  const id = Number(window.location.pathname.match(/\/safari\/([^/]+)/)?.[1]);
  const safari = safariPackages.find((item) => item.id === id);
  const [formData, setFormData] = useState({
    date: '', guests: '1 Person', fullName: '', email: '', phone: '', pickup: '', specialRequests: ''
  });

  if (!safari) {
    return (
      <section className="px-6 py-20 text-center">
        <h1 className="mb-4 font-serif text-3xl font-bold text-[#1B4D3E]">Safari package not found</h1>
        <Link to="/safaris" className="font-bold text-[#087443] hover:underline">Browse Tanzania safaris</Link>
      </section>
    );
  }

  const price = Number(String(safari.price).replaceAll(',', ''));
  const guestCount = formData.guests === '5+ People' ? null : Number.parseInt(formData.guests, 10);
  const total = guestCount ? price * guestCount : null;
  const handleChange = (event) => {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
  };
  const handleRequest = (event) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    const message = [
      'Hello Sulesh Tours & Safaris! I would like to enquire about this safari.',
      '',
      `Safari: ${safari.title}`,
      `Preferred date: ${formData.date}`,
      `Guests: ${formData.guests}`,
      `Name: ${formData.fullName}`,
      `Email: ${formData.email}`,
      `Phone / WhatsApp: ${formData.phone}`,
      `Hotel / pickup: ${formData.pickup || 'Not provided'}`,
      `Estimated total: ${total ? `$${total.toLocaleString('en-US')}.00` : 'To be confirmed'}`,
      `Special requests: ${formData.specialRequests || 'None'}`
    ].join('\n');
    window.open(`https://wa.me/255655125014?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div>
      <style>{`
        @keyframes safariDetailUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
        @keyframes safariDetailRight { from { opacity: 0; transform: translateX(24px); } to { opacity: 1; transform: none; } }
        .safari-detail-up { animation: safariDetailUp .7s ease-out both; }
        .safari-detail-right { animation: safariDetailRight .7s ease-out both; }
        @media (prefers-reduced-motion: reduce) { .safari-detail-up, .safari-detail-right { animation: none; } }
      `}</style>

      {/* One clear, package-specific hero for the safari details page. */}
      <div className="relative flex min-h-[380px] w-full items-center justify-center overflow-hidden bg-[#10243A] md:min-h-[520px]">
        <img src={safari.image} alt={safari.title} className="absolute inset-0 h-full w-full object-cover object-center opacity-75" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#10243A]/95 via-[#10243A]/40 to-[#10243A]/15" />
        <div className="relative z-10 mx-auto max-w-5xl px-5 py-16 text-center md:px-8">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#F5B91B]/60 bg-black/35 px-4 py-2 text-xs font-bold tracking-widest text-[#FFD16A] backdrop-blur-sm md:text-sm">
            <PawPrint size={15} /> TANZANIA SAFARI <span className="text-white/70">·</span> {safari.duration}
          </div>
          <h1 className="mx-auto mb-5 max-w-5xl font-serif text-4xl font-bold leading-tight text-white drop-shadow-lg sm:text-5xl md:text-7xl">{safari.title}</h1>
          <p className="mx-auto max-w-3xl text-sm leading-7 text-white/90 drop-shadow md:text-lg md:leading-8">{safari.description}</p>
        </div>
      </div>

      {/* Main tour detail and booking card mirror Zanzibar Tour Details. */}
      <div className="relative z-20 mx-auto -mt-10 max-w-[1200px] px-4 md:px-8">
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl">
          <div className="grid grid-cols-1 gap-0 lg:grid-cols-12">
            <div className="p-6 md:p-8 lg:col-span-7">
              <Link to="/safaris" className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-[#087443] hover:underline">
                <ArrowLeft size={16} /> All Tanzania Safaris
              </Link>
              <div className="mb-4 inline-flex items-center gap-1.5 rounded-md bg-[#F5B91B] px-3 py-1.5 text-xs font-bold text-[#10243A]">
                <PawPrint size={13} /> {safari.badge} Safari
              </div>

              <div className="group relative mb-4 h-[250px] w-full overflow-hidden rounded-xl md:h-[350px]">
                <img src={safari.image} alt={safari.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute bottom-4 left-4 rounded-full bg-black/60 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm">
                  {safari.duration}
                </span>
              </div>

              <div className="mt-8">
                <h2 className="mb-2 font-serif text-2xl font-bold text-[#10243A] md:text-3xl">{safari.title}</h2>
                <div className="mb-4 flex flex-wrap items-center gap-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1"><MapPin size={16} className="text-[#087443]" /> Tanzania</span>
                  <span className="flex items-center gap-1"><Clock size={16} className="text-[#087443]" /> {safari.duration}</span>
                </div>
                <p className="mb-6 text-sm leading-relaxed text-gray-600 md:text-base">{safari.description}</p>

                <h3 className="mb-3 font-serif text-xl font-bold text-[#10243A]">Safari Highlights</h3>
                <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {safari.tags.map((highlight) => (
                    <div key={highlight} className="flex items-center gap-2 text-sm font-medium text-gray-700">
                      <CheckCircle2 size={18} className="shrink-0 text-[#087443]" />{highlight}
                    </div>
                  ))}
                </div>

                <div className="mb-6 rounded-xl border border-gray-100 bg-gray-50 p-4">
                  <h3 className="mb-2 text-sm font-bold text-[#10243A]">Before you book</h3>
                  <p className="text-sm leading-relaxed text-gray-600">Send us your preferred date and group details through the form. Our team will confirm availability, itinerary and the final price with you.</p>
                </div>

                <div className="flex flex-wrap items-center gap-4 rounded-xl border border-gray-100 bg-gray-50 p-3 text-sm font-semibold text-gray-700">
                  <span className="flex items-center gap-1.5"><Clock size={16} className="text-[#087443]" />{safari.duration}</span>
                  <span className="flex items-center gap-1.5"><Users size={16} className="text-[#087443]" />Private &amp; Group</span>
                  <span className="flex items-center gap-1.5"><Heart size={16} className="text-[#087443]" />All Ages</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col border-l border-gray-100 bg-[#f8fbf9] p-6 md:p-8 lg:col-span-5">
              <div className="mb-5 rounded-xl bg-[#087443] p-5 text-center">
                <h3 className="mb-1 text-xl font-bold text-white">Request This Safari</h3>
                <p className="text-xs text-green-100">Send your enquiry to our team on WhatsApp</p>
              </div>

              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-sm font-semibold text-gray-700"><Clock size={16} className="text-[#087443]" />{safari.duration}</div>
                <div className="text-right">
                  <span className="text-3xl font-bold text-[#087443]">${price.toLocaleString('en-US')}.00</span>
                  <span className="block text-xs font-medium text-gray-500">estimated / person</span>
                </div>
              </div>

              <div className="mb-5 grid grid-cols-3 gap-2">
                {[
                  { Icon: ShieldCheck, label: 'Request' },
                  { Icon: Headset, label: 'Local Support' },
                  { Icon: Gem, label: 'Tailor-made' }
                ].map(({ Icon, label }) => (
                  <div key={label} className="flex flex-col items-center justify-center rounded-lg border border-gray-100 bg-white p-2 text-center shadow-sm">
                    <Icon size={18} className="mb-1 text-[#087443]" />
                    <span className="text-[10px] font-bold text-gray-700">{label}</span>
                  </div>
                ))}
              </div>

              <div className="mb-5 flex items-center gap-2 rounded-lg border border-[#F5B91B]/30 bg-[#F5B91B]/10 p-3">
                <TreePalm size={20} className="shrink-0 text-[#B87900]" />
                <span className="text-xs font-semibold text-[#10243A]">Our team will confirm availability and itinerary details.</span>
              </div>

              <form onSubmit={handleRequest} className="mb-4 space-y-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="safari-date" className="mb-1 ml-1 block text-[10px] font-bold text-[#10243A]">Select Date</label>
                    <input id="safari-date" type="date" name="date" value={formData.date} onChange={handleChange} required className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm focus:border-[#087443] focus:outline-none" />
                  </div>
                  <div>
                    <label htmlFor="safari-guests" className="mb-1 ml-1 block text-[10px] font-bold text-[#10243A]">Guests</label>
                    <div className="relative">
                      <select id="safari-guests" name="guests" value={formData.guests} onChange={handleChange} className="w-full appearance-none rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-3 text-sm focus:border-[#087443] focus:outline-none">
                        <option value="1 Person">1 Person</option><option value="2 People">2 People</option><option value="3 People">3 People</option><option value="4 People">4 People</option><option value="5+ People">5+ People</option>
                      </select>
                      <Users size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <input id="safari-name" required type="text" name="fullName" value={formData.fullName} onChange={handleChange} autoComplete="name" aria-label="Full Name" placeholder="Full Name *" className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm focus:border-[#087443] focus:outline-none" />
                  <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>
                <input id="safari-email" required type="email" name="email" value={formData.email} onChange={handleChange} autoComplete="email" aria-label="Email Address" placeholder="Email Address *" className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm focus:border-[#087443] focus:outline-none" />
                <div className="relative">
                  <input id="safari-phone" required type="tel" name="phone" value={formData.phone} onChange={handleChange} autoComplete="tel" aria-label="Phone / WhatsApp" placeholder="Phone / WhatsApp *" className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm focus:border-[#087443] focus:outline-none" />
                  <Phone size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>
                <div className="relative">
                  <input type="text" name="pickup" value={formData.pickup} onChange={handleChange} aria-label="Hotel / Pickup Location (optional)" placeholder="Hotel / Pickup Location (optional)" className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm focus:border-[#087443] focus:outline-none" />
                  <MapPin size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>
                <textarea aria-label="Special Requests (optional)" name="specialRequests" value={formData.specialRequests} onChange={handleChange} rows="2" placeholder="Special Requests (optional)" className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm focus:border-[#087443] focus:outline-none" />

                <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-white p-3 text-sm">
                  <span className="font-semibold text-gray-600">{total ? `Estimated total · ${guestCount} guests` : 'Total for 5+ guests'}</span>
                  <span className="font-bold text-[#087443]">{total ? `$${total.toLocaleString('en-US')}.00` : 'To be confirmed'}</span>
                </div>
                <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3.5 font-bold text-white shadow-lg transition hover:bg-[#1eb954]">
                  <CheckCircle2 size={20} /> Request Safari
                </button>
              </form>

            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-[1200px] px-4 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          {[
            { icon: <ShieldCheck size={28} />, title: 'Booking Enquiries', sub: 'Details confirmed by our team' },
            { icon: <Headset size={28} />, title: 'Local Support', sub: 'Help planning your trip' },
            { icon: <Gem size={28} />, title: 'Tailor-made Trips', sub: 'Ask us about your plans' },
            { icon: <TreePalm size={28} />, title: 'Tanzania', sub: 'Wildlife & landscapes' }
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <div className="text-[#087443]">{item.icon}</div>
              <div><h5 className="text-sm font-bold text-[#10243A]">{item.title}</h5><p className="text-xs text-gray-500">{item.sub}</p></div>
            </div>
          ))}
        </div>
      </div>

      <section className="mx-auto mb-16 mt-16 max-w-[1200px] px-4 md:px-8">
        <div className="mb-8 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#087443]">MORE SAFARI PACKAGES</span>
          <h2 className="mt-2 font-serif text-3xl font-bold text-[#10243A] md:text-4xl">Explore Other Safaris</h2>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {safariPackages.filter((item) => item.id !== safari.id).slice(0, 4).map((item) => (
            <Link key={item.id} to={`/safari/${item.id}`} className="group relative h-52 overflow-hidden rounded-2xl shadow-md transition hover:-translate-y-1 hover:shadow-xl">
              <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
                <div><h3 className="font-bold leading-tight text-white">{item.title}</h3><p className="mt-1 text-xs text-gray-200">{item.duration}</p></div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#087443] text-white group-hover:bg-[#F5B91B] group-hover:text-[#10243A]"><ArrowRight size={16} /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default SafariDetails;
