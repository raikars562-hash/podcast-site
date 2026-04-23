import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const navLinks = [
  { to: '/episodes', label: 'Episodes' },
  { to: '/guests', label: 'Guests' },
  { to: '/about', label: 'About' },
  { to: '/subscribe', label: 'Subscribe' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-ink/85 backdrop-blur-xl border-b border-border/70'
          : 'bg-transparent'
      }`}
    >
      <nav className="section-shell">
        <div className="flex items-center justify-between h-16 lg:h-[4.6rem]">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-acid rounded-lg flex items-center justify-center shadow-lg shadow-acid/20">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" fill="#0A0A0F" />
              </svg>
            </div>
            <span className="font-display text-[1.75rem] text-white tracking-[0.12em] group-hover:text-acid transition-colors">
              SIGNAL
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `px-4 py-2 text-sm font-medium tracking-wide transition-all rounded-lg ${
                    isActive
                      ? 'text-acid surface-card-soft border-acid/20'
                      : 'text-muted hover:text-light hover:bg-surface/60'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/subscribe"
              className="btn-primary px-4 py-2 text-sm"
            >
              Listen Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-muted hover:text-light transition-colors rounded-lg hover:bg-surface/60"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden pb-6 border-t border-border/70 pt-4 animate-fade-in">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `px-4 py-3 text-base font-medium tracking-wide rounded-lg transition-colors ${
                      isActive ? 'text-acid surface-card-soft border-acid/20' : 'text-muted hover:text-light hover:bg-surface/80'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/subscribe"
                className="btn-primary mt-3 text-base"
              >
                Listen Now
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
