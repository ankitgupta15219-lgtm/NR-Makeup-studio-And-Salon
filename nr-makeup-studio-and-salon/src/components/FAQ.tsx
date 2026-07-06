import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';
import { FAQS } from '../data';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-white relative overflow-hidden">
      
      {/* Decorative Blur Backdrops */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-gold-200/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-rose-200/5 rounded-full filter blur-[80px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold-600 block">
            Got Questions?
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900 tracking-tight leading-tight">
            Frequently Asked <span className="italic font-cormorant font-normal text-gold-500">Inquiries</span>
          </h2>
          <div className="h-[2px] w-16 bg-gold-500 mx-auto mt-3"></div>
          <p className="text-stone-500 font-sans text-sm sm:text-base font-light">
            We want you to feel fully confident. Explore our helpful guidelines below, or shoot us an instant text on WhatsApp for personalized questions.
          </p>
        </div>

        {/* Collapsible Accordions */}
        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl border border-stone-200/70 bg-stone-50/50 overflow-hidden transition-all duration-300 hover:border-gold-300/60"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <div className="flex items-start gap-3.5 pr-4">
                    <HelpCircle className="w-5 h-5 text-gold-600 flex-shrink-0 mt-0.5" />
                    <span className="font-serif text-sm sm:text-base font-semibold text-stone-800 leading-tight">
                      {faq.q}
                    </span>
                  </div>
                  <span className={`p-1.5 rounded-full bg-stone-100 text-stone-500 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-gold-100 text-gold-700' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="p-6 pt-0 border-t border-stone-100 text-xs sm:text-sm text-stone-600 font-light leading-relaxed pl-14">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
