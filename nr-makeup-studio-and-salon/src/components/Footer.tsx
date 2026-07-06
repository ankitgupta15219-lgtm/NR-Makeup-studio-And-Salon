import React from 'react';
import { Sparkles, Heart, Star, Phone, MapPin, Instagram, Facebook } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export default function Footer() {
  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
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

  return (
    <footer className="bg-stone-950 text-stone-400 font-sans border-t border-stone-900">
      
      {/* Top Footer Segment */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-4 space-y-6 text-center md:text-left">
            <a
              href="#home"
              onClick={(e) => handleScrollToSection(e, '#home')}
              className="inline-flex flex-col text-left"
            >
              <span className="font-serif text-lg sm:text-xl font-bold tracking-wider text-white">
                NR MAKEUP STUDIO
              </span>
              <div className="flex items-center gap-1">
                <span className="h-[1px] w-5 bg-gold-400"></span>
                <span className="text-[9px] tracking-[0.25em] font-medium text-gold-400 uppercase font-sans">
                  &amp; SALON
                </span>
                <span className="h-[1px] w-5 bg-gold-400"></span>
              </div>
            </a>

            <p className="text-xs sm:text-sm text-stone-400 font-light leading-relaxed max-w-sm mx-auto md:mx-0">
              Anisabad’s leading ladies-only luxury beauty salon. Fusing authentic global cosmetic formulas with award-winning traditional and modern bridal expertise. Over 510 clients have rated us a perfect 5 stars!
            </p>

            <div className="flex items-center justify-center md:justify-start gap-1.5 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
              <span className="text-xs text-white font-semibold ml-1">5.0 (510 reviews)</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-2 space-y-4 text-center md:text-left">
            <h4 className="text-xs uppercase tracking-widest font-bold text-white">Quick Links</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-light">
              <li>
                <a
                  href="#home"
                  onClick={(e) => handleScrollToSection(e, '#home')}
                  className="hover:text-gold-400 transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleScrollToSection(e, '#about')}
                  className="hover:text-gold-400 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleScrollToSection(e, '#services')}
                  className="hover:text-gold-400 transition-colors"
                >
                  Salon Services
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  onClick={(e) => handleScrollToSection(e, '#gallery')}
                  className="hover:text-gold-400 transition-colors"
                >
                  Our Portfolio
                </a>
              </li>
              <li>
                <a
                  href="#booking"
                  onClick={(e) => handleScrollToSection(e, '#booking')}
                  className="text-gold-400 hover:underline hover:text-gold-500 transition-colors font-semibold"
                >
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Address & Info Details */}
          <div className="lg:col-span-3 space-y-4 text-center md:text-left">
            <h4 className="text-xs uppercase tracking-widest font-bold text-white">Contact &amp; Address</h4>
            <div className="space-y-3.5 text-xs sm:text-sm font-light">
              <div className="flex items-start justify-center md:justify-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
                <p className="leading-relaxed text-stone-300">
                  {BUSINESS_INFO.address}
                </p>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2.5">
                <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <p className="text-stone-300 font-medium">{BUSINESS_INFO.phoneDisplay}</p>
              </div>
            </div>
          </div>

          {/* Col 4: Business Hours & Socials */}
          <div className="lg:col-span-3 space-y-5 text-center md:text-left">
            <div className="space-y-2">
              <h4 className="text-xs uppercase tracking-widest font-bold text-white">Operating Hours</h4>
              <p className="text-xs sm:text-sm text-stone-300 font-light">Daily: 10:00 AM - 08:30 PM</p>
              <p className="text-[10px] text-stone-500 font-semibold uppercase tracking-wider">Exclusively for Ladies</p>
            </div>

            {/* Social handles placeholders */}
            <div className="space-y-2">
              <h4 className="text-[10px] uppercase tracking-widest font-bold text-stone-400">Follow Our Glamour</h4>
              <div className="flex items-center justify-center md:justify-start gap-3.5">
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-stone-900 hover:bg-gold-500 hover:text-stone-950 text-stone-300 border border-stone-850 transition-all"
                  aria-label="Instagram Profile"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={BUSINESS_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-stone-900 hover:bg-gold-500 hover:text-stone-950 text-stone-300 border border-stone-850 transition-all"
                  aria-label="Facebook Page"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Legal Copyright Ribbon */}
      <div className="bg-stone-950/80 py-6 border-t border-stone-900/60 text-center text-xs text-stone-500 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All Rights Reserved.
          </p>
          <p className="flex items-center gap-1">
            <span>Made with</span>
            <Heart className="w-3 h-3 text-rose-500 fill-current" />
            <span>for Patna's Gorgeous Ladies</span>
            <Sparkles className="w-3 h-3 text-gold-400" />
          </p>
        </div>
      </div>

    </footer>
  );
}
