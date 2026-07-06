import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import BookingForm from './components/BookingForm';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFloating from './components/WhatsAppFloating';

export default function App() {
  return (
    <div className="relative min-h-screen bg-stone-50 overflow-x-hidden selection:bg-gold-200 selection:text-gold-900">
      {/* Sticky Top Navbar */}
      <Navbar />

      <main>
        {/* Hero Banner Section */}
        <Hero />

        {/* About Company Overview Section */}
        <About />

        {/* Interactive Treatment Packages Catalog */}
        <Services />

        {/* Unique Value Propositions & Hygienic Features */}
        <WhyChooseUs />

        {/* Polished Visual Work Showcase & Lightbox Grid */}
        <Gallery />

        {/* Verified 5-Star Reviews Slider */}
        <Testimonials />

        {/* Direct Appointment Booking Scheduler */}
        <BookingForm />

        {/* Frequently Asked Collapsible Inquiries */}
        <FAQ />

        {/* Contact Coordinates & Locator Map */}
        <Contact />
      </main>

      {/* Footer segment */}
      <Footer />

      {/* Floating Calling & WhatsApp assistance buttons */}
      <WhatsAppFloating />
    </div>
  );
}
