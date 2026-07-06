import { motion } from 'motion/react';
import { Star, Award, Heart, Sparkles, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export default function About() {
  const highlights = [
    {
      title: "Exclusively Ladies",
      desc: "A fully safe, private, and relaxing sanctuary designed solely for women to feel pampered and beautiful.",
      icon: <Heart className="w-5 h-5 text-rose-500" />
    },
    {
      title: "Luxury Bridal Specialty",
      desc: "Patna's finest destination for traditional Bihari, HD, and Airbrush bridal makeovers.",
      icon: <Sparkles className="w-5 h-5 text-gold-500" />
    },
    {
      title: "Authentic International Products",
      desc: "We use only genuine international brands like M.A.C, Huda Beauty, Kryolan, and Estée Lauder.",
      icon: <Award className="w-5 h-5 text-gold-500" />
    }
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-stone-50 via-stone-100/50 to-white relative overflow-hidden">
      
      {/* Subtle gold design details */}
      <div className="absolute top-10 right-0 w-64 h-64 bg-gold-200/10 rounded-full filter blur-[80px]" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-blush-200/10 rounded-full filter blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: Luxury Images Collage */}
          <div className="lg:col-span-5 relative">
            <div className="relative flex justify-center lg:justify-start">
              
              {/* Main Image */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="w-full max-w-sm aspect-[4/5] rounded-3xl overflow-hidden border border-gold-200 shadow-xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800"
                  alt="NR Makeup Studio Inside"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Overlapping Floating Small Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute -bottom-8 -right-4 sm:-right-8 w-44 sm:w-52 aspect-square rounded-2xl overflow-hidden border-4 border-white shadow-2xl hidden sm:block"
              >
                <img
                  src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=600"
                  alt="Cosmetics application"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Floating Google Review Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="absolute -top-6 -left-4 sm:-left-8 bg-white p-4 rounded-2xl shadow-xl border border-gold-200/50 flex flex-col items-center justify-center text-center max-w-[150px]"
              >
                <span className="font-serif text-3xl font-extrabold text-gold-600 leading-none">5.0</span>
                <div className="flex gap-0.5 my-1.5 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-current" />
                  ))}
                </div>
                <span className="text-[10px] font-bold text-stone-500 uppercase tracking-wider">510 Reviews on Google</span>
              </motion.div>
            </div>
          </div>

          {/* Right Side: Elegant Copy */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4 text-center lg:text-left">
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold-600 block">
                Discover Our Heritage
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-stone-900 tracking-tight leading-tight">
                Patna's Premium Sanctuary For <br className="hidden sm:inline" />
                <span className="italic font-cormorant font-normal text-gold-500 text-4xl sm:text-5xl md:text-6xl">Beauty &amp; Bridal Artistry</span>
              </h2>
              <div className="h-[2px] w-20 bg-gradient-to-r from-gold-500 to-transparent mx-auto lg:mx-0 my-3"></div>
            </div>

            <p className="text-stone-600 font-sans leading-relaxed text-base sm:text-lg text-center lg:text-left font-light">
              Welcome to <strong className="text-stone-900 font-semibold">{BUSINESS_INFO.name}</strong>, a premium ladies-only studio nestled in the heart of Anisabad, Patna. Founded on the promise of pure luxury, meticulous hygiene, and warm hospitality, we cater to all your self-care, hair rejuvenation, skin therapy, and high-fashion makeover goals.
            </p>

            <p className="text-stone-600 font-sans leading-relaxed text-sm sm:text-base text-center lg:text-left font-light">
              We specialize in creating spellbinding bridal makeovers that fuse timeless Indian heritage with modern HD and Airbrush techniques. Backed by a flawless record of <strong className="text-stone-900 font-semibold">510 five-star reviews</strong>, our handpicked team of certified specialists elevates beauty into a form of royal self-expression.
            </p>

            {/* Structured Highlights */}
            <div className="space-y-4 pt-2">
              {highlights.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 p-4 rounded-2xl hover:bg-gold-50/50 border border-transparent hover:border-gold-200/30 transition-all duration-300"
                >
                  <div className="p-3 rounded-full bg-white shadow-sm border border-stone-100 flex-shrink-0">
                    {item.icon}
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-serif text-base font-semibold text-stone-800">{item.title}</h4>
                    <p className="text-xs sm:text-sm text-stone-500 font-light">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Contact Call to Action */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-full bg-gold-100 text-gold-700">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-xs text-stone-400 uppercase tracking-widest font-semibold">Our Location</p>
                  <p className="text-xs sm:text-sm text-stone-700 font-medium">{BUSINESS_INFO.address.split(',')[0]}, Anisabad</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
