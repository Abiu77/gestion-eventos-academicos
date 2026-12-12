import { Bell, UserCircle } from 'lucide-react'

export default function Navbar() {
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-8">
      <h2 className="text-lg font-semibold text-slate-700">Sistema de Gestión Académica</h2>
      <div className="flex items-center gap-5">
        <button type="button" aria-label="Notificaciones" className="text-slate-500 hover:text-blue-600">
          <Bell size={22} />
        </button>
        <div className="flex items-center gap-2">
          <UserCircle size={30} className="text-blue-600" />
          <div>
            <p className="text-sm font-semibold">Administrador</p>
            <p className="text-xs text-slate-500">Panel de administración</p>
          </div>
        </div>
      </div>
    </header>
  )
}
