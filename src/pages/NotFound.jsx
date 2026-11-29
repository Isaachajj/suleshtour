import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h2 className="text-3xl font-bold text-emerald-900">Tour not found</h2>
      <p className="my-4 text-gray-600">Choose another Zanzibar tour to continue.</p>
      <Link to="/zanzibar-tours" className="inline-block rounded-full bg-emerald-800 px-6 py-3 font-semibold text-white">Browse tours</Link>
    </section>
  )
}
