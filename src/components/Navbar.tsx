import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { Menu, X, Palmtree } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();
  const location = useLocation();
  
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.95)']
  );
  
  const textColor = useTransform(
    scrollY,
    [0, 100],
    [location.pathname === '/' ? '#ffffff' : '#1e3a8a', '#1e3a8a']
  );

  const shadow = useTransform(
    scrollY,
    [0, 100],
    ['none', '0 4px 6px -1px rgb(0 0 0 / 0.1)']
  );

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Hotels', path: '/hotels' },
  ];

  const themeAccent = `var(--theme-accent, #3b82f6)`;

  return (
    <motion.nav
      style={{ backgroundColor, color: textColor, boxShadow: shadow }}
      className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300 backdrop-blur-sm pt-safe-top"
      id="navbar"
    >
      <div className="max-w-7xl mx-auto px-nav-safe">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2 group">
            <Palmtree className="w-8 h-8 group-hover:rotate-12 transition-transform" style={{ color: themeAccent }} />
            <span className="text-xl sm:text-2xl font-bold tracking-tight font-sans">
              WE LOVE <span style={{ color: themeAccent }}>ALBANIA</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-sm font-medium uppercase tracking-widest transition-colors hover:opacity-70"
                id={`nav-link-${link.name.toLowerCase()}`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              style={{ backgroundColor: themeAccent }}
              className="text-white px-6 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition-all transform hover:scale-105 shadow-md"
              id="nav-cta"
            >
              Contact
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 -mr-0.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-md transition-colors hover:bg-black/5 active:bg-black/10 touch-manipulation"
              id="mobile-menu-toggle"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white text-blue-900 border-t border-gray-100 pb-safe-bottom max-h-[min(70vh,calc(100dvh-5rem))] overflow-y-auto overscroll-contain"
          id="mobile-menu"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="block px-3 py-2 text-base font-medium hover:bg-blue-50 hover:text-blue-600 rounded-md"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="block px-3 py-2 text-base font-medium bg-blue-600 text-white rounded-md mt-4 text-center"
            >
              Book Your Trip
            </Link>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
