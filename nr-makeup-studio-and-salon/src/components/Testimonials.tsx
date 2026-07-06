import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, ShieldCheck, Sparkles } from 'lucide-react';
import { REVIEWS, BUSINESS_INFO } from '../data';

export default function Testimonials() {
  const [filter, setFilter] = useState<'all' | 'bridal'>('all');

  const filteredReviews = filter === 'all'
    ? REVIEWS
    : REVIEWS.filter(r => r.isBridal);

  return (
    <section id="testimonials" className="py-24 bg-stone-900 text-stone-100 relative overflow-hidden">
      
      {/* Decorative Golden Ambient Backdrops */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold-500/10 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-blush-500/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold-400 block">
            Client Success Stories
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight leading-tight">
            Loved By Patna’s <br />
            <span className="text-shimmer-gold italic font-cormorant font-normal">Most Elegant Brides</span>
          </h2>
          <div className="h-[2px] w-16 bg-gold-400 mx-auto mt-3"></div>
          <p className="text-stone-400 font-sans text-sm sm:text-base font-light">
            Don’t just take our word for it. Discover genuine feedback from our gorgeous clients who trusted us with their bridal makeover, sangeet glamour, and personal beauty pampering.
          </p>
        </div>

        {/* Aggregate trust review row */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 mb-12 py-6 border-y border-stone-800 bg-stone-950/40 rounded-3xl p-6 max-w-3xl mx-auto">
          <div className="text-center md:text-left space-y-1">
            <div className="flex items-center justify-center md:justify-start gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <p className="font-serif text-2xl font-bold text-white">5.0 Out of 5 Stars</p>
            <p className="text-xs text-stone-400">Based on 510+ verified client ratings</p>
          </div>
          
          <div className="h-px md:h-12 w-24 md:w-px bg-stone-800" />

          <div className="text-center md:text-left space-y-1">
            <p className="text-3xl font-bold text-gold-400">100%</p>
            <p className="text-sm font-semibold text-white">All 5-Star Reviews</p>
            <p className="text-xs text-stone-400">No negative ratings in 5+ years of service</p>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <button
            onClick={() => setFilter('all')}
            className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
              filter === 'all'
                ? 'bg-gold-500 text-stone-950 shadow-lg'
                : 'bg-stone-800 text-stone-400 hover:text-white'
            }`}
          >
            All Reviews ({REVIEWS.length})
          </button>
          <button
            onClick={() => setFilter('bridal')}
            className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
              filter === 'bridal'
                ? 'bg-gold-500 text-stone-950 shadow-lg'
                : 'bg-stone-800 text-stone-400 hover:text-white'
            }`}
          >
            Bridal Specials
          </button>
        </div>

        {/* Testimonials Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredReviews.map((review, index) => (
              <motion.div
                layout
                key={review.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="relative p-8 sm:p-10 rounded-3xl bg-stone-900 border border-stone-800 hover:border-gold-500/30 shadow-xl flex flex-col justify-between space-y-6 group transition-all duration-300"
              >
                {/* Quote Icon watermark */}
                <div className="absolute top-6 right-8 text-stone-850 group-hover:text-gold-500/5 transition-colors">
                  <Quote className="w-14 h-14 stroke-[1.5]" />
                </div>

                <div className="space-y-4 relative z-10">
                  {/* Stars Rating */}
                  <div className="flex text-amber-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-stone-300 text-sm sm:text-base font-light leading-relaxed italic">
                    "{review.text}"
                  </p>
                </div>

                {/* Reviewer Meta Info */}
                <div className="flex items-center justify-between pt-6 border-t border-stone-800/80 relative z-10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center font-serif text-gold-400 font-bold border border-gold-500/20">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-white text-sm sm:text-base">{review.name}</h4>
                      <p className="text-[10px] sm:text-xs text-stone-500 font-sans">{review.date}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-stone-950 border border-stone-800 text-[9px] sm:text-[10px] font-bold text-gold-400 uppercase tracking-widest">
                      <ShieldCheck className="w-3 h-3 text-emerald-400" />
                      {review.service}
                    </span>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom trust link */}
        <div className="mt-12 text-center">
          <p className="text-xs text-stone-400 uppercase tracking-widest">
            * All reviews are verified on Google Business profile.
            <a
              href={BUSINESS_INFO.gmapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-400 hover:underline font-semibold ml-1.5 inline-flex items-center gap-1"
            >
              <span>View On Google Maps</span>
              <Sparkles className="w-3 h-3" />
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
