import { useEffect, useState } from 'react';
import {
  ArrowRight, CheckCircle2, Clock, Mail, MapPin, MessageCircle,
  Phone, Send, Sparkles
} from 'lucide-react';

const WHATSAPP_NUMBER = '255655125014';
const BUSINESS_EMAIL = 'info@suleshtours.com';

const contactOptions = [
  { icon: <Phone size={21} />, label: 'Call or WhatsApp', value: '0655125014', href: 'https://wa.me/255655125014', detail: 'We are happy to help plan your trip.' },
  { icon: <Mail size={21} />, label: 'Send us an email', value: BUSINESS_EMAIL, href: `mailto:${BUSINESS_EMAIL}`, detail: 'Tell us what kind of experience you want.' },
  { icon: <MapPin size={21} />, label: 'Find us', value: 'Amani, Zanzibar, Tanzania', href: 'https://maps.google.com/?q=Amani+Zanzibar+Tanzania', detail: 'Local travel experts, based on the island.' }
];

const cardDirections = ['left', 'bottom', 'right'];

const ContactUs = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });

  useEffect(() => {
    const elements = document.querySelectorAll('[data-contact-reveal]');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('contact-revealed'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('contact-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const handleChange = (event) => setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = `Hello Sulesh Tours & Safaris!\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone || 'Not provided'}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <main className="contact-page overflow-hidden bg-[#F7F8F4] font-sans text-[#173B31]">
      <style>{`
        @keyframes contactRise { from { opacity: 0; transform: translateY(32px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes contactFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-9px); } }
        @keyframes contactGlow { 0%, 100% { opacity: .35; transform: scale(.96); } 50% { opacity: .7; transform: scale(1.04); } }
        @keyframes contactCopyIn { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }

        @keyframes contactFromLeft {
          0% { opacity: 1; transform: translateX(-115vw) rotate(-5deg) scale(.92); }
          72% { opacity: 1; transform: translateX(14px) rotate(.6deg) scale(1.005); }
          100% { opacity: 1; transform: translateX(0) rotate(0) scale(1); }
        }
        @keyframes contactFromRight {
          0% { opacity: 1; transform: translateX(115vw) rotate(5deg) scale(.92); }
          72% { opacity: 1; transform: translateX(-14px) rotate(-.6deg) scale(1.005); }
          100% { opacity: 1; transform: translateX(0) rotate(0) scale(1); }
        }
        @keyframes contactFromBottom {
          0% { opacity: 1; transform: translateY(110vh) scale(.92); }
          72% { opacity: 1; transform: translateY(-12px) scale(1.005); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }

        .contact-reveal { opacity: 0; }
        .contact-revealed { opacity: 1; animation: contactRise .9s cubic-bezier(.2,.7,.2,1) backwards; }
        .contact-revealed[data-from='left'] { animation: contactFromLeft 2s cubic-bezier(.16,.8,.25,1) backwards; }
        .contact-revealed[data-from='right'] { animation: contactFromRight 2.2s cubic-bezier(.16,.8,.25,1) backwards; }
        .contact-revealed[data-from='bottom'] { animation: contactFromBottom 1.9s cubic-bezier(.16,.8,.25,1) backwards; }
        .contact-revealed[data-delay='1'] { animation-delay: .1s; }
        .contact-revealed[data-delay='2'] { animation-delay: .7s; }
        .contact-revealed[data-delay='3'] { animation-delay: 1.3s; }
        .contact-revealed[data-delay='4'] { animation-delay: .25s; }

        .contact-card-float { animation: contactFloat 7s ease-in-out infinite; }
        .contact-hero-glow { animation: contactGlow 8s ease-in-out infinite; }
        .contact-conversation-copy > * { animation: contactCopyIn .7s cubic-bezier(.2,.7,.2,1) both; }
        .contact-conversation-copy > *:nth-child(2) { animation-delay: .1s; }
        .contact-conversation-copy > *:nth-child(3) { animation-delay: .2s; }
        .contact-conversation-card { transition: transform .45s ease, box-shadow .45s ease; }
        @media (hover: hover) { .contact-conversation-card:hover { transform: translateY(-5px); box-shadow: 0 30px 65px rgba(16,43,37,.28); } }
        @media (prefers-reduced-motion: reduce) {
          .contact-reveal, .contact-revealed, .contact-card-float, .contact-hero-glow, .contact-conversation-copy > * { opacity: 1 !important; transform: none !important; animation: none !important; transition: none !important; }
        }
      `}</style>

      <section className="relative isolate min-h-[540px] overflow-hidden bg-[#12382E] md:min-h-[600px]">
        <img src="/slider/conact.jpeg" alt="Contact Sulesh Tours and Safaris" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102B25]/95 via-[#102B25]/75 to-[#102B25]/20" />
        <div className="contact-hero-glow pointer-events-none absolute -right-20 top-12 -z-10 h-80 w-80 rounded-full bg-[#F5B91B]/20 blur-3xl" />
        <div className="mx-auto grid min-h-[540px] max-w-7xl items-center gap-12 px-6 py-16 md:min-h-[600px] md:grid-cols-12 md:px-10">
          <div className="md:col-span-8">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-[#FFD16A] backdrop-blur-md">
              <Sparkles size={15} /> Local team, here for you
            </div>
            <h1 className="max-w-4xl font-serif text-5xl font-bold leading-[1.04] text-white md:text-7xl">Let’s make your <span className="text-[#F5B91B]">Zanzibar story</span> happen.</h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/80 md:text-xl">Tell us what you have in mind. Our local team can help you find the right island tour, safari or custom trip.</p>
            <a href="#send-message" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#F5B91B] px-7 py-4 font-bold text-[#173B31] shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-white">
              Start planning <ArrowRight size={18} />
            </a>
          </div>
          <div className="hidden md:col-span-4 md:flex md:justify-end">
            <div className="contact-card-float max-w-[260px] rounded-[28px] border border-white/25 bg-white/10 p-6 text-white shadow-2xl backdrop-blur-lg">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F5B91B] text-[#173B31]"><MessageCircle size={27} /></div>
              <p className="text-xs font-bold uppercase tracking-[.18em] text-[#FFD16A]">Quick response</p>
              <p className="mt-2 font-serif text-2xl font-bold">Talk to a real local expert</p>
              <p className="mt-3 text-sm leading-6 text-white/75">Share your dates and interests. We’ll help you shape the trip.</p>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#F7F8F4] to-transparent" />
      </section>

      <section className="relative z-10 mx-auto -mt-2 grid max-w-7xl gap-4 px-5 pb-14 sm:grid-cols-2 md:px-10 lg:grid-cols-3">
        {contactOptions.map((item, index) => (
          <a key={item.label} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noreferrer' : undefined} data-contact-reveal data-from={cardDirections[index]} data-delay={index + 1} className="contact-reveal group rounded-2xl border border-[#173B31]/5 bg-white p-6 shadow-[0_14px_40px_rgba(23,59,49,.08)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_22px_50px_rgba(23,59,49,.15)]">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF2EC] text-[#087443] transition duration-500 group-hover:rotate-[-8deg] group-hover:bg-[#F5B91B]">{item.icon}</div>
            <p className="text-xs font-bold uppercase tracking-[.15em] text-gray-400">{item.label}</p>
            <h2 className="mt-1 break-words font-serif text-xl font-bold text-[#173B31]">{item.value}</h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">{item.detail}</p>
          </a>
        ))}
      </section>

      <section id="send-message" className="mx-auto grid max-w-7xl scroll-mt-10 items-stretch gap-8 px-5 pb-20 md:px-10 lg:grid-cols-12">
        <div data-contact-reveal data-from="left" data-delay="4" className="contact-reveal contact-conversation-card relative isolate flex min-h-[400px] flex-col justify-between overflow-hidden rounded-[28px] bg-[#173B31] p-8 text-white shadow-xl md:min-h-[620px] md:p-10 lg:col-span-6">
          <img src="/images/mnemba1.jpeg" alt="Mnemba Atoll waters" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-45" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#102B25] via-[#102B25]/60 to-[#102B25]/25" />
          <div className="contact-conversation-copy">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-[#FFD16A] backdrop-blur"><MapPin size={14} /> Amani, Zanzibar, Tanzania</span>
            <h2 className="mt-7 max-w-2xl font-serif text-4xl font-bold leading-tight md:text-5xl">A great journey starts with a conversation.</h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/85 md:text-base md:leading-8">Planning a Zanzibar escape, a Tanzania safari, or a little of both? Tell us what you enjoy, when you hope to travel, and anything you would like included. Our island-based team will listen, answer your questions, and help shape an experience around your pace and interests.</p>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/75 md:text-base md:leading-8">You can reach out even if your plans are still taking shape. We’ll talk through the options and guide you through the next steps, so you can feel confident as your trip comes together.</p>
          </div>
          <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md sm:flex-row sm:items-center sm:gap-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F5B91B] text-[#173B31]"><Clock size={21} /></div>
            <div><p className="text-base font-bold">We’re ready when you are</p><p className="mt-1 text-sm leading-6 text-white/75">Send your request any time. Share as much or as little as you know, and we’ll help you take it from there.</p></div>
          </div>
        </div>

        <div data-contact-reveal data-from="right" data-delay="4" className="contact-reveal rounded-[28px] border border-[#173B31]/5 bg-white p-6 shadow-[0_24px_70px_rgba(23,59,49,.12)] md:p-10 lg:col-span-6">
          <div className="mb-8">
            <span className="text-xs font-extrabold uppercase tracking-[.2em] text-[#A66B00]">We’d love to hear from you</span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-[#173B31] md:text-4xl">Send us a message</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-500">Fill in the details and your message will open in WhatsApp, ready for you to send to our team.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="contact-name" className="mb-2 block text-sm font-bold text-[#173B31]">Full name <span className="text-[#B87900]">*</span></label>
              <input id="contact-name" required name="name" value={formData.name} onChange={handleChange} type="text" autoComplete="name" placeholder="Your name" className="w-full rounded-xl border border-gray-200 bg-[#FAFBF9] px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#087443] focus:bg-white focus:ring-4 focus:ring-[#087443]/10" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-bold text-[#173B31]">Email <span className="text-[#B87900]">*</span></label>
                <input id="contact-email" required name="email" value={formData.email} onChange={handleChange} type="email" autoComplete="email" placeholder="you@example.com" className="w-full rounded-xl border border-gray-200 bg-[#FAFBF9] px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#087443] focus:bg-white focus:ring-4 focus:ring-[#087443]/10" />
              </div>
              <div>
                <label htmlFor="contact-phone" className="mb-2 block text-sm font-bold text-[#173B31]">Phone <span className="font-normal text-gray-400">(optional)</span></label>
                <input id="contact-phone" name="phone" value={formData.phone} onChange={handleChange} type="tel" autoComplete="tel" placeholder="+255..." className="w-full rounded-xl border border-gray-200 bg-[#FAFBF9] px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#087443] focus:bg-white focus:ring-4 focus:ring-[#087443]/10" />
              </div>
            </div>
            <div>
              <label htmlFor="contact-subject" className="mb-2 block text-sm font-bold text-[#173B31]">What can we help with?</label>
              <select id="contact-subject" name="subject" value={formData.subject} onChange={handleChange} className="w-full rounded-xl border border-gray-200 bg-[#FAFBF9] px-4 py-3.5 text-sm outline-none transition focus:border-[#087443] focus:bg-white focus:ring-4 focus:ring-[#087443]/10">
                <option>General Inquiry</option><option>Zanzibar Tours</option><option>Tanzania Safari</option><option>Custom Package</option>
              </select>
            </div>
            <div>
              <label htmlFor="contact-message" className="mb-2 block text-sm font-bold text-[#173B31]">Your message <span className="text-[#B87900]">*</span></label>
              <textarea id="contact-message" required name="message" value={formData.message} onChange={handleChange} rows="5" placeholder="Tell us where you’d like to go, when you’re travelling, or what you’d like help with..." className="w-full resize-y rounded-xl border border-gray-200 bg-[#FAFBF9] px-4 py-3.5 text-sm leading-6 outline-none transition placeholder:text-gray-400 focus:border-[#087443] focus:bg-white focus:ring-4 focus:ring-[#087443]/10" />
            </div>
            <button type="submit" className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#087443] px-6 py-4 font-bold text-white shadow-lg shadow-[#087443]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#F5B91B] hover:text-[#173B31]">
              Send via WhatsApp <Send size={17} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
            <p className="flex items-center justify-center gap-2 text-center text-xs text-gray-400"><CheckCircle2 size={14} className="text-[#087443]" /> Your message opens in WhatsApp for you to review and send.</p>
          </form>
        </div>
      </section>

      <section className="relative mt-12 h-[680px] overflow-hidden md:h-[760px]">
        <iframe title="Sulesh Tours location in Amani, Zanzibar, Tanzania" src="https://www.google.com/maps?q=Amani,Zanzibar,Tanzania&z=13&output=embed" width="100%" height="100%" style={{ border: 0 }} loading="lazy" allowFullScreen />
        <div className="absolute bottom-6 left-5 max-w-xs rounded-2xl bg-[#173B31]/95 p-5 text-white shadow-2xl backdrop-blur md:bottom-10 md:left-[8%]">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-[#FFD16A]">Come say hello</p>
          <h2 className="mt-2 font-serif text-2xl font-bold">Amani, Zanzibar, Tanzania</h2>
          <p className="mt-1 text-sm text-white/75">Zanzibar, Tanzania</p>
          <a href="https://maps.google.com/?q=Amani+Zanzibar+Tanzania" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#FFD16A] hover:text-white">Get directions <ArrowRight size={15} /></a>
        </div>
      </section>
    </main>
  );
};

export default ContactUs;
