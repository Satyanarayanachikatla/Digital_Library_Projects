import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Resources', path: '/resources' },
  { label: 'Study Groups', path: '/study-groups' },
  { label: 'About', path: '/about' },
]

const linkBaseClasses =
  'px-3 py-2 text-sm font-medium rounded-full transition-colors duration-200'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const renderLink = (item) => (
    <NavLink
      key={item.path}
      to={item.path}
      className={({ isActive }) =>
        `${linkBaseClasses} ${
          isActive
            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-400/30'
            : 'text-slate-600 hover:bg-slate-100'
        }`
      }
      onClick={() => setIsOpen(false)}
    >
      {item.label}
    </NavLink>
  )

  return (
    <header className="border-b border-slate-200/60 bg-white/80 backdrop-blur-lg sticky top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link
          to="/"
          className="flex items-center gap-2 text-lg font-semibold text-indigo-900"
        >
          <div className="h-10 w-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-display">
            DL
          </div>
          Digital Library
        </Link>

        <nav className="hidden items-center gap-2 md:flex">{navItems.map(renderLink)}</nav>

        <button
          type="button"
          className="md:hidden rounded-lg border border-slate-200 p-2 text-slate-600"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          <span className="sr-only">Toggle navigation</span>
          <div className="space-y-1.5">
            <span className="block h-0.5 w-6 bg-current" />
            <span className="block h-0.5 w-6 bg-current" />
            <span className="block h-0.5 w-6 bg-current" />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="flex flex-col gap-2 border-t border-slate-100 px-4 pb-4 md:hidden"
          >
            {navItems.map(renderLink)}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar

