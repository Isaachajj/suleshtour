import { useLayoutEffect } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import RequestQuote from './pages/RequestQuote.jsx'
import Destinations from './pages/Destinations.jsx'
import DestinationDetails from './pages/DestinationDetails.jsx'
import Packages from './pages/Packages.jsx'
import SafariDetails from './pages/SafariDetails.jsx'
import TourDetails from './pages/TourDetails.jsx'
import CardTour from './components/TourCard.jsx'
import FullDayTrips from './components/FullDayTrips.jsx'
import FullDayTripDetails from './pages/FullDayTripDetails.jsx'
import GlobalHeader from './components/GlobalHeader.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import PageHero from './components/PageHero.jsx'
import { homeHeroSlides } from './config/heroImages.js'
import './App.css'

const pages = {
  '/': { Component: Home, title: 'Discover Tanzania', subtitle: 'Wildlife, culture and island experiences planned by local experts.', image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=2000&auto=format&fit=crop', name: 'home' },
  '/about': { Component: About, title: 'About Sulesh Tours', subtitle: 'Local knowledge, personal service and memorable journeys.', image: 'https://images.unsplash.com/photo-1534177616072-ef7dc120449d?q=80&w=2000&auto=format&fit=crop', name: 'about' },
  '/contact': { Component: Contact, title: 'Get in Touch', subtitle: 'Tell us about the trip you would like to plan.', image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=2000&auto=format&fit=crop', name: 'contact' },
  '/request-quote': { Component: RequestQuote, title: 'Request a Custom Quote', subtitle: 'Tell us your travel preferences and request a personalized trip quote.', image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=2000&auto=format&fit=crop', name: 'request-quote' },
  '/quote': { Component: RequestQuote, title: 'Request a Custom Quote', subtitle: 'Tell us your travel preferences and request a personalized trip quote.', image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=2000&auto=format&fit=crop', name: 'request-quote' },
  '/destinations': { Component: Destinations, title: 'Zanzibar Destinations', subtitle: 'Seven island places to explore.', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2000&auto=format&fit=crop', name: 'destinations' },
  '/destination': { Component: Destinations, title: 'Zanzibar Destinations', subtitle: 'Seven island places to explore.', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2000&auto=format&fit=crop', name: 'destinations' },
  '/safaris': { Component: Packages, props: { showHero: false }, title: 'Tanzania Safari Packages', subtitle: 'Explore our Tanzania safari packages.', image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?q=80&w=2000&auto=format&fit=crop', name: 'safaris' },
  '/packages': { Component: Packages, props: { showHero: false }, title: 'Tanzania Safari Packages', subtitle: 'Explore our Tanzania safari packages.', image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=2000&auto=format&fit=crop', name: 'packages' },
  '/zanzibar-tours': { Component: CardTour, props: { showHero: false, showAll: true }, title: 'Zanzibar Tours', subtitle: 'Island culture, clear waters and unforgettable ocean adventures.', image: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=2000&auto=format&fit=crop', name: 'zanzibar-tours' },
  '/full-day-trips': { Component: FullDayTrips, props: { showViewAll: false }, title: 'Full-Day Zanzibar Trips', subtitle: 'Explore Zanzibar with a full day of island experiences.', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2000&auto=format&fit=crop', name: 'full-day-trips' },
  '/tour-details': { Component: TourDetails, title: 'Tour Details', subtitle: 'A closer look at your next Tanzania adventure.', image: 'https://images.unsplash.com/photo-1534177616072-ef7dc120449d?q=80&w=2000&auto=format&fit=crop', name: 'tour-details' },
}

export default function App() {
  const pathname = useLocation().pathname.replace(/\/$/, '') || '/'
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  if (pathname === '/card-tour') return <Navigate to="/zanzibar-tours" replace />
  const page = pathname.startsWith('/destination/')
    ? { Component: DestinationDetails, title: 'Zanzibar Destination', subtitle: 'Explore this island destination.', image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=2000&auto=format&fit=crop', name: 'destination-detail' }
    : pathname.startsWith('/safari/')
    ? { Component: SafariDetails, title: 'Safari Package Details', subtitle: 'Explore your Tanzania safari.', image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?q=80&w=2000&auto=format&fit=crop', name: 'safari-details' }
    : pathname.startsWith('/full-day-trip/')
    ? { Component: FullDayTripDetails, title: 'Full-Day Trip Details', subtitle: 'See what is included and plan your day in Zanzibar.', image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=2000&auto=format&fit=crop', name: 'full-day-trip-details' }
    : pages[pathname] || (pathname.startsWith('/tour/') ? pages['/tour-details'] : pages['/'])
  const Page = page.Component

  return (
    <>
      <GlobalHeader />
      {!['about', 'contact', 'request-quote', 'destinations', 'destination-detail'].includes(page.name) && (
        <PageHero
          title={page.title}
          subtitle={page.subtitle}
          image={page.image}
          slides={page.name === 'home' ? homeHeroSlides : undefined}
        />
      )}
      <main className="site-main" data-page={page.name}><Page key={pathname} {...page.props} /></main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
