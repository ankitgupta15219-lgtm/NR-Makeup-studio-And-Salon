import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Check, Sparkles, Sliders } from 'lucide-react';
import { SERVICES } from '../data';
import { Service } from '../types';

export default function Services() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'makeup' | 'hair' | 'skin' | 'other'>('all');

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'makeup', label: 'Makeup Artistry' },
    { id: 'hair', label: 'Hair Care' },
    { id: 'skin', label: 'Facials & Skin' },
    { id: 'other', label: 'Essentials' },
  ] as const;

  const filteredServices = activeCategory === 'all'
    ? SERVICES
    : SERVICES.filter(s => s.category === activeCategory);

  const handleBookService = (serviceTitle: string) => {
    localStorage.setItem('selectedService', serviceTitle);
    window.dispatchEvent(new CustomEvent('serviceSelected', { detail: serviceTitle }));
    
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

  // Helper badge selector based on service
  const getBadgeText = (id: string) => {
    switch (id) {
      case 'bridal-makeup': return "Bride's Favorite";
      case 'party-makeup': return "Glow Special";
      case 'hair-spa': return "Most Relaxing";
      case 'hair-cut': return "Trendy Choice";
      case 'facial-skin-care': return "Top Rated";
      case 'saree-draping': return "Traditional Drape";
      default: return "Ladies Choice";
    }
  };

  return (
    <section id="services" className="py-24 bg-stone-50 relative overflow-hidden">
      
      {/* Decorative Orbs */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-gold-200/5 rounded-full filter blur-[100px]" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-blush-200/5 rounded-full filter blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold-600">
            Our Signature Treatments
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-stone-900 tracking-tight leading-tight">
            Indulge In Luxury Salon <br />
            &amp; <span className="italic font-cormorant font-normal text-gold-500">Bridal Packages</span>
          </h2>
          <div className="h-[2px] w-16 bg-gold-500 mx-auto mt-3"></div>
          <p className="text-stone-500 font-sans text-sm sm:text-base font-light">
            Each of our beauty rituals is carefully tailored to meet your unique needs, using premium formulas that restore skin vitality, design hair masterpieces, and craft unforgettable bridal transformations.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-stone-900 text-white shadow-md border border-stone-900'
                  : 'bg-white text-stone-600 hover:text-stone-900 border border-stone-200/60 shadow-sm'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => (
              <motion.div
                layout
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group flex flex-col h-full bg-white rounded-3xl overflow-hidden border border-stone-100 shadow-luxury hover:shadow-luxury-hover hover:border-gold-200/40 transition-all duration-500"
              >
                {/* Card Top: Image & Badge */}
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle vignette layer on image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/40 via-transparent to-transparent opacity-85" />
                  
                  {/* Category Pill */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3.5 py-1.5 rounded-full bg-stone-950/85 backdrop-blur-md border border-white/10 text-white text-[10px] uppercase font-bold tracking-widest">
                      {service.category === 'makeup' ? 'Makeup' : service.category === 'hair' ? 'Hair' : service.category === 'skin' ? 'Skin' : 'Essentials'}
                    </span>
                  </div>

                  {/* Highlights Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-gold-400 text-stone-950 text-[10px] font-bold uppercase tracking-wider shadow-sm">
                      <Sparkles className="w-2.5 h-2.5 fill-current" />
                      {getBadgeText(service.id)}
                    </span>
                  </div>

                  {/* Price overlay at bottom */}
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="text-xs uppercase tracking-widest font-bold text-gold-300 drop-shadow-md">PRICING</p>
                    <p className="text-base font-serif font-semibold drop-shadow-lg">{service.priceRange}</p>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow space-y-6">
                  
                  {/* Info Header */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 group-hover:text-gold-600 transition-colors">
                        {service.title}
                      </h3>
                      <div className="flex items-center gap-1 text-stone-400 font-sans text-xs flex-shrink-0">
                        <Clock className="w-3.5 h-3.5 text-gold-500" />
                        <span>{service.duration}</span>
                      </div>
                    </div>
                    <p className="text-stone-500 text-sm font-light leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Features / Included Checkbox Lists */}
                  <ul className="space-y-2 pt-2 border-t border-stone-50">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-stone-600">
                        <span className="p-0.5 rounded-full bg-gold-50 text-gold-600 mt-0.5">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                        <span className="font-light">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Booking Button */}
                  <button
                    onClick={() => handleBookService(service.title)}
                    className="w-full py-3.5 px-4 rounded-xl border border-gold-300/60 text-gold-700 hover:text-white hover:bg-gradient-to-r hover:from-gold-500 hover:to-gold-600 hover:border-gold-500 text-xs font-semibold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-md"
                  >
                    <span>Book This Service</span>
                  </button>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Small Callout Notice */}
        <div className="mt-12 text-center">
          <p className="text-xs text-stone-400 uppercase tracking-widest">
            * Custom luxury combo bridal booking &amp; door-step makeovers are available.{' '}
            <a href="#contact" className="text-gold-600 hover:underline font-semibold ml-1">Contact for custom quotes</a>
          </p>
        </div>

      </div>
    </section>
  );
}
