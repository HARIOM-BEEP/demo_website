import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
  { id: 1, name: 'Sarah Jenkins', role: 'Local Guide', rating: 5, text: 'An absolutely phenomenal dining experience. The attention to detail in every dish is remarkable. The ambiance is perfect for a romantic anniversary dinner.', avatar: 'SJ' },
  { id: 2, name: 'Michael Robertson', role: 'Food Critic', rating: 5, text: 'The service was impeccable and the food was divine. Every course was a work of art. The sommelier\'s recommendations paired perfectly with our meals. Will definitely return.', avatar: 'MR' },
  { id: 3, name: 'Emily Chen', role: 'Regular Customer', rating: 5, text: 'I\'ve been coming here for years and it never disappoints. The seasonal menu changes keep things exciting. Their truffle risotto is to die for!', avatar: 'EC' },
  { id: 4, name: 'David Thompson', role: 'Event Planner', rating: 5, text: 'Hosted a corporate dinner here. The private dining room was elegant, and the staff handled everything flawlessly. Highly recommended for events.', avatar: 'DT' },
  { id: 5, name: 'Olivia Martinez', role: 'Local Guide', rating: 4, text: 'Beautiful interior and fantastic cocktails. The wait time was a bit long, but the food made up for it. The seafood platter is a must-try.', avatar: 'OM' },
  { id: 6, name: 'James Wilson', role: 'Food Enthusiast', rating: 5, text: 'From the moment you walk in, you are treated like royalty. The tasting menu is a culinary journey you don\'t want to miss.', avatar: 'JW' },
];

export default function Reviews() {
  return (
    <div className="bg-dark-charcoal min-h-screen pt-32 pb-24">
      <Helmet>
        <title>Reviews | Aura Dining</title>
        <meta name="description" content="Read what our guests have to say about their unforgettable dining experiences at Aura Dining." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold tracking-widest uppercase text-sm font-semibold mb-4 block">Guest Testimonials</span>
            <h1 className="text-5xl md:text-6xl text-white mb-6">Words of Appreciation</h1>
          </motion.div>
        </div>

        {/* Google Rating Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="glass-panel rounded-sm p-8 flex flex-col md:flex-row items-center justify-between mb-16"
        >
          <div className="flex items-center mb-6 md:mb-0">
            <div className="bg-white p-3 rounded-full mr-6">
              <svg viewBox="0 0 24 24" className="w-8 h-8">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
            </div>
            <div>
              <h3 className="text-2xl text-white font-heading">Excellent</h3>
              <div className="flex text-gold mt-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
            </div>
          </div>
          <div className="text-center md:text-right">
            <p className="text-4xl text-white font-heading mb-1">4.9<span className="text-xl text-gray-500">/5</span></p>
            <p className="text-sm text-gray-400">Based on 1,250+ reviews</p>
          </div>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel p-8 rounded-sm relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-white/5" />
              <div className="flex text-gold mb-6">
                {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-gray-300 italic mb-8 leading-relaxed text-sm">
                "{review.text}"
              </p>
              <div className="flex items-center mt-auto">
                <div className="w-12 h-12 bg-dark-charcoal border border-white/10 rounded-full flex items-center justify-center text-white font-bold mr-4 text-sm">
                  {review.avatar}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{review.name}</p>
                  <p className="text-gray-500 text-xs">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
