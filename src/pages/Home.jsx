import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Clock, MapPin } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-dark-charcoal min-h-screen">
      <Helmet>
        <title>Aura Dining | Premium Fine Dining Experience</title>
        <meta name="description" content="Experience the pinnacle of culinary artistry at Aura Dining. Premium fine dining with exceptional ambiance and globally inspired cuisine." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop"
            alt="Luxury restaurant interior"
            className="w-full h-full object-cover opacity-40"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-charcoal via-dark-charcoal/50 to-transparent"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            <span className="text-gold tracking-[0.3em] uppercase text-xs md:text-sm font-semibold mb-6 block">A Culinary Masterpiece</span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-white mb-8 leading-[1.1]">
              Where Taste Meets <br />
              <span className="text-gradient italic">Elegance</span>
            </h1>
            <p className="text-gray-300 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light">
              Immerse yourself in a symphony of flavors crafted with passion, precision, and the finest ingredients from around the world.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link
                to="/contact#reservation"
                className="bg-gold hover:bg-gold-hover text-dark-charcoal px-8 py-4 rounded-sm text-sm font-bold tracking-widest uppercase transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto text-center shadow-[0_8px_30px_rgb(212,175,55,0.3)]"
              >
                Reserve Table
              </Link>
              <Link
                to="/menu"
                className="bg-transparent border border-white text-white hover:bg-white hover:text-dark-charcoal px-8 py-4 rounded-sm text-sm font-bold tracking-widest uppercase transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto text-center flex items-center justify-center"
              >
                View Menu <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold tracking-widest uppercase text-sm font-semibold mb-2 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl text-white mb-6">A Legacy of <br/>Culinary Excellence</h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              Founded on the belief that dining is more than just eating, it's an experience. At Aura Dining, we blend traditional techniques with modern innovation to create dishes that tantalize the senses and leave a lasting impression.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              Every ingredient is carefully sourced, every plate meticulously designed, and every moment curated to ensure your time with us is nothing short of extraordinary.
            </p>
            <Link to="/about" className="text-gold hover:text-white uppercase tracking-widest text-sm font-semibold inline-flex items-center transition-colors">
              Discover Our Journey <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=2070&auto=format&fit=crop"
              alt="Chef preparing a dish"
              className="w-full h-[600px] object-cover rounded-sm shadow-2xl"
              loading="lazy"
            />
            <div className="absolute -bottom-8 -left-8 bg-dark-gray p-8 border border-white/10 shadow-xl hidden md:block">
              <p className="text-4xl font-heading text-gold mb-1">15+</p>
              <p className="text-sm text-gray-400 uppercase tracking-widest">Years of<br/>Excellence</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-24 bg-dark-gray/50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-gold tracking-widest uppercase text-sm font-semibold mb-2 block">Chef's Special</span>
            <h2 className="text-4xl md:text-5xl text-white">Signature Creations</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Truffle Mushroom Risotto',
                desc: 'Arborio rice, wild mushrooms, black truffle shavings, aged parmesan.',
                price: '$32',
                image: 'https://images.unsplash.com/photo-1633337474564-1d94ecbc9cd9?q=80&w=2071&auto=format&fit=crop'
              },
              {
                name: 'Pan-Seared Scallops',
                desc: 'Hokkaido scallops, cauliflower purée, crispy pancetta, micro greens.',
                price: '$45',
                image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?q=80&w=2090&auto=format&fit=crop'
              },
              {
                name: 'Wagyu Beef Tenderloin',
                desc: 'Grade A5 Wagyu, potato fondant, glazed asparagus, red wine jus.',
                price: '$85',
                image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop'
              }
            ].map((dish, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className="group cursor-pointer"
              >
                <div className="overflow-hidden rounded-sm mb-6 relative">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <span className="text-white font-heading text-2xl">{dish.price}</span>
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-xl text-white font-heading mb-2">{dish.name}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{dish.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/menu" className="inline-block bg-transparent border border-gold text-gold hover:bg-gold hover:text-dark-charcoal px-8 py-3 rounded-sm text-sm font-semibold tracking-widest uppercase transition-all duration-300">
              Explore Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews Snapshot */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold tracking-widest uppercase text-sm font-semibold mb-2 block">Testimonials</span>
          <h2 className="text-4xl md:text-5xl text-white">Guest Experiences</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass-panel p-8 rounded-sm">
            <div className="flex text-gold mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
            </div>
            <p className="text-gray-300 italic mb-6 leading-relaxed">
              "An absolutely phenomenal dining experience. The attention to detail in every dish is remarkable. The ambiance is perfect for a romantic anniversary dinner. Highly recommend the Wagyu!"
            </p>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center text-white font-bold mr-4">
                SJ
              </div>
              <div>
                <p className="text-white font-semibold">Sarah Jenkins</p>
                <p className="text-gray-500 text-sm">Local Guide</p>
              </div>
            </div>
          </div>
          
          <div className="glass-panel p-8 rounded-sm">
            <div className="flex text-gold mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
            </div>
            <p className="text-gray-300 italic mb-6 leading-relaxed">
              "The service was impeccable and the food was divine. Every course was a work of art. The sommelier's recommendations paired perfectly with our meals. Will definitely return."
            </p>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center text-white font-bold mr-4">
                MR
              </div>
              <div>
                <p className="text-white font-semibold">Michael Robertson</p>
                <p className="text-gray-500 text-sm">Food Critic</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
