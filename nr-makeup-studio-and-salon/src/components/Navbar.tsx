import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Why Choose Us', href: '#why-choose-us' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of sticky navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-gold-200/50 py-3 shadow-luxury'
          : 'bg-stone-950/20 backdrop-blur-[2px] py-5 border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex flex-col cursor-pointer"
          >
            <span className={`font-serif text-lg sm:text-xl font-bold tracking-wider transition-colors duration-300 ${isScrolled ? 'text-stone-900' : 'text-white'}`}>
              NR MAKEUP STUDIO
            </span>
            <div className="flex items-center gap-1">
              <span className="h-[1px] w-6 bg-gold-400"></span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.25em] font-medium text-gold-500 uppercase font-sans">
                &amp; SALON
              </span>
              <span className="h-[1px] w-6 bg-gold-400"></span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`text-sm font-medium tracking-wide transition-colors duration-300 hover:text-gold-500 ${
                  isScrolled ? 'text-stone-700' : 'text-stone-200 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Header Action Buttons */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* Call Now button */}
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className={`flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                isScrolled
                  ? 'border-gold-300 text-gold-700 hover:bg-gold-500 hover:text-white hover:border-gold-500'
                  : 'border-white/30 text-white hover:bg-white/10'
              }`}
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Now</span>
            </a>

            {/* Book Appointment button */}
            <a
              href="#booking"
              onClick={(e) => handleLinkClick(e, '#booking')}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 text-white hover:from-gold-600 hover:to-gold-700 text-xs font-semibold tracking-wider uppercase shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Appointment</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden gap-2">
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className={`p-2.5 rounded-full border ${
                isScrolled ? 'border-gold-200 text-gold-600 bg-gold-50' : 'border-white/20 text-white bg-white/5'
              }`}
              aria-label="Call Business"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2.5 rounded-full transition-colors ${
                isScrolled ? 'text-stone-800 hover:bg-stone-100' : 'text-white hover:bg-white/10'
              }`}
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-stone-900/60 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
      )}

      {/* Mobile Sidebar Panel */}
      <div
        className={`lg:hidden fixed top-0 right-0 w-4/5 max-w-sm h-full z-50 bg-stone-950 shadow-2xl border-l border-gold-900/30 p-6 flex flex-col justify-between transition-transform duration-500 transform ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div>
          <div className="flex justify-between items-center mb-8 pb-4 border-b border-stone-800">
            <div className="flex flex-col">
              <span className="font-serif text-lg font-bold tracking-wider text-white">
                NR MAKEUP STUDIO
              </span>
              <span className="text-[9px] tracking-[0.25em] text-gold-400 font-sans uppercase">
                &amp; SALON
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-full text-stone-400 hover:text-white hover:bg-stone-900"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-lg font-medium text-stone-300 hover:text-gold-400 py-2 border-b border-stone-900 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-4 pb-6">
          <a
            href={`tel:${BUSINESS_INFO.phone}`}
            className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl border border-gold-500/50 text-gold-400 hover:bg-gold-500/10 text-sm font-semibold tracking-wider uppercase transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>Call {BUSINESS_INFO.phoneDisplay}</span>
          </a>

          <a
            href="#booking"
            onClick={(e) => handleLinkClick(e, '#booking')}
            className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-white text-sm font-semibold tracking-wider uppercase shadow-md transition-colors"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Appointment</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
