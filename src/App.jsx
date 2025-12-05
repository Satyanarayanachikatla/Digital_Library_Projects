import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Resources from './pages/Resources'
import StudyGroups from './pages/StudyGroups'
import About from './pages/About'

function App() {
  return (
    <div className="min-h-screen bg-transparent">
      <Navbar />
      <main className="pb-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/study-groups" element={<StudyGroups />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <footer className="border-t border-slate-100 bg-white/80 py-6 text-center text-xs text-slate-500">
        Made with React, Tailwind CSS, and Framer Motion — all data stays on your device.
      </footer>
    </div>
  )
}

export default App
