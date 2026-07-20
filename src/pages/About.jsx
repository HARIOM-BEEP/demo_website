import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="bg-coast-bg min-h-screen pt-32 pb-24">
      <Helmet>
        <title>About | Thalassa Santorini</title>
        <meta name="description" content="Discover the Santorini-inspired story behind Thalassa, a luxury Mediterranean coastal restaurant." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-ocean tracking-widest uppercase text-sm font-semibold mb-4 block">Our Island Spirit</span>
            <h1 className="text-5xl md:text-7xl mb-6">A Santorini State of Mind</h1>
            <p className="text-coast-muted max-w-2xl mx-auto text-lg leading-relaxed">
              Thalassa was imagined as a whitewashed coastal escape, where Mediterranean cooking feels elegant, sunlit, and quietly celebratory.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-28">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <img src="https://images.unsplash.com/photo-1515443961218-a51367888e4b?q=80&w=2070&auto=format&fit=crop" alt="Coastal restaurant terrace" className="w-full h-[520px] object-cover rounded-[3rem] lux-shadow" loading="lazy" />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="space-y-6">
            <h2 className="text-4xl md:text-5xl">White arches, blue horizons, and food made for lingering.</h2>
            <p className="text-coast-muted leading-relaxed">
              Our dining room borrows from Cycladic architecture: curved plaster lines, textured whites, cool ocean blue, and warm terracotta accents. It is bright by day and candlelit by evening.
            </p>
            <p className="text-coast-muted leading-relaxed">
              The kitchen follows the same rhythm: whole fish, citrus, olive oil, herbs, grains, lamb, ripe vegetables, and wines built for salt air and long conversation.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-28">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="space-y-6 lg:order-1 order-2">
            <span className="text-terracotta tracking-widest uppercase text-sm font-semibold block">The Kitchen</span>
            <h2 className="text-4xl md:text-5xl">Meet Chef Eleni Markou</h2>
            <p className="text-coast-muted leading-relaxed">
              Chef Eleni brings a modern Greek sensibility to coastal luxury dining, balancing restraint with abundance: charcoal, lemon, herbs, sea salt, honey, and pristine produce.
            </p>
            <p className="text-coast-muted leading-relaxed italic">
              "A Mediterranean table should feel generous before the first dish arrives."
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="lg:order-2 order-1">
            <img src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1977&auto=format&fit=crop" alt="Chef plating Mediterranean food" className="w-full h-[520px] object-cover rounded-[3rem] lux-shadow" loading="lazy" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            ['Sea', 'Daily seafood, grilled simply and finished with herb oils and citrus.'],
            ['Stone', 'Curved white interiors, coastal texture, linen, ceramic, and warm candlelight.'],
            ['Grove', 'Olive oil, herbs, vegetables, grains, and garden-led plates with quiet luxury.'],
          ].map(([title, text], index) => (
            <motion.div key={title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.12 }} className="coastal-card rounded-[2rem] p-8">
              <h3 className="text-3xl mb-3">{title}</h3>
              <p className="text-coast-muted text-sm leading-relaxed">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
