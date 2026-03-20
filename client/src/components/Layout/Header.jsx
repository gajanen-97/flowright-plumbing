import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { businessInfo } from '../../data/mockData'

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'Services' },
  { to: '/emergency', label: 'Emergency', isEmergency: true },
  { to: '/service-area', label: 'Check Your Area' },
  { to: '/contact', label: 'Get a Quote' },
  { to: '/about', label: 'About' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <header className="bg-primary shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-2xl">🔧</span>
            <div>
              <span className="text-white font-extrabold text-lg leading-tight block">FlowRight</span>
              <span className="text-cta text-xs font-semibold leading-tight block">PLUMBING</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label, end, isEmergency }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  isEmergency
                    ? `px-3 py-2 rounded-md text-sm font-bold transition-colors ${
                        isActive
                          ? 'bg-red-600 text-white'
                          : 'bg-red-600/80 text-white hover:bg-red-600'
                      }`
                    : to === '/contact'
                    ? `px-4 py-2 rounded-md text-sm font-bold transition-colors ${
                        isActive
                          ? 'bg-cta text-white'
                          : 'bg-cta text-white hover:bg-cta-dark'
                      }`
                    : `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        isActive
                          ? 'text-white border-b-2 border-cta'
                          : 'text-gray-300 hover:text-white'
                      }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile: phone + hamburger */}
          <div className="flex items-center gap-3 md:hidden">
            <a
              href={businessInfo.phoneHref}
              className="bg-cta text-white text-sm font-bold px-3 py-1.5 rounded-md"
            >
              📞 Call Now
            </a>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="text-gray-300 hover:text-white p-1"
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-primary-dark border-t border-primary-light">
          <nav className="px-4 py-3 flex flex-col gap-1">
            {navLinks.map(({ to, label, end, isEmergency }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  isEmergency
                    ? `block px-4 py-3 rounded-md text-sm font-bold bg-red-600 text-white`
                    : to === '/contact'
                    ? `block px-4 py-3 rounded-md text-sm font-bold bg-cta text-white text-center mt-2`
                    : `block px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                        isActive ? 'bg-primary-light text-white' : 'text-gray-300 hover:bg-primary-light hover:text-white'
                      }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
