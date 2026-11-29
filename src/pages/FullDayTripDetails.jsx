import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, MapPin, Star } from 'lucide-react'
import { fullDayTripsData } from '../config/fullDayTripsData.js'

export default function FullDayTripDetails() {
  const { id } = useParams()
  const trip = fullDayTripsData.find((item) => item.id === id)

  if (!trip) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-[#10243A]">Trip not found</h2>
        <p className="my-4 text-gray-600">Choose one of our available full-day trips.</p>
        <Link to="/full-day-trips" className="inline-flex items-center gap-2 rounded-full bg-[#087443] px-6 py-3 font-bold text-white">Browse trips <ArrowRight size={18} /></Link>
      </section>
    )
  }

  return (
    <article className="mx-auto max-w-6xl px-4 py-10 md:px-8 md:py-16">
      <Link to="/full-day-trips" className="mb-6 inline-flex items-center gap-2 font-semibold text-[#087443] hover:underline"><ArrowLeft size={18} /> All Full-Day Trips</Link>
      <div className="grid overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-2">
        <img src={trip.image} alt={trip.title} className="h-72 w-full object-cover sm:h-96 lg:h-full lg:min-h-[520px]" />
        <div className="p-6 sm:p-9 lg:p-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-sm font-bold text-emerald-800"><Star size={15} fill="currentColor" /> {trip.badge}</span>
          <h1 className="my-5 text-3xl font-bold leading-tight text-[#10243A] sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>{trip.title}</h1>
          <div className="mb-5 flex flex-wrap gap-4 text-sm text-gray-600">
            <span className="inline-flex items-center gap-2"><Clock size={17} /> {trip.duration}</span>
            <span className="inline-flex items-center gap-2"><MapPin size={17} /> {trip.location}</span>
            <span className="inline-flex items-center gap-2"><Star size={17} className="text-amber-500" fill="currentColor" /> {trip.rating} ({trip.reviews} reviews)</span>
          </div>
          <p className="leading-7 text-gray-600">{trip.description}</p>
          <div className="my-7 rounded-2xl bg-[#f5f8f4] p-5">
            <p className="text-sm text-gray-500">Starting from</p>
            <p className="mt-1 text-4xl font-extrabold text-[#087443]">${trip.price}<span className="ml-2 text-sm font-medium text-gray-500">/ person</span></p>
          </div>
          <h2 className="mb-4 text-lg font-bold text-[#10243A]">Trip highlights</h2>
          <ul className="mb-8 grid gap-3 sm:grid-cols-2">
            {trip.features.map((feature) => <li key={feature.label} className="flex items-center gap-2 text-sm text-gray-700"><CheckCircle2 size={18} className="shrink-0 text-[#087443]" />{feature.label}</li>)}
          </ul>
          <a href={`https://wa.me/255655125014?text=${encodeURIComponent(`Hello, I would like to book ${trip.title}.`)}`} target="_blank" rel="noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#087443] px-6 py-4 font-bold text-white transition hover:bg-emerald-900 sm:w-auto">Ask about this trip <ArrowRight size={18} /></a>
        </div>
      </div>
    </article>
  )
}
