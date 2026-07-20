import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Leaf, Waves } from 'lucide-react';

const menuCategories = ['All', 'Mezze', 'Seafood', 'From The Grill', 'Garden', 'Desserts', 'Drinks'];

const menuItems = [
  { id: 1, category: 'Mezze', name: 'Whipped Feta & Honey', desc: 'Barrel-aged feta, thyme honey, sesame, warm pita.', price: '$16', isVeg: true, isPopular: true, image: 'https://images.unsplash.com/photo-1625944230945-1b7dd3b949ab?q=80&w=2070&auto=format&fit=crop' },
  { id: 2, category: 'Mezze', name: 'Santorini Tomato Fritters', desc: 'Sweet tomatoes, mint, capers, and lemon yogurt.', price: '$15', isVeg: true, isPopular: false, image: 'https://images.unsplash.com/photo-1546039907-7fa05f864c02?q=80&w=2069&auto=format&fit=crop' },
  { id: 3, category: 'Seafood', name: 'Lemon Sea Bass', desc: 'Whole grilled sea bass, oregano oil, fennel, charred lemon.', price: '$42', isVeg: false, isPopular: true, image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?q=80&w=2080&auto=format&fit=crop' },
  { id: 4, category: 'Seafood', name: 'Aegean Prawn Saganaki', desc: 'Prawns, tomato, ouzo, garlic, feta, and basil.', price: '$34', isVeg: false, isPopular: true, image: 'https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?q=80&w=2070&auto=format&fit=crop' },
  { id: 5, category: 'From The Grill', name: 'Lamb Souvlaki Royale', desc: 'Olive-wood grilled lamb, peppers, herb yogurt, flatbread.', price: '$38', isVeg: false, isPopular: true, image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?q=80&w=2080&auto=format&fit=crop' },
  { id: 6, category: 'From The Grill', name: 'Charred Octopus', desc: 'Smoked paprika, chickpea puree, parsley, and olive tapenade.', price: '$36', isVeg: false, isPopular: false, image: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?q=80&w=2070&auto=format&fit=crop' },
  { id: 7, category: 'Garden', name: 'Caldera Village Salad', desc: 'Cucumber, tomato, olives, feta, peppers, and oregano vinaigrette.', price: '$18', isVeg: true, isPopular: true, image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=2084&auto=format&fit=crop' },
  { id: 8, category: 'Garden', name: 'Olive Grove Risotto', desc: 'Lemon, zucchini, basil, olive oil, and aged kefalotyri.', price: '$26', isVeg: true, isPopular: false, image: 'https://images.unsplash.com/photo-1633337474564-1d94ecbc9cd9?q=80&w=2071&auto=format&fit=crop' },
  { id: 9, category: 'Desserts', name: 'Pistachio Baklava Sundae', desc: 'Honey pastry, vanilla cream, pistachio, sea-salt caramel.', price: '$13', isVeg: true, isPopular: true, image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=2070&auto=format&fit=crop' },
  { id: 10, category: 'Drinks', name: 'Aegean Spritz', desc: 'Citrus, fig leaf, sparkling wine, and a briny olive finish.', price: '$15', isVeg: true, isPopular: false, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=2070&auto=format&fit=crop' },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');
  const filteredItems = activeCategory === 'All' ? menuItems : menuItems.filter((item) => item.category === activeCategory);

  return (
    <div className="bg-coast-bg min-h-screen pt-32 pb-24 coastal-texture">
      <Helmet>
        <title>Menu | Thalassa Santorini</title>
        <meta name="description" content="Explore Mediterranean mezze, seafood, grilled specialties, desserts, and coastal cocktails at Thalassa Santorini." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-ocean tracking-widest uppercase text-sm font-semibold mb-4 inline-flex items-center gap-2"><Waves className="h-4 w-4" /> Aegean Menu</span>
            <h1 className="text-5xl md:text-7xl mb-6">Coastal Plates</h1>
            <p className="text-coast-muted max-w-2xl mx-auto">Bright mezze, sustainable seafood, olive-wood grills, and desserts kissed with honey and pistachio.</p>
          </motion.div>
        </div>

        <div className="flex overflow-x-auto whitespace-nowrap justify-start md:justify-center gap-3 mb-14 pb-4 scrollbar-hide px-2">
          {menuCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 flex-shrink-0 border ${
                activeCategory === category
                  ? 'bg-ocean text-white border-ocean shadow-[0_8px_20px_rgba(8,119,168,0.24)]'
                  : 'bg-white/75 text-coast-muted hover:bg-white hover:text-ocean-deep border-ocean/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div key={item.id} layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.3 }} className="coastal-card rounded-[2rem] overflow-hidden group flex flex-col h-full">
                <div className="relative h-56 overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                    {item.isPopular && <span className="bg-terracotta text-white text-xs font-bold px-3 py-1 rounded-full flex items-center shadow-md"><Flame className="w-3 h-3 mr-1" /> Popular</span>}
                    <span className={`text-xs font-bold px-3 py-1 rounded-full flex items-center shadow-md text-white ${item.isVeg ? 'bg-olive' : 'bg-ocean'}`}>
                      {item.isVeg ? <Leaf className="w-3 h-3 mr-1" /> : <Waves className="w-3 h-3 mr-1" />}
                      {item.isVeg ? 'Garden' : 'Sea'}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <h3 className="text-2xl">{item.name}</h3>
                    <span className="text-terracotta font-bold text-lg">{item.price}</span>
                  </div>
                  <p className="text-coast-muted text-sm leading-relaxed flex-grow">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
