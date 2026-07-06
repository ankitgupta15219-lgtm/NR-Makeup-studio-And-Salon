import { useState, useEffect } from 'react';
import { MessageCircle, Phone, Sparkles, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export default function WhatsAppFloating() {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show after scrolling 300px
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    // Show a small tooltip greeting after 5 seconds
    const tooltipTimer = setTimeout(() => {
      setShowTooltip(true);
    }, 5000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(tooltipTimer);
    };
  }, []);

  if (!isVisible) return null;

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(BUSINESS_INFO.whatsappMessage)}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
      
      {/* Friendly greeting tooltip */}
      {showTooltip && (
        <div className="bg-white text-stone-800 text-xs py-2 px-3 rounded-xl shadow-xl border border-gold-200/40 max-w-[200px] flex items-start gap-1.5 animate-bounce pointer-events-auto relative">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute -top-1.5 -left-1.5 p-0.5 rounded-full bg-stone-100 border border-stone-200 text-stone-500 hover:text-stone-800"
          >
            <X className="w-2.5 h-2.5" />
          </button>
          <Sparkles className="w-3.5 h-3.5 text-gold-500 flex-shrink-0 mt-0.5" />
          <div className="text-[11px] leading-tight font-light">
            Need a Bridal quote? Chat with our stylist instantly!
          </div>
        </div>
      )}

      {/* Floating Buttons Group */}
      <div className="flex flex-col gap-2.5 pointer-events-auto">
        
        {/* Call Button (Mobile Shortcut) */}
        <a
          href={`tel:${BUSINESS_INFO.phone}`}
          className="p-3.5 sm:p-4 rounded-full bg-stone-900 border border-gold-400/40 text-gold-400 hover:text-white hover:bg-gold-500 shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
          title="Call Salon"
          aria-label="Call Salon Directly"
        >
          <Phone className="w-5 h-5" />
        </a>

        {/* WhatsApp Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3.5 sm:p-4 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 relative group"
          title="WhatsApp Salon"
          aria-label="Chat on WhatsApp"
        >
          {/* Subtle pulse effect */}
          <span className="absolute inset-0 rounded-full bg-green-400/30 animate-ping pointer-events-none scale-105" />
          <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 fill-current relative z-10" />
        </a>

      </div>

    </div>
  );
}
