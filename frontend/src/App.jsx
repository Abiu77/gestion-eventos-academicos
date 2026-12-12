import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Events from './pages/Events'
import CreateEvent from './pages/CreateEvent'
import Participants from './pages/Participants'
import Registrations from './pages/Registrations'

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex-1 min-w-0">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/eventos" element={<Events />} />
              <Route path="/crear-evento" element={<CreateEvent />} />
              <Route path="/participantes" element={<Participants />} />
              <Route path="/inscripciones" element={<Registrations />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  )
}
