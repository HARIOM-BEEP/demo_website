import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const reviews = [
  { id: 1, name: 'Sarah Jenkins', role: 'Local Guide', rating: 5, text: 'The terrace feels straight out of Santorini. Bright, calm, and the sea bass was beautifully simple.', avatar: 'SJ' },
  { id: 2, name: 'Michael Robertson', role: 'Food Critic', rating: 5, text: 'Luxurious without feeling stiff. The mezze, prawns, and wine pairing were all balanced and memorable.', avatar: 'MR' },
  { id: 3, name: 'Emily Chen', role: 'Regular Guest', rating: 5, text: 'I came for the coastal design and stayed for the tomato fritters and pistachio dessert.', avatar: 'EC' },
  { id: 4, name: 'David Thompson', role: 'Event Planner', rating: 5, text: 'A polished private dinner venue. The curved white room, olive details, and service photographed beautifully.', avatar: 'DT' },
  { id: 5, name: 'Olivia Martinez', role: 'Local Guide', rating: 4, text: 'The Aegean spritz and seafood platter are worth booking for. The space is airy and romantic.', avatar: 'OM' },
  { id: 6, name: 'James Wilson', role: 'Food Enthusiast', rating: 5, text: 'Fresh, coastal, and elegant. It is rare for a restaurant to feel this transportive.', avatar: 'JW' },
];

export default function Reviews() {
  return (
    <div className="bg-coast-bg min-h-screen pt-32 pb-24">
      <Helmet>
        <title>Reviews | Thalassa Santorini</title>
        <meta name="description" content="Read guest reviews for Thalassa Santorini, a luxury Mediterranean coastal restaurant." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-ocean tracking-widest uppercase text-sm font-semibold mb-4 block">Guest Notes</span>
            <h1 className="text-5xl md:text-7xl mb-6">Sunlit Praise</h1>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="glass-panel rounded-[2.5rem] p-8 flex flex-col md:flex-row items-center justify-between mb-14">
          <div className="flex items-center mb-6 md:mb-0">
            <div className="bg-ocean text-white p-4 rounded-full mr-6">
              <Star className="w-8 h-8 fill-current" />
            </div>
            <div>
              <h3 className="text-3xl">Excellent</h3>
              <div className="flex text-terracotta mt-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
            </div>
          </div>
          <div className="text-center md:text-right">
            <p className="text-5xl font-heading text-ocean mb-1">4.9<span className="text-xl text-coast-muted">/5</span></p>
            <p className="text-sm text-coast-muted">Based on 1,250+ demo reviews</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div key={review.id} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.08 }} className="coastal-card p-8 rounded-[2rem] relative">
              <Quote className="absolute top-6 right-6 w-10 h-10 text-ocean/10" />
              <div className="flex text-terracotta mb-6">
                {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-coast-muted italic mb-8 leading-relaxed text-sm">"{review.text}"</p>
              <div className="flex items-center mt-auto">
                <div className="w-12 h-12 bg-ocean/10 border border-ocean/15 rounded-full flex items-center justify-center text-ocean-deep font-bold mr-4 text-sm">
                  {review.avatar}
                </div>
                <div>
                  <p className="text-coast-text font-semibold text-sm">{review.name}</p>
                  <p className="text-coast-muted text-xs">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
