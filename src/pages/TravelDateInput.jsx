export default function TravelDateInput({ id, value, onDateChange }) {
  const today = new Date().toISOString().slice(0, 10)
  return (
    <input
      id={id}
      type="date"
      min={today}
      value={value}
      onChange={(event) => onDateChange(event.target.value)}
      className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm focus:border-[#087443] focus:outline-none"
    />
  )
}
