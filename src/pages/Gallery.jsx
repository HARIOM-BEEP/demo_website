import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';

const galleryImages = [
  { id: 1, category: 'Terrace', src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop', colSpan: 'col-span-1 md:col-span-2', rowSpan: 'row-span-2' },
  { id: 2, category: 'Mezze', src: 'https://images.unsplash.com/photo-1546039907-7fa05f864c02?q=80&w=2069&auto=format&fit=crop', colSpan: 'col-span-1', rowSpan: 'row-span-1' },
  { id: 3, category: 'Seafood', src: 'https://images.unsplash.com/photo-1559847844-5315695dadae?q=80&w=2080&auto=format&fit=crop', colSpan: 'col-span-1', rowSpan: 'row-span-1' },
  { id: 4, category: 'Whitewashed Dining', src: 'https://images.unsplash.com/photo-1515443961218-a51367888e4b?q=80&w=2070&auto=format&fit=crop', colSpan: 'col-span-1 md:col-span-2', rowSpan: 'row-span-1' },
  { id: 5, category: 'Chef', src: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1977&auto=format&fit=crop', colSpan: 'col-span-1', rowSpan: 'row-span-1' },
  { id: 6, category: 'Spritz', src: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=2070&auto=format&fit=crop', colSpan: 'col-span-1', rowSpan: 'row-span-1' },
  { id: 7, category: 'Golden Hour', src: 'https://images.unsplash.com/photo-1533777324565-a040eb52fac1?q=80&w=2070&auto=format&fit=crop', colSpan: 'col-span-1 md:col-span-3', rowSpan: 'row-span-2' },
];

export default function Gallery() {
  return (
    <div className="bg-coast-bg min-h-screen pt-32 pb-24 coastal-texture">
      <Helmet>
        <title>Gallery | Thalassa Santorini</title>
        <meta name="description" content="Explore coastal restaurant imagery, Mediterranean food, whitewashed interiors, and Santorini-inspired dining moments." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-ocean tracking-widest uppercase text-sm font-semibold mb-4 block">Coastal Texture</span>
            <h1 className="text-5xl md:text-7xl mb-6">Gallery</h1>
            <p className="text-coast-muted max-w-2xl mx-auto">Ocean blues, white plaster curves, terracotta warmth, and Mediterranean plates built for the sun.</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[250px] gap-5">
          {galleryImages.map((image, idx) => (
            <motion.div key={image.id} initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.08 }} className={`relative group overflow-hidden rounded-[2rem] ${image.colSpan} ${image.rowSpan}`}>
              <img src={image.src} alt={image.category} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" loading="lazy" />
              <div className="absolute inset-0 bg-ocean-deep/45 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="text-white font-heading text-2xl uppercase tracking-widest border border-white/35 px-6 py-2 rounded-full backdrop-blur-sm">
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
