import { useEffect } from 'react';
import CardTour from '../components/TourCard';
import FullDayTrips from '../components/FullDayTrips';
import Packages from './Packages';
import WhyUs from '../components/WhyUs';
import GuestsSay from './GuestsSay';

import Destination from './Destinations';

import {
  Compass,
  Anchor,
  Palmtree,
  Camera,
  ShieldCheck,
} from 'lucide-react';

const HomePage = () => {
  useEffect(() => {
    const cards = document.querySelectorAll('.homepage-3d .home-pop-card');
    if (!('IntersectionObserver' in window)) {
      cards.forEach((card) => card.classList.add('home-pop-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('home-pop-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="homepage-3d flex min-h-screen w-full flex-col font-sans">


      {/* ================= QUICK FEATURES BAR ================= */}
      <section className="relative z-20 mx-auto w-full max-w-5xl px-6">
        <div className="home-pop-card flex flex-wrap items-center justify-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-[0_10px_40px_rgba(0,0,0,0.1)] md:gap-6">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-green-50 p-2 text-[#1b5e36]">
              <Compass size={24} />
            </div>
            <div>
              <h4 className="text-[14px] font-bold text-gray-800">Snorkeling</h4>
              <p className="text-[12px] text-gray-500">Adventures</p>
            </div>
          </div>

          <div className="hidden h-12 w-px bg-gray-200 md:block" />

          <div className="flex items-center gap-3">
            <Anchor size={26} className="text-[#1b5e36]" />
            <h4 className="text-[14px] font-bold text-gray-800">Dhow Cruises</h4>
          </div>

          <div className="hidden h-12 w-px bg-gray-200 md:block" />

          <div className="flex items-center gap-3">
            <Palmtree size={26} className="text-[#1b5e36]" />
            <h4 className="text-[14px] font-bold text-gray-800">Beautiful Beaches</h4>
          </div>

          <div className="hidden h-12 w-px bg-gray-200 md:block" />

          <div className="flex items-center gap-3">
            <Camera size={26} className="text-[#1b5e36]" />
            <h4 className="text-[14px] font-bold text-gray-800">Safari Experiences</h4>
          </div>

          <div className="hidden h-12 w-px bg-gray-200 md:block" />

          <div className="flex items-center gap-3">
            <ShieldCheck size={26} className="text-[#1b5e36]" />
            <h4 className="text-[14px] font-bold text-gray-800">Trusted &amp; Reliable</h4>
          </div>
        </div>
      </section>

      {/* Home page preview; full tour list lives on /zanzibar-tours. */}
      <CardTour showHero={false} showAll={false} />

      <FullDayTrips />

      {/* ================= SAFARI PACKAGES SECTION ================= */}
      <Packages showHero={false} showDestinations={false} />

      {/* ================= DESTINATION SECTION ================= */}
      <Destination showHero={false} />

      {/* ================= WHY US SECTION ================= */}
      <WhyUs />

      {/* ================= GUESTS SAY SECTION ================= */}
      <GuestsSay />

      <div className="h-20 bg-transparent" />

    </div>
  );
};

export default HomePage;
