import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Menu', path: '/menu' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Reviews', path: '/reviews' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out',
          isScrolled
            ? 'bg-white/92 backdrop-blur-md shadow-[0_10px_30px_rgba(7,90,127,0.08)] py-4'
            : 'bg-transparent py-6'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              to="/"
              className={cn("text-2xl font-heading font-bold tracking-wide transition-colors", isScrolled ? "text-ocean-deep hover:text-terracotta" : "text-white hover:text-sand")}
            >
              THALASSA <span className="font-light italic">SANTORINI</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <div className="flex space-x-6">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    className={({ isActive }) =>
                      cn(
                        'text-sm uppercase tracking-widest font-medium transition-colors',
                        isActive ? (isScrolled ? 'text-terracotta' : 'text-white font-bold') : (isScrolled ? 'text-coast-muted hover:text-ocean-deep' : 'text-white/85 hover:text-white')
                      )
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}
              </div>
              <Link
                to="/contact#reservation"
                className="bg-terracotta hover:bg-terracotta-hover text-white px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide uppercase transition-all duration-300 transform hover:-translate-y-0.5 shadow-[0_10px_24px_rgba(197,102,66,0.25)]"
              >
                Reserve Table
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={cn("p-2 transition-colors", isScrolled ? "text-ocean-deep" : "text-white")}
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-coast-bg/95 backdrop-blur-xl pt-24 pb-8 px-4 flex flex-col md:hidden overflow-y-auto coastal-texture"
          >
            <div className="flex flex-col space-y-8 items-center flex-grow justify-center">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * idx }}
                >
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      cn(
                        'text-3xl font-heading tracking-widest transition-colors block text-center',
                        isActive ? 'text-terracotta' : 'text-coast-muted hover:text-ocean-deep'
                      )
                    }
                  >
                    {link.name}
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * navLinks.length }}
                className="w-full max-w-xs mt-8"
              >
                <Link
                  to="/contact#reservation"
                  className="block bg-terracotta text-white px-8 py-4 rounded-full text-lg font-bold tracking-widest uppercase w-full text-center shadow-lg"
                >
                  Reserve Table
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
