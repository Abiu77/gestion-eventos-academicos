import { LayoutDashboard, CalendarDays, Users, ClipboardList, PlusCircle } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const menuItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Eventos', path: '/eventos', icon: CalendarDays },
  { name: 'Registrar evento', path: '/crear-evento', icon: PlusCircle },
  { name: 'Participantes', path: '/participantes', icon: Users },
  { name: 'Inscripciones', path: '/inscripciones', icon: ClipboardList },
]

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen shrink-0 bg-slate-900 text-white p-5">
      <h1 className="text-xl font-bold mb-10">UniEventos</h1>
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-lg transition ${
                  isActive ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'
                }`
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          )
        })}
      </nav>
    </aside>
  )
}
