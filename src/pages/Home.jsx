import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin, Shell, Sparkles, Star } from 'lucide-react';

const dishes = [
  {
    name: 'Aegean Seafood Platter',
    desc: 'Charred prawns, sea bass, mussels, lemon oil, and oregano from the islands.',
    price: '$48',
    image: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?q=80&w=2070&auto=format&fit=crop'
  },
  {
    name: 'Santorini Tomato Mezze',
    desc: 'Whipped feta, capers, basil, olive crumb, and sun-warmed tomato fritters.',
    price: '$22',
    image: 'https://images.unsplash.com/photo-1546039907-7fa05f864c02?q=80&w=2069&auto=format&fit=crop'
  },
  {
    name: 'Lamb Souvlaki Royale',
    desc: 'Olive-wood grilled lamb, herb yogurt, roasted peppers, and warm flatbread.',
    price: '$38',
    image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?q=80&w=2080&auto=format&fit=crop'
  }
];

export default function Home() {
  return (
    <div className="bg-coast-bg min-h-screen overflow-hidden">
      <Helmet>
        <title>Thalassa Santorini | Mediterranean Coastal Restaurant</title>
        <meta name="description" content="A Santorini-inspired luxury Mediterranean restaurant with coastal seafood, airy whitewashed dining, and Aegean hospitality." />
      </Helmet>

      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop"
            alt="Santorini-inspired ocean view"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ocean-deep/80 via-ocean/40 to-white/15"></div>
          <div className="absolute inset-x-0 bottom-0 h-44 bg-coast-bg rounded-t-[55%]"></div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-28 w-full"
        >
          <div className="max-w-3xl text-white">
            <span className="inline-flex items-center gap-2 text-sand tracking-[0.28em] uppercase text-xs md:text-sm font-semibold mb-6">
              <Shell className="h-4 w-4" /> Santorini Luxury Dining
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-8xl leading-[0.95] text-white mb-8">
              Thalassa <span className="block italic text-sand">Santorini</span>
            </h1>
            <p className="text-white/86 text-base sm:text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
              Whitewashed arches, ocean-blue evenings, olive oil, citrus, and flame-grilled Mediterranean plates served with caldera-side ease.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link to="/contact#reservation" className="bg-terracotta hover:bg-terracotta-hover text-white px-8 py-4 rounded-full text-sm font-bold tracking-widest uppercase transition-all duration-300 text-center shadow-[0_14px_34px_rgba(197,102,66,0.35)]">
                Reserve Table
              </Link>
              <Link to="/menu" className="bg-white/15 border border-white/60 text-white hover:bg-white hover:text-ocean-deep px-8 py-4 rounded-full text-sm font-bold tracking-widest uppercase transition-all duration-300 text-center inline-flex items-center justify-center">
                View Menu <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>

        <motion.div className="hidden lg:block absolute right-12 bottom-24 z-10 glass-panel rounded-[2rem] p-5 w-72 soft-float" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
          <img src="https://images.unsplash.com/photo-1559847844-5315695dadae?q=80&w=2080&auto=format&fit=crop" alt="Mediterranean seafood plate" className="h-44 w-full object-cover rounded-[1.5rem] mb-4" />
          <p className="text-sm uppercase tracking-widest text-ocean font-semibold">Tonight's Catch</p>
          <h3 className="text-2xl">Lemon-herb sea bass</h3>
        </motion.div>
      </section>

      <section className="relative -mt-10 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            ['Caldera Terrace', 'Open-air tables, white linen, and sunset-facing service.', MapPin],
            ['Daily Catch', 'Seafood arrives each morning from sustainable coastal markets.', Sparkles],
            ['Golden Hour', 'Aperitivo from 4 PM with spritzes, olives, and mezze.', Clock],
          ].map(([title, text, Icon], index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              className="coastal-card rounded-[1.75rem] p-7 soft-float-delay"
            >
              <Icon className="h-7 w-7 text-terracotta mb-4" />
              <h3 className="text-2xl mb-2">{title}</h3>
              <p className="text-coast-muted text-sm leading-relaxed">{text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="wave-section py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <span className="text-ocean tracking-widest uppercase text-sm font-semibold mb-3 block">Whitewashed & Wild</span>
            <h2 className="text-4xl md:text-6xl mb-6">Aegean calm, coastal fire, and olive grove warmth.</h2>
            <p className="text-coast-muted leading-relaxed mb-6">
              Thalassa Santorini blends luxury service with the breezy generosity of a Mediterranean table. Expect handmade breads, bright herbs, amphora-aged wines, and seafood finished over olive wood.
            </p>
            <Link to="/about" className="text-terracotta hover:text-ocean-deep uppercase tracking-widest text-sm font-semibold inline-flex items-center transition-colors">
              Discover The Story <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="relative">
            <img src="https://images.unsplash.com/photo-1515443961218-a51367888e4b?q=80&w=2070&auto=format&fit=crop" alt="Mediterranean terrace dining" className="w-full h-[560px] object-cover rounded-[3rem] lux-shadow" loading="lazy" />
            <div className="absolute -bottom-7 -left-2 md:-left-8 bg-white rounded-[2rem] p-7 shadow-xl border border-ocean/10">
              <p className="text-4xl font-heading text-ocean mb-1">18</p>
              <p className="text-xs text-coast-muted uppercase tracking-widest">Caldera-inspired<br />signature plates</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8 coastal-texture">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-terracotta tracking-widest uppercase text-sm font-semibold mb-3 block">Chef's Coastline</span>
            <h2 className="text-4xl md:text-6xl">Signature Mediterranean Plates</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {dishes.map((dish, idx) => (
              <motion.div key={dish.name} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.14 }} className="group coastal-card rounded-[2rem] overflow-hidden">
                <div className="overflow-hidden">
                  <img src={dish.image} alt={dish.name} className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                </div>
                <div className="p-7">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="text-2xl">{dish.name}</h3>
                    <span className="text-terracotta font-bold">{dish.price}</span>
                  </div>
                  <p className="text-coast-muted text-sm leading-relaxed">{dish.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto glass-panel rounded-[3rem] p-8 md:p-12 text-center">
          <div className="flex justify-center text-sand mb-5">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current stroke-terracotta text-terracotta" />)}
          </div>
          <p className="text-2xl md:text-4xl font-heading italic leading-tight mb-7">
            "It feels like stepping into a private Santorini terrace, except the food somehow steals the view."
          </p>
          <p className="text-coast-muted uppercase tracking-widest text-xs">Guest tasting note</p>
        </div>
      </section>
    </div>
  );
}
