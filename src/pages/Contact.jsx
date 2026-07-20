import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import ReservationForm from '../components/forms/ReservationForm';
import ContactForm from '../components/forms/ContactForm';

export default function Contact() {
  return (
    <div className="bg-dark-charcoal min-h-screen pt-32 pb-24">
      <Helmet>
        <title>Contact & Reservations | Aura Dining</title>
        <meta name="description" content="Book a table or get in touch with Aura Dining. Find our location, opening hours, and contact details." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold tracking-widest uppercase text-sm font-semibold mb-4 block">Get in Touch</span>
            <h1 className="text-5xl md:text-6xl text-white mb-6">Contact & Reservations</h1>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-24">
          
          {/* Contact Info Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-1 space-y-8"
          >
            <div className="glass-panel p-8 rounded-sm">
              <h3 className="text-xl text-white font-heading mb-6 border-b border-white/10 pb-4">Location</h3>
              <div className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                <div>
                  <p className="text-white font-semibold mb-1">Aura Dining</p>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    123 Culinary Boulevard,<br />
                    Metropolis, NY 10012<br />
                    United States
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-panel p-8 rounded-sm">
              <h3 className="text-xl text-white font-heading mb-6 border-b border-white/10 pb-4">Contact Info</h3>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <Phone className="w-6 h-6 text-gold flex-shrink-0" />
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Phone / WhatsApp</p>
                    <p className="text-white font-semibold">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Mail className="w-6 h-6 text-gold flex-shrink-0" />
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Email</p>
                    <p className="text-white font-semibold">reservations@auradining.demo</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-panel p-8 rounded-sm">
              <h3 className="text-xl text-white font-heading mb-6 border-b border-white/10 pb-4">Hours</h3>
              <div className="flex items-start space-x-4">
                <Clock className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                <div className="w-full space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Mon - Thu</span>
                    <span className="text-white font-semibold">5:00 PM - 10:30 PM</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Fri - Sat</span>
                    <span className="text-white font-semibold">5:00 PM - 11:30 PM</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Sunday</span>
                    <span className="text-white font-semibold">4:00 PM - 10:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Forms Area */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 space-y-12"
          >
            <div id="reservation">
              <ReservationForm />
            </div>
            <div id="message">
              <ContactForm />
            </div>
          </motion.div>

        </div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-sm overflow-hidden h-96 w-full glass-panel"
        >
          {/* Note: In a real app, use an actual Google Maps embed iframe. For demo, we use a placeholder image that looks like a map or a generic iframe */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1709148011110!5m2!1sen!2sus" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Restaurant Location Map"
            className="w-full h-full grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
          ></iframe>
        </motion.div>

      </div>
    </div>
  );
}
