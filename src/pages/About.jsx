import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Compass, Heart, MapPin, MessageCircle,
  ShieldCheck, Sparkles, Star, TreePalm, Users, Waves
} from 'lucide-react';

const WHATSAPP_NUMBER = '255655125014';

const cardDirections = ['left', 'bottom', 'right'];

const AboutUs = () => {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-about-reveal]');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('about-revealed'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('about-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const values = [
    { icon: <MapPin size={24} />, number: '01', title: 'Local knowledge', description: 'We know the island’s places, culture and rhythms, and help you experience Zanzibar with local insight.' },
    { icon: <Heart size={24} />, number: '02', title: 'Personal service', description: 'We listen to what matters to you and help shape a trip around your interests and travel plans.' },
    { icon: <ShieldCheck size={24} />, number: '03', title: 'Care at every step', description: 'From your first question to the day of your experience, our team is here to help.' }
  ];

  const experiences = [
    { icon: <Waves size={22} />, title: 'Ocean & island', text: 'Clear water, sandbanks and marine experiences.' },
    { icon: <Compass size={22} />, title: 'Culture & history', text: 'Stone Town streets, local traditions and spice heritage.' },
    { icon: <TreePalm size={22} />, title: 'Nature & wildlife', text: 'Forest walks, mangroves and wildlife encounters.' }
  ];

  return (
    <main className="about-page overflow-hidden bg-[#F7F8F4] font-sans text-[#173B31]">
      <style>{`
        @keyframes aboutReveal { from { opacity: 0; transform: translateY(32px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes aboutDrift { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }

        @keyframes aboutFromLeft {
          0% { opacity: 1; transform: translateX(-115vw) rotate(-5deg) scale(.92); }
          72% { opacity: 1; transform: translateX(14px) rotate(.6deg) scale(1.005); }
          100% { opacity: 1; transform: translateX(0) rotate(0) scale(1); }
        }
        @keyframes aboutFromRight {
          0% { opacity: 1; transform: translateX(115vw) rotate(5deg) scale(.92); }
          72% { opacity: 1; transform: translateX(-14px) rotate(-.6deg) scale(1.005); }
          100% { opacity: 1; transform: translateX(0) rotate(0) scale(1); }
        }
        @keyframes aboutFromBottom {
          0% { opacity: 1; transform: translateY(110vh) scale(.92); }
          72% { opacity: 1; transform: translateY(-12px) scale(1.005); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }

        .about-reveal { opacity: 0; }
        .about-revealed { opacity: 1; transform: none; animation: aboutReveal .85s cubic-bezier(.2,.7,.2,1) backwards; }
        .about-revealed[data-from='left'] { animation: aboutFromLeft 2s cubic-bezier(.16,.8,.25,1) backwards; }
        .about-revealed[data-from='right'] { animation: aboutFromRight 2.2s cubic-bezier(.16,.8,.25,1) backwards; }
        .about-revealed[data-from='bottom'] { animation: aboutFromBottom 1.9s cubic-bezier(.16,.8,.25,1) backwards; }
        .about-delay-1.about-revealed { animation-delay: .1s; }
        .about-delay-2.about-revealed { animation-delay: .7s; }
        .about-delay-3.about-revealed { animation-delay: 1.3s; }
        .about-delay-4.about-revealed { animation-delay: .25s; }

        .about-float { animation: aboutDrift 7s ease-in-out infinite; }
        .about-hero-badge { box-shadow: 0 18px 50px rgba(0,0,0,.18); }
        .about-grid-glow { background-image: radial-gradient(circle at 1px 1px, rgba(23,59,49,.10) 1px, transparent 0); background-size: 24px 24px; }
        .about-image-card::after { content: ''; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px rgba(255,255,255,.12); pointer-events: none; }
        @media (prefers-reduced-motion: reduce) { .about-reveal, .about-revealed, .about-float { opacity: 1 !important; transform: none !important; animation: none !important; transition: none !important; } }
      `}</style>

      <section className="relative isolate flex min-h-[520px] items-center overflow-hidden bg-[#102B25] md:min-h-[560px]">
        <img src="/slider/about.jpeg" alt="About Sulesh Tours and Safaris" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102B25]/95 via-[#102B25]/65 to-[#102B25]/10" />
        <div className="mx-auto w-full max-w-7xl px-6 py-20 md:px-10">
          <div className="max-w-3xl text-white" data-about-reveal>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full about-hero-badge border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-[#FFD16A] backdrop-blur-md"><Sparkles size={15} /> About Sulesh Tours &amp; Safaris</span>
            <h1 className="font-serif text-5xl font-bold leading-[1.04] md:text-7xl">We know this place. <span className="text-[#F5B91B]">Let us share it.</span></h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 md:text-xl">We are a local team helping visitors discover Zanzibar through island tours, culture, nature and warm personal service.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/zanzibar-tours" className="inline-flex items-center gap-2 rounded-full bg-[#F5B91B] px-6 py-3.5 font-bold text-[#173B31] shadow-xl transition hover:-translate-y-1 hover:bg-white">Explore our tours <ArrowRight size={17} /></Link>
              <Link to="/request-quote" className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/10 px-6 py-3.5 font-bold text-white backdrop-blur transition hover:bg-white hover:text-[#173B31]">Plan a custom trip</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="about-grid-glow mx-auto grid max-w-7xl gap-12 px-6 py-16 md:px-10 md:py-24 lg:grid-cols-12 lg:items-center">
        <div className="about-reveal about-delay-4 relative min-h-[430px] md:min-h-[520px] lg:col-span-6" data-about-reveal data-from="left">
          <div className="about-image-card absolute left-0 top-0 h-[76%] w-[78%] overflow-hidden rounded-[28px] shadow-[0_24px_60px_rgba(23,59,49,.2)]">
            <img src="/images/mnemba1.jpeg" alt="Mnemba Atoll in Zanzibar" className="h-full w-full object-cover transition duration-700 hover:scale-105" />
          </div>
          <div className="about-image-card absolute bottom-0 right-0 h-[56%] w-[58%] overflow-hidden rounded-[26px] border-[7px] border-[#F7F8F4] shadow-[0_22px_50px_rgba(23,59,49,.18)]">
            <img src="/images/town1.jpeg" alt="Historic Stone Town" className="h-full w-full object-cover transition duration-700 hover:scale-105" />
          </div>
          <div className="about-float absolute bottom-[43%] left-[48%] rounded-2xl border border-white/15 bg-[#173B31] px-5 py-4 text-white shadow-2xl md:left-[52%]">
            <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5B91B] text-[#173B31]"><TreePalm size={23} /></span><div><strong className="block text-base">Rooted in Zanzibar</strong><span className="text-xs text-white/70">Local people, local insight</span></div></div>
          </div>
        </div>

        <div className="about-reveal about-delay-4 lg:col-span-6" data-about-reveal data-from="right">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.22em] text-[#A66B00]"><Compass size={15} /> Our story</span>
          <h2 className="mt-4 font-serif text-4xl font-bold leading-tight text-[#173B31] md:text-5xl">Travel feels different when it’s shared by locals.</h2>
          <p className="mt-6 text-base leading-8 text-gray-600"><strong className="text-[#173B31]">Sulesh Tours &amp; Safaris</strong> was created from a love for Zanzibar and a desire to share its beauty with visitors from around the world.</p>
          <p className="mt-4 text-base leading-8 text-gray-600">From the history of Stone Town to the clear water around Mnemba, our team helps guests find experiences that fit their interests, dates and way of travelling.</p>
          <p className="mt-4 text-base leading-8 text-gray-600">We believe a memorable trip comes from thoughtful planning, friendly local guidance and genuine connections with the places you visit.</p>
          <div className="mt-8 flex items-center gap-3 border-t border-[#173B31]/10 pt-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF2EC] text-[#087443]"><Users size={23} /></div>
            <p className="max-w-md text-sm font-semibold leading-6 text-[#173B31]">A welcoming local team, ready to help you make the most of your time in Zanzibar.</p>
          </div>
        </div>
      </section>

      <section className="border-y border-[#173B31]/[.07] bg-white px-6 py-7 md:px-10 md:py-9">
        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-3">
          {[
            { icon: <MapPin size={20} />, title: 'Local knowledge', text: 'Island insight from a team who calls Zanzibar home' },
            { icon: <Compass size={20} />, title: 'Made for you', text: 'Experiences shaped around your interests and plans' },
            { icon: <Heart size={20} />, title: 'Here to help', text: 'Friendly support from your first question to trip day' }
          ].map((item, index) => (
            <div key={item.title} data-about-reveal data-from={cardDirections[index]} className={`about-reveal about-delay-${index + 1} flex items-center gap-4 rounded-2xl bg-[#F7F8F4] px-5 py-5 md:px-6`}>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#173B31] text-[#F5B91B]">{item.icon}</span>
              <div><h3 className="text-base font-bold text-[#173B31]">{item.title}</h3>
              <p className="mt-1 text-sm leading-6 text-gray-600">{item.text}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto mb-12 max-w-2xl text-center" data-about-reveal>
          <span className="text-xs font-extrabold uppercase tracking-[.22em] text-[#A66B00]">What guides us</span>
          <h2 className="mt-3 font-serif text-4xl font-bold text-[#173B31] md:text-5xl">A thoughtful way to travel</h2>
          <p className="mt-4 leading-7 text-gray-600">Our work is shaped by the people, places and experiences that make Zanzibar special.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {values.map((item, index) => (
            <article key={item.title} data-about-reveal data-from={cardDirections[index]} className={`about-reveal about-delay-${index + 1} group rounded-[24px] border border-[#173B31]/[.07] bg-white p-7 shadow-[0_12px_35px_rgba(23,59,49,.06)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_24px_50px_rgba(23,59,49,.13)] md:p-8`}>
              <div className="mb-8 flex items-center justify-between"><span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF2EC] text-[#087443] transition duration-500 group-hover:rotate-[-7deg] group-hover:bg-[#F5B91B]">{item.icon}</span><span className="font-serif text-3xl font-bold text-[#E5EAE5]">{item.number}</span></div>
              <h3 className="font-serif text-2xl font-bold text-[#173B31]">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#EEF3EE] px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end" data-about-reveal>
            <div><span className="text-xs font-extrabold uppercase tracking-[.22em] text-[#A66B00]">Discover with us</span><h2 className="mt-3 font-serif text-4xl font-bold text-[#173B31] md:text-5xl">Three sides of Zanzibar</h2></div>
            <p className="max-w-lg leading-7 text-gray-600">Choose the kind of experience that calls to you. We’ll help you find the right tour.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {experiences.map((item, index) => (
              <div key={item.title} data-about-reveal data-from={cardDirections[index]} className={`about-reveal about-delay-${index + 1} flex gap-4 rounded-2xl border border-white bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg`}>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#173B31] text-[#F5B91B]">{item.icon}</span>
                <div><h3 className="font-bold text-[#173B31]">{item.title}</h3><p className="mt-2 text-sm leading-6 text-gray-600">{item.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[#102B25] px-6 py-20 text-center md:px-10 md:py-28">
        <img src="/images/jozani1.jpeg" alt="Green mangrove forest in Zanzibar" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102B25]/95 via-[#102B25]/85 to-[#102B25]/75" />
        <div className="mx-auto max-w-3xl" data-about-reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-[#FFD16A] backdrop-blur"><Star size={14} /> Your island story starts here</span>
          <h2 className="mt-6 font-serif text-4xl font-bold leading-tight text-white md:text-6xl">Come experience Zanzibar with us.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/75 md:text-lg">Tell us what you would love to see and our local team will help you plan your next island experience.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/zanzibar-tours" className="inline-flex items-center gap-2 rounded-full bg-[#F5B91B] px-7 py-4 font-bold text-[#173B31] shadow-lg transition hover:-translate-y-1 hover:bg-white">Explore Zanzibar tours <ArrowRight size={17} /></Link>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/10 px-7 py-4 font-bold text-white backdrop-blur transition hover:bg-white hover:text-[#173B31]"><MessageCircle size={17} /> Talk to our team</a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutUs;