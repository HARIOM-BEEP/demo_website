import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white text-earth-muted pt-16 pb-8 border-t border-forest/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand & Social */}
          <div className="space-y-6">
            <Link to="/" className="text-3xl font-heading font-bold tracking-wider text-forest">
              AURA <span className="font-light italic">DINING</span>
            </Link>
            <p className="text-sm leading-relaxed text-earth-muted">
              Experience the pinnacle of fine dining where culinary artistry meets extraordinary ambiance.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="h-10 w-10 rounded-full border border-forest/20 flex items-center justify-center hover:bg-terracotta hover:text-white hover:border-terracotta transition-all duration-300">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a href="#" className="h-10 w-10 rounded-full border border-forest/20 flex items-center justify-center hover:bg-terracotta hover:text-white hover:border-terracotta transition-all duration-300">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="#" className="h-10 w-10 rounded-full border border-forest/20 flex items-center justify-center hover:bg-terracotta hover:text-white hover:border-terracotta transition-all duration-300">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-forest mb-6 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Menu', 'Gallery', 'Reviews', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className="text-earth-muted hover:text-terracotta transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-forest mb-6 uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm text-earth-muted">
                <MapPin className="h-5 w-5 text-terracotta flex-shrink-0 mt-0.5" />
                <span>123 Culinary Boulevard,<br />Metropolis, NY 10012</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-earth-muted">
                <Phone className="h-5 w-5 text-terracotta flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-earth-muted">
                <Mail className="h-5 w-5 text-terracotta flex-shrink-0" />
                <span>reservations@auradining.demo</span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-forest mb-6 uppercase tracking-wider">Opening Hours</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm text-earth-muted">
                <Clock className="h-5 w-5 text-terracotta flex-shrink-0 mt-0.5" />
                <div className="flex flex-col space-y-2">
                  <div className="flex justify-between w-full">
                    <span>Mon - Thu:</span>
                    <span className="text-forest font-medium">5:00 PM - 10:30 PM</span>
                  </div>
                  <div className="flex justify-between w-full">
                    <span>Fri - Sat:</span>
                    <span className="text-forest font-medium">5:00 PM - 11:30 PM</span>
                  </div>
                  <div className="flex justify-between w-full">
                    <span>Sunday:</span>
                    <span className="text-forest font-medium">4:00 PM - 10:00 PM</span>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="pt-8 border-t border-forest/10 flex flex-col items-center text-center space-y-4">
          <p className="text-xs text-earth-muted/80 uppercase tracking-widest bg-earth-bg px-4 py-2 rounded-sm border border-forest/10">
            Demo Website
          </p>
          <p className="text-sm text-earth-muted max-w-2xl mx-auto">
            This website is an independent design concept created solely for demonstration purposes. It is not the official website of any real restaurant. No data submitted through forms is stored or processed.
          </p>
          <p className="text-sm text-earth-muted/80">
            &copy; {new Date().getFullYear()} Aura Dining Demo. Designed for showcase.
          </p>
        </div>
      </div>
    </footer>
  );
}
