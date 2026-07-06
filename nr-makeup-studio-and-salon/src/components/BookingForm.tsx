import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, User, Phone, AlignLeft, Sparkles, CheckCircle2, MessageCircle, AlertCircle } from 'lucide-react';
import { SERVICES, BUSINESS_INFO } from '../data';
import { Appointment } from '../types';

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successBooking, setSuccessBooking] = useState<Appointment | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  // Handle service pre-selection from previous section
  useEffect(() => {
    // Check initial value from localStorage
    const saved = localStorage.getItem('selectedService');
    if (saved) {
      setFormData(prev => ({ ...prev, service: saved }));
    }

    // Event listener for updates
    const handleServiceSelected = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        setFormData(prev => ({ ...prev, service: customEvent.detail }));
      }
    };

    window.addEventListener('serviceSelected', handleServiceSelected);
    return () => window.removeEventListener('serviceSelected', handleServiceSelected);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Form validations
    if (!formData.name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!formData.phone.trim() || formData.phone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!formData.service) {
      setErrorMsg('Please choose a service packages.');
      return;
    }
    if (!formData.date) {
      setErrorMsg('Please select a date for your appointment.');
      return;
    }
    if (!formData.time) {
      setErrorMsg('Please choose an preferred time slot.');
      return;
    }

    setIsSubmitting(true);

    // Simulate database booking entry
    setTimeout(() => {
      const randomId = `NR-${Math.floor(100000 + Math.random() * 900000)}`;
      const newAppointment: Appointment = {
        id: randomId,
        name: formData.name,
        phone: formData.phone,
        service: formData.service,
        date: formData.date,
        time: formData.time,
        notes: formData.notes,
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      // Save to localStorage for client reference
      const existing = JSON.parse(localStorage.getItem('appointments') || '[]');
      existing.push(newAppointment);
      localStorage.setItem('appointments', JSON.stringify(existing));

      // Clean local selected state
      localStorage.removeItem('selectedService');

      setIsSubmitting(false);
      setSuccessBooking(newAppointment);
      
      // Reset form
      setFormData({
        name: '',
        phone: '',
        service: '',
        date: '',
        time: '',
        notes: ''
      });
    }, 1500);
  };

  // Generate customized direct WhatsApp booking message
  const getWhatsAppMessage = (booking: Appointment) => {
    const text = `Hello NR Makeup Studio & Salon! 🌟\n\nI have submitted an appointment request via your website:\n\n` +
      `• *Booking ID:* ${booking.id}\n` +
      `• *Name:* ${booking.name}\n` +
      `• *Phone:* ${booking.phone}\n` +
      `• *Service:* ${booking.service}\n` +
      `• *Date:* ${booking.date}\n` +
      `• *Time:* ${booking.time}\n` +
      (booking.notes ? `• *Notes:* ${booking.notes}\n` : '') +
      `\nPlease verify and confirm my slot. Thank you!`;
    return text;
  };

  return (
    <section id="booking" className="py-24 bg-gradient-to-b from-stone-50 via-stone-100/50 to-white relative overflow-hidden">
      
      {/* Visual background details */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-gold-200/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-blush-200/10 rounded-full filter blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold-600 block">
            Reserve Your Session
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-stone-900 tracking-tight leading-tight">
            Schedule Your <br />
            <span className="italic font-cormorant font-normal text-gold-500">Premium Transformation</span>
          </h2>
          <div className="h-[2px] w-16 bg-gold-500 mx-auto mt-3"></div>
          <p className="text-stone-500 font-sans text-sm sm:text-base font-light">
            Indulge in Patna's finest salon treatments. Book your ladies-only slot below. Our booking manager will reach out within 2 hours to confirm your timing.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-3xl overflow-hidden border border-gold-200/40 shadow-2xl relative">
            
            {/* Top gold color bar design */}
            <div className="h-2 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 w-full" />

            <AnimatePresence mode="wait">
              {!successBooking ? (
                // BOOKING FORM UI
                <motion.form
                  key="booking-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="p-8 sm:p-12 space-y-8"
                >
                  <div className="space-y-2">
                    <p className="font-serif text-2xl font-bold text-stone-950">Appointment Scheduler</p>
                    <p className="text-stone-400 text-xs uppercase tracking-widest font-semibold">Exclusively Ladies Salon</p>
                  </div>

                  {/* Error Message */}
                  {errorMsg && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2"
                    >
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{errorMsg}</span>
                    </motion.div>
                  )}

                  {/* Input Matrix */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label className="text-xs uppercase tracking-wider text-stone-600 font-semibold flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-gold-500" />
                        <span>Full Name *</span>
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your Name"
                          disabled={isSubmitting}
                          className="w-full px-4.5 py-3.5 rounded-xl border border-stone-200/80 focus:border-gold-500 focus:outline-none text-stone-800 text-sm font-light transition-all duration-300"
                        />
                      </div>
                    </div>

                    {/* Mobile Number */}
                    <div className="space-y-1.5">
                      <label className="text-xs uppercase tracking-wider text-stone-600 font-semibold flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5 text-gold-500" />
                        <span>Mobile Number *</span>
                      </label>
                      <div className="relative">
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          maxLength={10}
                          placeholder="10-Digit Mobile Number"
                          disabled={isSubmitting}
                          className="w-full px-4.5 py-3.5 rounded-xl border border-stone-200/80 focus:border-gold-500 focus:outline-none text-stone-800 text-sm font-light transition-all duration-300"
                        />
                      </div>
                    </div>

                    {/* Select Service */}
                    <div className="space-y-1.5">
                      <label className="text-xs uppercase tracking-wider text-stone-600 font-semibold flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-gold-500" />
                        <span>Select Service *</span>
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        disabled={isSubmitting}
                        className="w-full px-4.5 py-3.5 rounded-xl border border-stone-200/80 focus:border-gold-500 focus:outline-none text-stone-800 text-sm font-light bg-white transition-all duration-300"
                      >
                        <option value="">-- Select treatment --</option>
                        {SERVICES.map((serv) => (
                          <option key={serv.id} value={serv.title}>
                            {serv.title} ({serv.priceRange})
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Date Picker */}
                    <div className="space-y-1.5">
                      <label className="text-xs uppercase tracking-wider text-stone-600 font-semibold flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-gold-500" />
                        <span>Preferred Date *</span>
                      </label>
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        disabled={isSubmitting}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full px-4.5 py-3.5 rounded-xl border border-stone-200/80 focus:border-gold-500 focus:outline-none text-stone-800 text-sm font-light bg-white transition-all duration-300"
                      />
                    </div>

                    {/* Time Slot Picker */}
                    <div className="space-y-1.5">
                      <label className="text-xs uppercase tracking-wider text-stone-600 font-semibold flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-gold-500" />
                        <span>Preferred Time *</span>
                      </label>
                      <select
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        disabled={isSubmitting}
                        className="w-full px-4.5 py-3.5 rounded-xl border border-stone-200/80 focus:border-gold-500 focus:outline-none text-stone-800 text-sm font-light bg-white transition-all duration-300"
                      >
                        <option value="">-- Choose preferred hour --</option>
                        <option value="10:00 AM - 11:30 AM">10:00 AM - 11:30 AM</option>
                        <option value="11:30 AM - 01:00 PM">11:30 AM - 01:00 PM</option>
                        <option value="01:00 PM - 02:30 PM">01:00 PM - 02:30 PM</option>
                        <option value="02:30 PM - 04:00 PM">02:30 PM - 04:00 PM</option>
                        <option value="04:00 PM - 05:30 PM">04:00 PM - 05:30 PM</option>
                        <option value="05:30 PM - 07:00 PM">05:30 PM - 07:00 PM</option>
                        <option value="07:00 PM - 08:30 PM">07:00 PM - 08:30 PM</option>
                      </select>
                    </div>

                    {/* Custom note or specifications */}
                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="text-xs uppercase tracking-wider text-stone-600 font-semibold flex items-center gap-1">
                        <AlignLeft className="w-3.5 h-3.5 text-gold-500" />
                        <span>Special Requests / Notes (Optional)</span>
                      </label>
                      <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        disabled={isSubmitting}
                        rows={3}
                        placeholder="Skin sensitivity details, lehenga draping requirements, hair accessories preference, or wedding theme info..."
                        className="w-full px-4.5 py-3.5 rounded-xl border border-stone-200/80 focus:border-gold-500 focus:outline-none text-stone-800 text-sm font-light transition-all duration-300 resize-none"
                      />
                    </div>

                  </div>

                  {/* Call to action button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 px-6 rounded-full bg-gradient-to-r from-stone-900 to-stone-950 text-white hover:from-gold-600 hover:to-gold-700 hover:text-white font-bold tracking-wider text-xs uppercase shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Verifying Salon Slots...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 text-gold-400 fill-current" />
                          <span>Reserve Salon Seat</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Safe notes */}
                  <p className="text-center text-[11px] text-stone-400 font-light italic leading-relaxed">
                    🔐 Privacy Guaranteed: Your personal details are strictly utilized to coordinate your appointment. Under no conditions is spam dispatched.
                  </p>
                </motion.form>
              ) : (
                // SUCCESS BOOKING RECEIPT CARD
                <motion.div
                  key="booking-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-8 sm:p-12 text-center space-y-8"
                >
                  <div className="flex justify-center">
                    <div className="p-4 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100">
                      <CheckCircle2 className="w-12 h-12 stroke-[2]" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <span className="px-3.5 py-1.5 rounded-full bg-gold-100 text-gold-800 text-[10px] font-bold uppercase tracking-widest">
                      Reservation Received Successfully
                    </span>
                    <h3 className="font-serif text-3xl font-bold text-stone-950">
                      Booking Confirmed!
                    </h3>
                    <p className="text-stone-500 text-sm max-w-md mx-auto font-light">
                      Thank you for choosing {BUSINESS_INFO.name}. We have logged your request. Below is your official reservation receipt.
                    </p>
                  </div>

                  {/* Printable Receipt Block */}
                  <div className="max-w-md mx-auto p-6 sm:p-8 rounded-2xl bg-stone-50 border border-stone-200/60 text-left space-y-4">
                    <div className="flex justify-between items-center pb-3 border-b border-stone-200">
                      <span className="text-xs uppercase tracking-wider text-stone-400 font-bold">Booking Receipt</span>
                      <span className="font-mono text-sm font-bold text-gold-600">{successBooking.id}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs sm:text-sm">
                      <div>
                        <p className="text-stone-400 font-medium">Guest Name</p>
                        <p className="text-stone-800 font-bold mt-0.5">{successBooking.name}</p>
                      </div>
                      <div>
                        <p className="text-stone-400 font-medium">Phone</p>
                        <p className="text-stone-800 font-bold mt-0.5">{successBooking.phone}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-stone-400 font-medium">Service Requested</p>
                        <p className="text-stone-800 font-bold mt-0.5 text-gold-700">{successBooking.service}</p>
                      </div>
                      <div>
                        <p className="text-stone-400 font-medium">Appointment Date</p>
                        <p className="text-stone-800 font-bold mt-0.5">{successBooking.date}</p>
                      </div>
                      <div>
                        <p className="text-stone-400 font-medium">Time Slot</p>
                        <p className="text-stone-800 font-bold mt-0.5">{successBooking.time}</p>
                      </div>
                      {successBooking.notes && (
                        <div className="col-span-2 pt-2 border-t border-stone-200/50">
                          <p className="text-stone-400 font-medium">Special instructions</p>
                          <p className="text-stone-700 italic font-light text-xs mt-0.5">"{successBooking.notes}"</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions Success */}
                  <div className="max-w-md mx-auto space-y-4 pt-2">
                    <p className="text-stone-500 text-xs font-light">
                      * Speed up your confirmation! Send this receipt directly to our booking desk on WhatsApp to confirm your slot instantly.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3">
                      {/* Send receipt via WhatsApp */}
                      <a
                        href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(getWhatsAppMessage(successBooking))}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-grow flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-green-500 hover:bg-green-600 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all"
                      >
                        <MessageCircle className="w-4 h-4 fill-current" />
                        <span>Send via WhatsApp</span>
                      </a>

                      {/* Reset Form */}
                      <button
                        onClick={() => setSuccessBooking(null)}
                        className="px-6 py-3.5 rounded-full border border-stone-200 text-stone-500 hover:text-stone-800 hover:bg-stone-50 text-xs font-bold uppercase tracking-wider transition-all"
                      >
                        <span>Book Another Slot</span>
                      </button>
                    </div>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>

      </div>
    </section>
  );
}
