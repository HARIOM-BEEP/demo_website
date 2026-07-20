import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-sand min-h-screen text-contrast">
      <Helmet>
        <title>Santorini Coastal | Mediterranean Dining</title>
        <meta name="description" content="Santorini-inspired coastal dining: fresh Mediterranean flavors, bright airy spaces, and sea-view ambiance." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden hero-wave">
        <img
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=2070&auto=format&fit=crop"
          alt="Santorini coastline"
          className="hero-image"
          loading="lazy"
        />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto hero-content">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            <span className="uppercase tracking-widest text-sm text-olive mb-4 block">Santorini-inspired Coastal Dining</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl mb-6 leading-tight text-gradient font-heading">
              Where the Aegean Sea <br /> Meets the Table
            </h1>
            <p className="text-muted text-base md:text-lg max-w-2xl mx-auto mb-8">
              Bright, fresh Mediterranean flavors served in an airy Santorini-inspired setting. Enjoy seasonal seafood, wood-fired vegetables, and warm hospitality overlooking ocean-blue horizons.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact#reservation" className="btn-primary w-full sm:w-auto text-center">
                Reserve Table
              </Link>
              <Link to="/menu" className="btn-outline w-full sm:w-auto text-center inline-flex items-center justify-center">
                View Menu <ArrowRight className="ml-2" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto curved-section bg-white-soft coastal-texture wave-divider">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <span className="uppercase tracking-widest text-sm text-olive mb-2 block">Our Story</span>
            <h2 className="text-3xl md:text-4xl font-heading text-contrast mb-4">Aegean Roots, Modern Plate</h2>
            <p className="text-muted leading-relaxed mb-4">
              Born from the spirit of Santorini — simple ingredients, honest cooking, and an emphasis on freshness. Every dish celebrates coastal produce and timeless Mediterranean technique.
            </p>
            <Link to="/about" className="text-olive uppercase tracking-widest text-sm font-semibold inline-flex items-center">
              Discover Our Journey <ArrowRight className="ml-2" />
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative">
            <div className="glass-panel overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1600&auto=format&fit=crop"
                alt="Chef preparing a Mediterranean dish"
                className="w-full h-[520px] object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="uppercase tracking-widest text-sm text-olive block mb-2">Chef's Special</span>
            <h2 className="text-3xl md:text-4xl font-heading text-contrast">Signature Mediterranean Plates</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Greek Village Salad',
                desc: 'Heirloom tomatoes, cucumber, olives, capers, feta, lemon-olive oil.',
                price: '$18',
                image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2070&auto=format&fit=crop'
              },
              {
                name: 'Charred Octopus',
                desc: 'Grilled octopus, fennel salad, citrus vinaigrette, olive oil.',
                price: '$28',
                image: 'https://images.unsplash.com/photo-1533777324565-a040eb52fac2?q=80&w=2070&auto=format&fit=crop'
              },
              {
                name: 'Slow-Roast Lamb Shoulder',
                desc: 'Herb-crusted lamb, lemon potatoes, roasted seasonal greens.',
                price: '$42',
                image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=2070&auto=format&fit=crop'
              }
            ].map((dish, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: idx * 0.15 }} className="group cursor-pointer">
                <div className="food-card mb-4 overflow-hidden relative">
                  <img src={dish.image} alt={dish.name} className="w-full h-72 object-cover transform group-hover:scale-105 transition-transform duration-600" loading="lazy" />
                  <div className="absolute inset-0 overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white font-heading text-2xl">{dish.price}</span>
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-heading text-contrast mb-1">{dish.name}</h3>
                  <p className="text-muted text-sm leading-relaxed">{dish.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/menu" className="inline-block btn-outline">
              Explore Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews Snapshot */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="uppercase tracking-widest text-sm text-olive mb-2 block">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-heading text-contrast">Guest Experiences</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass-panel p-6">
            <div className="flex text-olive mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
            </div>
            <p className="text-muted italic mb-6 leading-relaxed">"A beautiful evening — exceptional seafood and the view is unforgettable. The ambiance transports you to the islands."</p>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-olive-green rounded-full flex items-center justify-center text-white font-bold mr-4">SJ</div>
              <div>
                <p className="text-contrast font-semibold">Sofia K.</p>
                <p className="text-muted text-sm">Local Guide</p>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6">
            <div className="flex text-olive mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
            </div>
            <p className="text-muted italic mb-6 leading-relaxed">"The flavors were bright and balanced, with a warm, welcoming service. A true coastal gem."</p>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-olive-green rounded-full flex items-center justify-center text-white font-bold mr-4">MR</div>
              <div>
                <p className="text-contrast font-semibold">Mark R.</p>
                <p className="text-muted text-sm">Food Critic</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
