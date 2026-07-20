import { Link } from 'react-router-dom';
import { Camera, Clock, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ocean-deep text-white pt-18 pb-8">
      <div className="absolute inset-x-0 top-0 h-20 rounded-b-[55%] bg-coast-bg"></div>
      <div className="absolute inset-0 opacity-20 coastal-texture"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="space-y-5">
            <Link to="/" className="text-3xl font-heading font-bold tracking-wide text-white">
              THALASSA <span className="font-light italic text-sand">SANTORINI</span>
            </Link>
            <p className="text-sm leading-relaxed text-white/72">
              A luxury Mediterranean coastal restaurant shaped by Aegean breezes, whitewashed calm, and fire-kissed seafood.
            </p>
            <div className="flex gap-3">
              {[Camera, Phone, Mail].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="h-10 w-10 rounded-full border border-white/25 flex items-center justify-center hover:bg-white hover:text-ocean-deep transition-all duration-300"
                  onClick={(e) => e.preventDefault()}
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-heading font-semibold text-sand mb-5 uppercase tracking-wider">Explore</h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Menu', 'Gallery', 'Reviews', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className="text-white/70 hover:text-sand transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-heading font-semibold text-sand mb-5 uppercase tracking-wider">Harbor</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-white/72">
                <MapPin className="h-5 w-5 text-terracotta flex-shrink-0 mt-0.5" />
                <span>18 Caldera Walk,<br />Seaside District, NY 10012</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/72">
                <Phone className="h-5 w-5 text-terracotta flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/72">
                <Mail className="h-5 w-5 text-terracotta flex-shrink-0" />
                <span>reserve@thalassa.demo</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-heading font-semibold text-sand mb-5 uppercase tracking-wider">Hours</h4>
            <div className="flex items-start gap-3 text-sm text-white/72">
              <Clock className="h-5 w-5 text-terracotta flex-shrink-0 mt-0.5" />
              <div className="space-y-2 w-full">
                <p className="flex justify-between gap-3"><span>Mon - Thu</span><span className="text-white">5:00 - 10:30</span></p>
                <p className="flex justify-between gap-3"><span>Fri - Sat</span><span className="text-white">5:00 - 11:30</span></p>
                <p className="flex justify-between gap-3"><span>Sunday</span><span className="text-white">4:00 - 10:00</span></p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/15 flex flex-col items-center text-center gap-3">
          <p className="text-xs text-white/80 uppercase tracking-widest bg-white/10 px-4 py-2 rounded-full border border-white/15">
            Demo Website
          </p>
          <p className="text-sm text-white/60 max-w-2xl">
            Independent restaurant design concept. Form submissions are demo-only and are not stored or processed.
          </p>
          <p className="text-sm text-white/50">&copy; {new Date().getFullYear()} Thalassa Santorini Demo.</p>
        </div>
      </div>
    </footer>
  );
}
