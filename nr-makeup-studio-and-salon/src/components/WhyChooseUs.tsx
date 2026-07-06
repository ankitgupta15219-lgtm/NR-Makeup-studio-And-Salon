import { motion } from 'motion/react';
import { Sparkles, Heart, ShieldCheck, Users, Award, Star } from 'lucide-react';
import { WHY_CHOOSE_US, BUSINESS_INFO } from '../data';

export default function WhyChooseUs() {
  
  // Custom icon component mapper
  const getIcon = (name: string) => {
    switch (name) {
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-gold-500" />;
      case 'Heart': return <Heart className="w-6 h-6 text-rose-500" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-emerald-500" />;
      case 'Users': return <Users className="w-6 h-6 text-indigo-500" />;
      case 'Award': return <Award className="w-6 h-6 text-amber-500" />;
      default: return <Sparkles className="w-6 h-6 text-gold-500" />;
    }
  };

  return (
    <section id="why-choose-us" className="py-24 bg-gradient-to-b from-stone-50 to-stone-100/60 relative overflow-hidden">
      
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-gold-200/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-rose-200/5 rounded-full filter blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading & Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Block: Narrative, Stars highlight, trust statistics */}
          <div className="lg:col-span-5 space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold-600 block">
                The Gold Standard of Beauty
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-stone-900 tracking-tight leading-tight">
                Why Patna Ladies <br className="hidden sm:inline" />
                Choose <span className="italic font-cormorant font-normal text-gold-500">NR Studio</span>
              </h2>
              <div className="h-[2px] w-16 bg-gold-500 mx-auto lg:mx-0 mt-3"></div>
            </div>

            <p className="text-stone-600 font-sans text-sm sm:text-base font-light leading-relaxed">
              We understand that beauty is personal, and bridal preparation is once-in-a-lifetime. That’s why we refuse to compromise. From the products we choose to the hygiene we enforce, we are focused on providing a world-class luxury pampering experience tailored solely for ladies.
            </p>

            {/* Google review callout block */}
            <div className="p-6 rounded-2xl bg-white border border-gold-200/30 shadow-luxury text-center lg:text-left space-y-4 max-w-sm mx-auto lg:mx-0">
              <div className="flex items-center justify-center lg:justify-start gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <div>
                <p className="text-2xl font-serif font-bold text-stone-900">510 Google Reviews</p>
                <p className="text-xs font-semibold text-gold-600 uppercase tracking-widest mt-1">100% Perfect 5-Star Rating</p>
              </div>
              <p className="text-stone-500 text-xs font-light">
                Every single client leaves with a smile. We are proud to be Anisabad's most consistently praised, trusted and reviewed beauty destination.
              </p>
            </div>
          </div>

          {/* Right Block: Interactive Feature Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHY_CHOOSE_US.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="p-6 sm:p-8 rounded-2xl bg-white border border-stone-100 shadow-sm hover:shadow-luxury-hover hover:border-gold-200/30 transition-all duration-300 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-4">
                  {/* Icon badge */}
                  <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-100/60 w-fit">
                    {getIcon(item.iconName)}
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-serif text-lg font-bold text-stone-900 leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-stone-500 text-xs sm:text-sm font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-stone-50/50">
                  <span className="text-[10px] uppercase font-bold text-gold-600 tracking-widest flex items-center gap-1">
                    <span>Guaranteed Care</span>
                    <Sparkles className="w-2.5 h-2.5" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
