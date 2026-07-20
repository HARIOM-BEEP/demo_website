import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="bg-dark-charcoal min-h-screen pt-32 pb-24">
      <Helmet>
        <title>About Us | Aura Dining</title>
        <meta name="description" content="Discover the story behind Aura Dining, our executive chef, our commitment to fresh ingredients, and our dedication to a premium family dining experience." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold tracking-widest uppercase text-sm font-semibold mb-4 block">Our Heritage</span>
            <h1 className="text-5xl md:text-6xl text-white mb-6">The Aura Story</h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
              A journey of passion, flavors, and dedication to the culinary arts. We don't just serve food; we craft memories.
            </p>
          </motion.div>
        </div>

        {/* Section 1: Story & Experience */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=2070&auto=format&fit=crop"
              alt="Elegant dining room"
              className="w-full h-[500px] object-cover rounded-sm shadow-2xl"
              loading="lazy"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl text-white">An Unforgettable <br/> <span className="text-gold italic">Family Dining Experience</span></h2>
            <p className="text-gray-400 leading-relaxed">
              Established in 2008, Aura Dining began as a humble dream to bring world-class gastronomy to our local community. Over the years, we have evolved into a sanctuary for food lovers, a place where families gather to celebrate life's most precious moments.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Our interior is designed to exude warmth and luxury, providing the perfect backdrop for intimate dinners and grand celebrations alike. The soft amber lighting, plush seating, and ambient music create a truly immersive dining atmosphere.
            </p>
          </motion.div>
        </div>

        {/* Section 2: Chef */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32 flex-col-reverse lg:flex-row-reverse">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1977&auto=format&fit=crop"
              alt="Executive Chef"
              className="w-full h-[500px] object-cover rounded-sm shadow-2xl"
              loading="lazy"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <span className="text-gold tracking-widest uppercase text-sm font-semibold mb-2 block">Master of Flavors</span>
            <h2 className="text-3xl md:text-4xl text-white">Meet Chef Alessandro</h2>
            <p className="text-gray-400 leading-relaxed">
              With over two decades of culinary experience in Michelin-starred restaurants across Europe and Asia, Executive Chef Alessandro brings a wealth of knowledge and creativity to Aura Dining.
            </p>
            <p className="text-gray-400 leading-relaxed">
              "My philosophy is simple: respect the ingredients. Nature provides us with beautiful flavors; my job is merely to elevate them and present them in a way that sparks joy."
            </p>
            <div className="pt-4">
              <img src="https://upload.wikimedia.org/wikipedia/commons/f/f6/Signature_placeholder.svg" className="h-12 opacity-50 invert" alt="Chef signature" />
            </div>
          </motion.div>
        </div>

        {/* Section 3: Ingredients & Kitchen */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel p-10 rounded-sm"
          >
            <h3 className="text-2xl text-white font-heading mb-4">Farm-Fresh Ingredients</h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              We partner with local farmers, sustainable fisheries, and artisan producers to ensure that every ingredient entering our kitchen is of the highest quality. Freshness is the foundation of our exquisite menu.
            </p>
            <img
              src="https://images.unsplash.com/photo-1593504049359-74330189a345?q=80&w=2027&auto=format&fit=crop"
              alt="Fresh vegetables"
              className="w-full h-48 object-cover rounded-sm"
              loading="lazy"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-panel p-10 rounded-sm"
          >
            <h3 className="text-2xl text-white font-heading mb-4">Immaculate Hygiene</h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              Our state-of-the-art kitchen operates under the strictest hygiene standards. We believe that a clean workspace is essential not just for safety, but for the clarity of mind required for culinary perfection.
            </p>
            <img
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2070&auto=format&fit=crop"
              alt="Clean kitchen"
              className="w-full h-48 object-cover rounded-sm"
              loading="lazy"
            />
          </motion.div>
        </div>

      </div>
    </div>
  );
}
