import React from 'react';
import { motion } from 'motion/react';
import { Phone, Calendar, MessageCircle, Star, Sparkles, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export default function Hero() {
  const handleScrollToBooking = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.querySelector('#booking');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(BUSINESS_INFO.whatsappMessage)}`;

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-stone-950 overflow-hidden pt-20"
    >
      {/* Background Image with Dark Vignette and Golden Glow */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1610444583737-a116f9ec92ff?auto=format&fit=crop&q=80&w=1920"
          alt="NR Makeup Studio Bridal Beauty"
          className="w-full h-full object-cover opacity-35 object-center scale-105 filter brightness-90 saturate-50"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-radial-gradient-to-b from-stone-950/20 via-stone-950/80 to-stone-950 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/70 to-transparent z-10" />
        
        {/* Subtle glowing orbs in the background */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-500/10 rounded-full filter blur-[120px] animate-pulse duration-[8000ms]" />
        <div className="absolute bottom-1/3 right-10 w-80 h-80 bg-rose-500/5 rounded-full filter blur-[100px] animate-pulse duration-[6000ms]" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left: Text & Call to Action */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Google Stars Rating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-stone-900/80 backdrop-blur-md border border-gold-500/30 text-gold-400 text-xs font-medium tracking-wide shadow-lg mx-auto lg:mx-0"
            >
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="font-semibold text-white">{BUSINESS_INFO.rating} Rating</span>
              <span className="text-stone-400">|</span>
              <span className="text-stone-300">{BUSINESS_INFO.reviewsCount} Five-Star Reviews</span>
            </motion.div>

            {/* Main Headline */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-white leading-tight"
              >
                Where Beauty <br className="hidden sm:inline" />
                Meets <span className="text-shimmer-gold italic font-cormorant font-normal">Royalty</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="font-sans text-stone-300 text-base sm:text-lg md:text-xl max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light"
              >
                Elevate your look with Patna's premier ladies salon &amp; bridal makeover studio. Experience world-class styling, luxury skin prep, and award-winning bridal elegance designed uniquely for you.
              </motion.p>
            </div>

            {/* Highlighted core info cards */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 pt-2"
            >
              <div className="p-3.5 rounded-xl bg-stone-900/40 border border-stone-800/60 backdrop-blur-sm text-center lg:text-left">
                <p className="text-2xl font-serif font-bold text-gold-400">510+</p>
                <p className="text-[11px] uppercase tracking-wider text-stone-400 font-medium mt-1">All 5-Star Reviews</p>
              </div>
              <div className="p-3.5 rounded-xl bg-stone-900/40 border border-stone-800/60 backdrop-blur-sm text-center lg:text-left">
                <p className="text-2xl font-serif font-bold text-gold-400">100%</p>
                <p className="text-[11px] uppercase tracking-wider text-stone-400 font-medium mt-1">Ladies Exclusively</p>
              </div>
              <div className="hidden sm:block p-3.5 rounded-xl bg-stone-900/40 border border-stone-800/60 backdrop-blur-sm text-center lg:text-left">
                <p className="text-2xl font-serif font-bold text-gold-400">Premium</p>
                <p className="text-[11px] uppercase tracking-wider text-stone-400 font-medium mt-1">International Brands</p>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
            >
              {/* Book Appointment */}
              <a
                href="#booking"
                onClick={handleScrollToBooking}
                className="flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 text-stone-950 font-bold tracking-wider text-xs uppercase shadow-xl hover:shadow-gold-500/20 hover:scale-[1.03] transition-all duration-300"
              >
                <Calendar className="w-4 h-4 text-stone-950 fill-current" />
                <span>Book Appointment</span>
              </a>

              {/* WhatsApp Button */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full sm:w-auto px-7 py-3.5 rounded-full bg-stone-900 border border-stone-800 text-stone-100 hover:text-white hover:bg-stone-800 text-xs font-semibold tracking-wider uppercase shadow-md transition-all duration-300"
              >
                <MessageCircle className="w-4 h-4 text-green-400 fill-current" />
                <span>WhatsApp Us</span>
              </a>

              {/* Call Now */}
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="flex items-center justify-center gap-2.5 w-full sm:w-auto px-7 py-3.5 rounded-full bg-stone-900/50 border border-white/10 text-stone-200 hover:text-white hover:border-gold-400 text-xs font-semibold tracking-wider uppercase shadow-md transition-all duration-300"
              >
                <Phone className="w-4 h-4 text-gold-400" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </motion.div>

            {/* Additional details list */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 pt-2 text-stone-400 text-xs"
            >
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-gold-400" /> Opp. V-Mart, Anisabad, Patna
              </span>
              <span className="hidden sm:inline text-stone-600">•</span>
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-gold-400" /> Over 510+ Five-Star Google Ratings
              </span>
            </motion.div>
          </div>

          {/* Hero Right: Premium Visual Showcase */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="relative w-72 sm:w-80 md:w-96 aspect-[3/4] rounded-2xl overflow-hidden border-2 border-gold-400/40 shadow-2xl p-2 bg-stone-950"
            >
              <div className="relative w-full h-full rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800"
                  alt="Patna Bridal Makeover NR Salon"
                  className="w-full h-full object-cover filter saturate-[0.85] contrast-[1.05]"
                  referrerPolicy="no-referrer"
                />
                
                {/* Glowing border outline */}
                <div className="absolute inset-0 border border-gold-400/20 rounded-xl pointer-events-none" />
                
                {/* Visual badge */}
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-xl bg-stone-950/80 backdrop-blur-md border border-gold-400/30 text-center">
                  <p className="font-serif text-sm text-gold-300 tracking-wide font-semibold uppercase">NR Bridal Artistry</p>
                  <p className="text-[10px] text-stone-300 font-sans mt-0.5">Customized Traditional, HD &amp; Airbrush Looks</p>
                </div>
              </div>

              {/* Floating gold element */}
              <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-gold-400 flex items-center justify-center text-stone-950 shadow-lg animate-bounce duration-[3000ms]">
                <Sparkles className="w-5 h-5 fill-current" />
              </div>
            </motion.div>
          </div>

        </div>
      </div>
      
      {/* Dynamic Wave-like Elegant Bottom Transition Overlay */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-20">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-12 text-stone-50 fill-current"
        >
          <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"></path>
        </svg>
      </div>
    </section>
  );
}
