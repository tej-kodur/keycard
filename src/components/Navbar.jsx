import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'

const NAV_LINKS = [
  { to: '/',               label: 'Home' },
  { to: '/about',          label: 'About' },
  { to: '/services',       label: 'Services' },
  { to: '/innovation',     label: 'Innovation' },
  { to: '/insights',       label: 'Insights' },
  { to: '/collaborations', label: 'Collaborate' },
  { to: '/careers',        label: 'Careers' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-navy shadow-lg' : 'bg-navy/95 backdrop-blur-sm'
      }`}
    >
      {/* Teal accent line */}
      <div className="h-0.5 bg-gradient-to-r from-teal to-cyan" />

      <nav className="section-container flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group" onClick={() => setOpen(false)}>
          {/* Logo mark placeholder */}
          <div className="w-8 h-8 rounded-lg bg-teal flex items-center justify-center flex-shrink-0 group-hover:bg-teal-dark transition-colors">
            <span className="font-display font-black text-white text-sm">K</span>
          </div>
          <div>
            <div className="font-display font-black text-cyan text-lg leading-none tracking-wide">KEYCORE</div>
            <div className="text-white/60 text-[10px] font-body leading-none tracking-wide hidden sm:block">
              Clinical Innovations Pvt Ltd
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `nav-link px-3 py-2 rounded-md text-sm transition-colors ${
                  isActive ? 'active text-cyan bg-white/5' : ''
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="ml-4 btn-primary text-sm !py-2 !px-5"
          >
            Partner With Us
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden text-white p-2 rounded-md hover:bg-white/10 transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-navy-dark border-t border-white/10">
          <div className="section-container py-4 flex flex-col gap-1">
            {NAV_LINKS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-lg font-body text-sm transition-colors ${
                    isActive
                      ? 'bg-teal/20 text-cyan font-semibold'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 btn-primary text-sm text-center justify-center"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
