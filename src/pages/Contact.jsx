import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import ReservationForm from '../components/forms/ReservationForm';
import ContactForm from '../components/forms/ContactForm';

export default function Contact() {
  return (
    <div className="bg-coast-bg min-h-screen pt-32 pb-24 coastal-texture">
      <Helmet>
        <title>Contact & Reservations | Thalassa Santorini</title>
        <meta name="description" content="Book a table or contact Thalassa Santorini, a Mediterranean coastal restaurant." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-ocean tracking-widest uppercase text-sm font-semibold mb-4 block">Join Us By The Water</span>
            <h1 className="text-5xl md:text-7xl mb-6">Reservations</h1>
            <p className="text-coast-muted max-w-2xl mx-auto">Reserve a table for sunset dinner, coastal lunch, private celebrations, or a long evening of mezze and wine.</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-20">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="lg:col-span-1 space-y-6">
            {[
              ['Location', MapPin, ['Thalassa Santorini', '18 Caldera Walk', 'Seaside District, NY 10012']],
              ['Contact Info', Phone, ['+1 (555) 123-4567', 'reserve@thalassa.demo']],
              ['Hours', Clock, ['Mon - Thu  5:00 PM - 10:30 PM', 'Fri - Sat  5:00 PM - 11:30 PM', 'Sunday  4:00 PM - 10:00 PM']],
            ].map(([title, Icon, lines]) => (
              <div key={title} className="coastal-card p-8 rounded-[2rem]">
                <h3 className="text-2xl mb-5 border-b border-ocean/10 pb-4">{title}</h3>
                <div className="flex items-start gap-4">
                  <Icon className="w-6 h-6 text-terracotta flex-shrink-0 mt-1" />
                  <div className="text-sm leading-relaxed">
                    {lines.map((line) => <p key={line} className={line === lines[0] ? 'text-coast-text font-semibold' : 'text-coast-muted'}>{line}</p>)}
                  </div>
                </div>
              </div>
            ))}
            <div className="coastal-card p-8 rounded-[2rem] bg-ocean text-white">
              <Mail className="w-6 h-6 text-sand mb-4" />
              <h3 className="text-2xl text-white mb-2">Private Dining</h3>
              <p className="text-white/75 text-sm leading-relaxed">For celebrations and coastal tasting menus, send us a note and our events team will follow up.</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="lg:col-span-2 space-y-10">
            <div id="reservation"><ReservationForm /></div>
            <div id="message"><ContactForm /></div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="rounded-[2.5rem] overflow-hidden h-96 w-full glass-panel">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1709148011110!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Restaurant Location Map"
            className="w-full h-full opacity-90 saturate-75 hover:saturate-100 transition-all duration-500"
          ></iframe>
        </motion.div>
      </div>
    </div>
  );
}
