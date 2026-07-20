import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, Flame } from 'lucide-react';

const menuCategories = ['All', 'Starters', 'Main Course', 'Indian', 'Chinese', 'Italian', 'South Indian', 'Desserts', 'Beverages'];

const menuItems = [
  { id: 1, category: 'Starters', name: 'Crispy Calamari', desc: 'Lightly dusted calamari served with lemon aioli.', price: '$14', isVeg: false, isPopular: true, image: 'https://images.unsplash.com/photo-1599487405705-8dc6f8274712?q=80&w=2070&auto=format&fit=crop' },
  { id: 2, category: 'Starters', name: 'Bruschetta al Pomodoro', desc: 'Grilled ciabatta rubbed with garlic and topped with tomatoes.', price: '$12', isVeg: true, isPopular: false, image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?q=80&w=2071&auto=format&fit=crop' },
  { id: 3, category: 'Main Course', name: 'Grilled Salmon', desc: 'Atlantic salmon fillet with roasted asparagus and lemon butter sauce.', price: '$28', isVeg: false, isPopular: true, image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=1974&auto=format&fit=crop' },
  { id: 4, category: 'Indian', name: 'Butter Chicken', desc: 'Tender chicken marinated in spices and yogurt, served in a creamy tomato sauce.', price: '$22', isVeg: false, isPopular: true, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=2070&auto=format&fit=crop' },
  { id: 5, category: 'Indian', name: 'Paneer Tikka Masala', desc: 'Grilled paneer cubes immersed in a rich spiced gravy.', price: '$18', isVeg: true, isPopular: false, image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=2157&auto=format&fit=crop' },
  { id: 6, category: 'Chinese', name: 'Kung Pao Chicken', desc: 'Spicy, stir-fried Chinese dish made with cubes of chicken, peanuts, vegetables.', price: '$19', isVeg: false, isPopular: false, image: 'https://plus.unsplash.com/premium_photo-1661600135899-2313685e1355?q=80&w=2070&auto=format&fit=crop' },
  { id: 7, category: 'Italian', name: 'Margherita Pizza', desc: 'Classic pizza with San Marzano tomatoes, mozzarella cheese, and fresh basil.', price: '$16', isVeg: true, isPopular: true, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=2069&auto=format&fit=crop' },
  { id: 8, category: 'South Indian', name: 'Masala Dosa', desc: 'Crispy rice and lentil crepe stuffed with spiced potato filling.', price: '$14', isVeg: true, isPopular: true, image: 'https://images.unsplash.com/photo-1610192773928-769492193b2a?q=80&w=2071&auto=format&fit=crop' },
  { id: 9, category: 'Desserts', name: 'Tiramisu', desc: 'Coffee-flavored Italian dessert with mascarpone cheese.', price: '$10', isVeg: true, isPopular: true, image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=1974&auto=format&fit=crop' },
  { id: 10, category: 'Beverages', name: 'Mango Lassi', desc: 'A refreshing blend of yogurt, water, spices and mango puree.', price: '$6', isVeg: true, isPopular: false, image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?q=80&w=1974&auto=format&fit=crop' },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <div className="bg-dark-charcoal min-h-screen pt-32 pb-24">
      <Helmet>
        <title>Menu | Aura Dining</title>
        <meta name="description" content="Explore our exquisite menu featuring Starters, Main Courses, Indian, Chinese, Italian cuisines, and delightful desserts." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold tracking-widest uppercase text-sm font-semibold mb-4 block">Culinary Delights</span>
            <h1 className="text-5xl md:text-6xl text-white mb-6">Our Menu</h1>
          </motion.div>
        </div>

        {/* Categories */}
        <div className="flex overflow-x-auto whitespace-nowrap justify-start md:justify-center gap-4 mb-16 pb-4 scrollbar-hide px-2">
          {menuCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold tracking-wider uppercase transition-all duration-300 flex-shrink-0 ${
                activeCategory === category
                  ? 'bg-gold text-dark-charcoal shadow-[0_4px_14px_0_rgba(212,175,55,0.39)]'
                  : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="glass-panel rounded-sm overflow-hidden group flex flex-col h-full"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                    {item.isPopular && (
                      <span className="bg-gold text-dark-charcoal text-xs font-bold px-3 py-1 rounded-full flex items-center shadow-md">
                        <Flame className="w-3 h-3 mr-1" /> Popular
                      </span>
                    )}
                    <span className={`text-xs font-bold px-3 py-1 rounded-full flex items-center shadow-md text-white ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`}>
                      {item.isVeg ? <Leaf className="w-3 h-3 mr-1" /> : <div className="w-2 h-2 rounded-full bg-white mr-1.5" />}
                      {item.isVeg ? 'Veg' : 'Non-Veg'}
                    </span>
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl text-white font-heading">{item.name}</h3>
                    <span className="text-gold font-bold text-lg">{item.price}</span>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed flex-grow">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </div>
  );
}
