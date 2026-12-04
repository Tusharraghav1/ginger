import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Calendar } from 'lucide-react';
import Logo from './Logo';

const Navbar = ({ onOpenReservation }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Menu', path: '/menu' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B0A09]/95 backdrop-blur-md py-3 border-b border-white/10 shadow-md'
            : 'bg-gradient-to-b from-black/35 to-transparent py-4'
        }`}
      >
        <div className="w-full px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          {/* Brand Logo - Far Left */}
          <div className="flex-shrink-0">
            <Logo size="md" />
          </div>

          {/* Desktop Navigation Links - Centered */}
          <nav className="hidden lg:flex flex-1 items-center justify-center gap-8 xl:gap-10">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => window.scrollTo(0, 0)}
                className={({ isActive }) =>
                  `text-sm tracking-[0.18em] uppercase font-bold transition-colors duration-200 relative py-1 drop-shadow-sm ${
                    isActive
                      ? 'text-[#C8A45D]'
                      : 'text-white/95 hover:text-[#C8A45D]'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Right Action Button - Far Right */}
          <div className="hidden sm:flex items-center flex-shrink-0">
            <button
              onClick={onOpenReservation}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#B91C1C] hover:bg-[#991B1B] text-white text-sm font-bold tracking-wider uppercase px-6 py-2.5 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500/60"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Table</span>
            </button>
          </div>

          {/* Mobile Action & Hamburger Toggle */}
          <div className="flex sm:hidden items-center gap-2 flex-shrink-0">
            <button
              onClick={onOpenReservation}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#B91C1C] hover:bg-[#991B1B] text-white text-sm font-bold px-4 py-2 transition-colors"
            >
              Book Table
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#E6DDD0] hover:text-white focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 lg:hidden bg-[#0B0A09]/98 backdrop-blur-xl pt-24 px-6 flex flex-col justify-between pb-8 animate-in slide-in-from-top duration-300">
          <nav className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => window.scrollTo(0, 0)}
                className={({ isActive }) =>
                  `text-lg font-serif tracking-wider uppercase py-2 border-b border-white/10 ${
                    isActive ? 'text-[#C8A45D]' : 'text-[#E6DDD0]'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          <div className="pt-6 border-t border-white/10">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReservation();
              }}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#B91C1C] hover:bg-[#991B1B] text-white text-xs font-semibold uppercase tracking-wider py-3.5 transition-colors"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Table</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
