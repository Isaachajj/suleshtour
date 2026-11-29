import { Link } from 'react-router-dom'

export default function FullPackage() {
  return (
    <section className="mx-auto my-20 max-w-6xl px-6 text-center">
      <p className="font-bold tracking-[3px] text-emerald-700">TAILOR-MADE JOURNEYS</p>
      <h2 className="my-4 text-3xl font-bold md:text-5xl">A Tanzania trip made for you</h2>
      <p className="mx-auto mb-8 max-w-2xl text-gray-600">Combine wildlife, mountain scenery and Zanzibar beach time in one seamless holiday.</p>
      <Link to="/contact" className="inline-block rounded-full bg-emerald-800 px-8 py-3 font-bold text-white">Plan Your Trip</Link>
    </section>
  )
}
