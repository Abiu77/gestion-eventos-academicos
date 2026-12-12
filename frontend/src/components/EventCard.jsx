import { CalendarDays, MapPin } from 'lucide-react'

export default function EventCard({ event }) {
  return (
    <article className="bg-white rounded-xl shadow-sm border p-5 hover:shadow-md transition">
      <div className="flex justify-between items-start">
        <span className="text-xs font-semibold bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
          {event.category}
        </span>
        <CalendarDays className="text-blue-600" size={22} />
      </div>
      <h3 className="text-lg font-bold text-slate-800 mt-4">{event.title}</h3>
      <p className="text-sm text-slate-500 mt-2">{event.description}</p>
      <div className="flex items-center gap-2 text-sm text-slate-500 mt-4">
        <CalendarDays size={16} />{event.date}
      </div>
      <div className="flex items-center gap-2 text-sm text-slate-500 mt-2">
        <MapPin size={16} />{event.location}
      </div>
    </article>
  )
}
