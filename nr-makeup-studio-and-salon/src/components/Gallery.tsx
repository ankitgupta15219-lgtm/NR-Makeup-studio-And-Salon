import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ZoomIn, X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { GALLERY } from '../data';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'bridal' | 'makeup' | 'hair' | 'skin'>('all');
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: 'Show All' },
    { id: 'bridal', label: 'Bridal Makeovers' },
    { id: 'makeup', label: 'Glamour Makeup' },
    { id: 'hair', label: 'Hair Creations' },
    { id: 'skin', label: 'Skin Elixirs' },
  ] as const;

  const filteredGallery = activeCategory === 'all'
    ? GALLERY
    : GALLERY.filter(item => item.category === activeCategory);

  const openLightbox = (id: string) => {
    // Find index of the clicked item in the filtered array
    const idx = filteredGallery.findIndex(item => item.id === id);
    if (idx !== -1) {
      setSelectedImageIndex(idx);
    }
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
  };

  const showNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex + 1) % filteredGallery.length);
    }
  };

  const showPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex - 1 + filteredGallery.length) % filteredGallery.length);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-white relative overflow-hidden">
      
      {/* Background Decorative Sparkles */}
      <div className="absolute top-10 left-10 w-4 h-4 text-gold-200 animate-pulse" />
      <div className="absolute bottom-20 right-10 w-6 h-6 text-gold-300 animate-ping duration-[3000ms]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold-600">
            Visual Masterpieces
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-stone-900 tracking-tight leading-tight">
            NR Studio <span className="italic font-cormorant font-normal text-gold-500">Lookbook</span>
          </h2>
          <div className="h-[2px] w-16 bg-gold-500 mx-auto mt-3"></div>
          <p className="text-stone-500 font-sans text-sm sm:text-base font-light">
            Browse through our portfolio of authentic makeovers, elegant hair styling, and glowing skin treatments crafted directly for our ladies in Patna.
          </p>
        </div>

        {/* Gallery Categories */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                setSelectedImageIndex(null); // Reset lightbox tracking
              }}
              className={`px-4.5 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-300 border-b-2 ${
                activeCategory === cat.id
                  ? 'border-gold-500 text-stone-900 font-bold'
                  : 'border-transparent text-stone-400 hover:text-stone-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Image Grid with zoom-in effects */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group relative cursor-pointer aspect-square rounded-2xl overflow-hidden border border-stone-100 shadow-sm"
                onClick={() => openLightbox(item.id)}
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />

                {/* Elegant Black Overlay */}
                <div className="absolute inset-0 bg-stone-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6 z-10" />

                {/* Top Overlay Icons */}
                <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 delay-75">
                  <span className="p-3 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/20 flex items-center justify-center shadow-lg">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </div>

                {/* Bottom Title Overlay */}
                <div className="absolute bottom-6 left-6 right-6 z-20 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-300 delay-100 text-white">
                  <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-gold-300 tracking-widest mb-1.5">
                    <Sparkles className="w-3 h-3 fill-current" />
                    {item.category === 'bridal' ? 'Bridal look' : item.category === 'makeup' ? 'Makeup' : item.category === 'hair' ? 'Hair art' : 'Skin Glow'}
                  </span>
                  <h4 className="font-serif text-lg sm:text-xl font-semibold leading-tight">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-stone-300 uppercase tracking-widest font-medium mt-1 font-sans">
                    View full details
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Fancy Callout Frame */}
        <div className="mt-16 text-center max-w-xl mx-auto p-8 rounded-3xl bg-gradient-to-b from-stone-50 to-stone-100 border border-gold-200/40">
          <p className="font-serif text-lg italic text-stone-800">"Real Makeup for Real Women"</p>
          <p className="text-xs text-stone-400 uppercase tracking-wider font-semibold mt-2">
            Follow our Instagram to see daily updates &amp; live makeovers
          </p>
          <a
            href="https://instagram.com/nr_makeup_studio_salon"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-gold-600 hover:text-gold-700 font-bold tracking-widest uppercase mt-3.5"
          >
            <span>Instagram: @nr_makeup_studio_salon</span>
          </a>
        </div>

      </div>

      {/* Lightbox Modal Overlay */}
      <AnimatePresence>
        {selectedImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-stone-950/95 backdrop-blur-md flex flex-col justify-center items-center px-4"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-white border border-white/10 hover:bg-white/20 transition-all z-55"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Main Lightbox Frame */}
            <div className="relative max-w-4xl w-full aspect-square sm:aspect-video flex items-center justify-center p-2" onClick={(e) => e.stopPropagation()}>
              
              {/* Prev Button */}
              <button
                onClick={showPrev}
                className="absolute left-2 sm:-left-16 p-3 rounded-full bg-white/5 text-white border border-white/10 hover:bg-white/15 transition-all"
                aria-label="Previous Image"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>

              {/* Main Image View */}
              <motion.img
                key={selectedImageIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                src={filteredGallery[selectedImageIndex].image}
                alt={filteredGallery[selectedImageIndex].title}
                className="max-h-[75vh] max-w-full object-contain rounded-xl border border-white/10 shadow-2xl"
                referrerPolicy="no-referrer"
              />

              {/* Next Button */}
              <button
                onClick={showNext}
                className="absolute right-2 sm:-right-16 p-3 rounded-full bg-white/5 text-white border border-white/10 hover:bg-white/15 transition-all"
                aria-label="Next Image"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>

            {/* Image Details Caption */}
            <div className="text-center mt-6 text-white max-w-md px-4" onClick={(e) => e.stopPropagation()}>
              <span className="text-[10px] uppercase font-semibold text-gold-300 tracking-widest block mb-1">
                NR Makeup Lookbook • {activeCategory === 'all' ? 'All' : activeCategory}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold">
                {filteredGallery[selectedImageIndex].title}
              </h3>
              <p className="text-xs text-stone-400 mt-2">
                Image {selectedImageIndex + 1} of {filteredGallery.length} • Authentic NR Salon Clients
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
