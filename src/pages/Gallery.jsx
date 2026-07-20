import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';

const galleryImages = [
  { id: 1, category: 'Interior', src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop', colSpan: 'col-span-1 md:col-span-2', rowSpan: 'row-span-2' },
  { id: 2, category: 'Food', src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1974&auto=format&fit=crop', colSpan: 'col-span-1', rowSpan: 'row-span-1' },
  { id: 3, category: 'Outdoor', src: 'https://images.unsplash.com/photo-1582295525547-28564038a834?q=80&w=2070&auto=format&fit=crop', colSpan: 'col-span-1', rowSpan: 'row-span-1' },
  { id: 4, category: 'Dining Area', src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop', colSpan: 'col-span-1 md:col-span-2', rowSpan: 'row-span-1' },
  { id: 5, category: 'Kitchen', src: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1977&auto=format&fit=crop', colSpan: 'col-span-1', rowSpan: 'row-span-1' },
  { id: 6, category: 'Food', src: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop', colSpan: 'col-span-1', rowSpan: 'row-span-1' },
  { id: 7, category: 'Interior', src: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=2070&auto=format&fit=crop', colSpan: 'col-span-1 md:col-span-3', rowSpan: 'row-span-2' },
];

export default function Gallery() {
  return (
    <div className="bg-dark-charcoal min-h-screen pt-32 pb-24">
      <Helmet>
        <title>Gallery | Aura Dining</title>
        <meta name="description" content="View our gallery featuring the luxurious interior, exquisite food photography, our bustling kitchen, and beautiful outdoor seating." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold tracking-widest uppercase text-sm font-semibold mb-4 block">Visual Experience</span>
            <h1 className="text-5xl md:text-6xl text-white mb-6">Our Gallery</h1>
          </motion.div>
        </div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[250px] gap-4">
          {galleryImages.map((image, idx) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative group overflow-hidden rounded-sm ${image.colSpan} ${image.rowSpan}`}
            >
              <img
                src={image.src}
                alt={image.category}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="text-white font-heading text-2xl uppercase tracking-widest border border-white/20 px-6 py-2 backdrop-blur-sm">
                  {image.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
