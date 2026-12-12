import { CalendarDays, Users, ClipboardList, TrendingUp } from 'lucide-react'
import EventCard from '../components/EventCard'

const events = [
  { id: 1, title: 'Congreso de Inteligencia Artificial', category: 'Tecnología', description: 'Conferencia sobre las nuevas tendencias de inteligencia artificial.', date: '15 de diciembre de 2026', location: 'Auditorio principal' },
  { id: 2, title: 'Taller de Desarrollo Web', category: 'Programación', description: 'Aprende los fundamentos del desarrollo de aplicaciones web.', date: '18 de diciembre de 2026', location: 'Laboratorio de informática' },
  { id: 3, title: 'Seminario de Innovación', category: 'Innovación', description: 'Espacio académico para compartir nuevas ideas y proyectos.', date: '20 de diciembre de 2026', location: 'Sala de conferencias' },
]

const statistics = [
  { title: 'Eventos registrados', value: '24', icon: CalendarDays, color: 'text-blue-600', bg: 'bg-blue-100' },
  { title: 'Participantes', value: '350', icon: Users, color: 'text-green-600', bg: 'bg-green-100' },
  { title: 'Inscripciones', value: '180', icon: ClipboardList, color: 'text-purple-600', bg: 'bg-purple-100' },
  { title: 'Eventos activos', value: '12', icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-100' },
]

export default function Dashboard() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
        <p className="text-slate-500 mt-1">Bienvenido al sistema de gestión de eventos académicos.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {statistics.map((item) => {
          const Icon = item.icon
          return (
            <div key={item.title} className="bg-white rounded-xl p-5 shadow-sm border flex items-center gap-4">
              <div className={`${item.bg} ${item.color} p-3 rounded-lg`}><Icon size={25} /></div>
              <div>
                <p className="text-sm text-slate-500">{item.title}</p>
                <h2 className="text-2xl font-bold text-slate-800">{item.value}</h2>
              </div>
            </div>
          )
        })}
      </div>
      <section className="mt-10">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-bold text-slate-800">Próximos eventos</h2>
          <span className="text-sm text-blue-600 font-medium">Eventos académicos</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {events.map((event) => <EventCard key={event.id} event={event} />)}
        </div>
      </section>
    </div>
  )
}
