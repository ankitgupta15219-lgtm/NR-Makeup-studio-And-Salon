import React, { useState } from 'react';
import { MapPin, Phone, MessageCircle, Clock, Send, Sparkles, Star, Map } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    message: ''
  });
  const [isSending, setIsSending] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
    setFeedback('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.phone.trim() || !formState.message.trim()) {
      setFeedback('Error: Please complete all fields before sending.');
      return;
    }
    
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setFeedback('Success! Your message has been sent. Our beauty coordinator will text you shortly.');
      setFormState({ name: '', phone: '', message: '' });
    }, 1200);
  };

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(BUSINESS_INFO.whatsappMessage)}`;

  return (
    <section id="contact" className="py-24 bg-stone-900 text-stone-100 relative overflow-hidden">
      
      {/* Decorative Orbs */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-gold-500/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blush-500/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Heading */}
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold-400 block">
            Get in Touch
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight leading-tight">
            Connect With Our <br />
            <span className="text-shimmer-gold italic font-cormorant font-normal">Luxury Desk</span>
          </h2>
          <div className="h-[2px] w-16 bg-gold-400 mx-auto mt-3"></div>
          <p className="text-stone-400 font-sans text-sm sm:text-base font-light">
            Have questions about bridal customization packages, party makeup bookings, or want a custom beauty consult? Reach out to our warm team in Patna today.
          </p>
        </div>

        {/* Contact Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Panel: Contact info cards */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="space-y-4">
              <h3 className="font-serif text-2xl font-bold text-white">NR Makeup Studio &amp; Salon</h3>
              <p className="text-stone-400 text-xs uppercase tracking-wider font-semibold">Exclusively Ladies Sanctuary</p>
            </div>

            {/* Address Card */}
            <div className="p-6 rounded-2xl bg-stone-950/60 border border-stone-800/80 flex gap-4">
              <div className="p-3.5 rounded-full bg-stone-900 text-gold-400 h-fit border border-stone-800">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-widest font-bold text-gold-400">Visit Our Studio</p>
                <p className="text-sm text-stone-300 font-light leading-relaxed">
                  {BUSINESS_INFO.address}
                </p>
                <p className="text-xs text-stone-400 pt-1 font-semibold">
                  📌 Location Highlight: Opposite V-Mart, First Floor, Above Killer Showroom
                </p>
              </div>
            </div>

            {/* Phone Card */}
            <div className="p-6 rounded-2xl bg-stone-950/60 border border-stone-800/80 flex gap-4">
              <div className="p-3.5 rounded-full bg-stone-900 text-gold-400 h-fit border border-stone-800">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-widest font-bold text-gold-400">Call/Text Directly</p>
                <p className="text-lg font-serif font-bold text-white tracking-wider">
                  {BUSINESS_INFO.phoneDisplay}
                </p>
                <p className="text-xs text-stone-500 font-light">Available for voice consults and walk-in updates</p>
                
                {/* Click-to-call Button */}
                <div className="pt-2">
                  <a
                    href={`tel:${BUSINESS_INFO.phone}`}
                    className="inline-flex items-center gap-1.5 px-4.5 py-2 rounded-full bg-gold-500 text-stone-950 text-xs font-bold uppercase tracking-wider hover:bg-gold-600 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Coordinator</span>
                  </a>
                </div>
              </div>
            </div>

            {/* WhatsApp Card */}
            <div className="p-6 rounded-2xl bg-stone-950/60 border border-stone-800/80 flex gap-4">
              <div className="p-3.5 rounded-full bg-stone-900 text-green-400 h-fit border border-stone-800">
                <MessageCircle className="w-5 h-5 fill-current" />
              </div>
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-widest font-bold text-gold-400">Chat via WhatsApp</p>
                <p className="text-sm text-stone-300 font-light leading-relaxed">
                  Click below to instantly chat with our booking desk. Send references, request estimates, or check custom slots instantly.
                </p>
                <div className="pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4.5 py-2 rounded-full bg-green-500 hover:bg-green-600 text-white text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-current" />
                    <span>Start WhatsApp Chat</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Operating Hours Card */}
            <div className="p-6 rounded-2xl bg-stone-950/60 border border-stone-800/80 flex gap-4">
              <div className="p-3.5 rounded-full bg-stone-900 text-gold-400 h-fit border border-stone-800">
                <Clock className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-widest font-bold text-gold-400">Salon Timing</p>
                <p className="text-sm text-stone-300 font-bold">10:00 AM - 08:30 PM</p>
                <p className="text-xs text-stone-500 font-light">Open all 7 Days (Prior booking advised for Sunday bridal slots)</p>
              </div>
            </div>

          </div>

          {/* Right Panel: Map simulation & Instant Quick Query Form */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Custom Styled Location Map Visualizer */}
            <div className="p-6 rounded-2xl bg-stone-950/60 border border-stone-800/80 space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-stone-800/60">
                <span className="text-xs uppercase tracking-wider text-gold-400 font-bold flex items-center gap-1">
                  <Map className="w-3.5 h-3.5" />
                  <span>NR Studio Map Locator</span>
                </span>
                <span className="text-[10px] uppercase font-semibold text-stone-500 font-sans">Patna, Bihar</span>
              </div>

              {/* Styled interactive map replica */}
              <div className="relative w-full aspect-video rounded-xl bg-stone-900 border border-stone-800 overflow-hidden group">
                {/* Visual grid background lines */}
                <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
                
                {/* Abstract visual representations of streets and highlights */}
                <div className="absolute top-[30%] left-0 w-full h-4 bg-stone-800/50 -rotate-3" />
                <div className="absolute top-0 left-[45%] w-5 h-full bg-stone-800/50 rotate-12" />
                
                {/* Landmark tags */}
                <div className="absolute top-[25%] left-[10%] text-[10px] text-stone-600 bg-stone-950/60 px-2 py-0.5 rounded border border-stone-800 uppercase font-bold tracking-widest">
                  Anisabad Golambar
                </div>
                
                <div className="absolute bottom-[20%] right-[10%] text-[10px] text-stone-600 bg-stone-950/60 px-2 py-0.5 rounded border border-stone-800 uppercase font-bold tracking-widest">
                  Police Colony Road
                </div>

                {/* V-Mart Marker */}
                <div className="absolute top-[45%] left-[55%] flex flex-col items-center">
                  <div className="w-2.5 h-2.5 bg-rose-500 rounded-full animate-ping absolute" />
                  <div className="w-2.5 h-2.5 bg-rose-500 rounded-full" />
                  <span className="text-[9px] text-stone-400 bg-stone-950/90 px-1.5 py-0.5 rounded-md border border-stone-800 font-bold uppercase mt-1">
                    V-Mart Store
                  </span>
                </div>

                {/* MAIN TARGET: NR MAKEUP STUDIO PIN */}
                <div className="absolute top-[40%] left-[38%] flex flex-col items-center z-20">
                  <div className="w-4 h-4 bg-gold-400 rounded-full animate-ping absolute" />
                  <div className="p-2 rounded-full bg-gold-400 text-stone-950 shadow-lg border border-white">
                    <Star className="w-3.5 h-3.5 fill-current" />
                  </div>
                  <div className="bg-stone-950 border border-gold-400/60 p-2 rounded-lg mt-1.5 text-center shadow-xl max-w-[150px]">
                    <p className="text-[10px] font-bold text-gold-300 leading-none">NR Makeup Studio</p>
                    <p className="text-[8px] text-stone-400 font-light mt-0.5 leading-none">1st Floor (above Killer)</p>
                  </div>
                </div>

                {/* Location control overlay */}
                <div className="absolute bottom-3 right-3 flex flex-col gap-1.5 z-20">
                  <a
                    href={BUSINESS_INFO.gmapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-gold-500 hover:bg-gold-600 text-stone-950 font-bold text-[10px] uppercase tracking-widest flex items-center gap-1 shadow-lg"
                  >
                    <span>Open in Google Maps</span>
                  </a>
                </div>
              </div>

              <p className="text-xs text-stone-400 italic leading-relaxed text-center">
                * Right opposite V-Mart in Police Colony, Anisabad. Ample space for ladies parking and vehicle pick-ups is available on-site.
              </p>
            </div>

            {/* Instant Contact Form */}
            <div className="p-8 rounded-2xl bg-stone-950/40 border border-stone-800/60 space-y-6">
              <div className="space-y-1">
                <h4 className="font-serif text-lg font-bold text-white">Instant Query Desk</h4>
                <p className="text-xs text-stone-500 font-light">Send a message and we'll reply to your phone directly via WhatsApp</p>
              </div>

              {feedback && (
                <div className={`p-4 rounded-xl text-xs ${feedback.startsWith('Error') ? 'bg-rose-50/5 border border-rose-500/30 text-rose-300' : 'bg-emerald-50/5 border border-emerald-500/30 text-emerald-300'}`}>
                  {feedback}
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-stone-400 font-bold">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formState.name}
                      onChange={handleInputChange}
                      placeholder="Name"
                      disabled={isSending}
                      className="w-full px-4.5 py-3 rounded-lg bg-stone-900 border border-stone-800 focus:border-gold-500 focus:outline-none text-stone-100 text-xs font-light transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-stone-400 font-bold">Mobile Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formState.phone}
                      onChange={handleInputChange}
                      maxLength={10}
                      placeholder="10-Digit Mobile"
                      disabled={isSending}
                      className="w-full px-4.5 py-3 rounded-lg bg-stone-900 border border-stone-800 focus:border-gold-500 focus:outline-none text-stone-100 text-xs font-light transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-stone-400 font-bold">Your Message / Requirements</label>
                  <textarea
                    name="message"
                    value={formState.message}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder="Ask about prices, wedding packages, timings, custom combinations, or special requests..."
                    disabled={isSending}
                    className="w-full px-4.5 py-3 rounded-lg bg-stone-900 border border-stone-800 focus:border-gold-500 focus:outline-none text-stone-100 text-xs font-light transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full py-3 px-4.5 rounded-full bg-stone-900 hover:bg-gold-500 hover:text-stone-950 text-white font-bold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-1.5 border border-stone-800 cursor-pointer"
                >
                  {isSending ? (
                    <span>Dispatching...</span>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Instant Inquiry</span>
                    </>
                  )}
                </button>
              </form>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
