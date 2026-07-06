import { Service, GalleryItem, Testimonial, WhyChooseUsItem } from './types';

export const BUSINESS_INFO = {
  name: "NR MAKEUP STUDIO AND SALON",
  tagline: "Where Beauty Meets Royalty • Patna's Most Trusted Bridal & Ladies Salon",
  phone: "082104 99585",
  phoneDisplay: "+91 82104 99585",
  address: "Opp. V Mart, above Killer Showroom, Police Colony, Anisabad, Patna, Bihar 800002",
  gmapsLink: "https://maps.google.com/?q=NR+MAKEUP+STUDIO+AND+SALON+Anisabad+Patna",
  rating: "5.0",
  reviewsCount: "510",
  whatsappNumber: "918210499585",
  whatsappMessage: "Hello NR Makeup Studio and Salon, I would like to book an appointment or ask about your bridal/salon packages.",
  instagramUrl: "https://instagram.com/nr_makeup_studio_salon",
  facebookUrl: "https://facebook.com/nrmakeupstudiosalon"
};

export const SERVICES: Service[] = [
  {
    id: "bridal-makeup",
    title: "Bridal Makeup",
    category: "makeup",
    priceRange: "Premium Packages Available",
    duration: "3 - 4 Hours",
    description: "Flawless HD & Airbrush Bridal makeovers tailored to bring out your inner queen on your special day. Includes premium skin prep, lash extensions, and draping.",
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&q=80&w=800",
    features: ["HD/Airbrush finish", "Waterproof and sweat-proof", "Premium international brands", "Includes hairstyling & draping", "Personalized trial session available"]
  },
  {
    id: "party-makeup",
    title: "Party Makeup",
    category: "makeup",
    priceRange: "Classy & Elegant",
    duration: "1.5 Hours",
    description: "Gorgeous, modern party looks for receptions, sangeet, anniversaries, or festival celebrations. Styled to match your attire and lighting conditions.",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800",
    features: ["Custom glow base", "Eye makeup styling", "Long-lasting finish", "Faux lashes included", "Matches traditional or modern apparel"]
  },
  {
    id: "hair-styling",
    title: "Hair Styling",
    category: "hair",
    priceRange: "Starting from ₹500",
    duration: "45 Mins - 1 Hour",
    description: "Elegant updo's, bridal buns, Hollywood waves, or stylish modern braids designed to perfectly complement your facial structure and outfit.",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800",
    features: ["Thermic protection & styling", "Modern accessories placement", "Volumizing treatment styling", "Classic high/low bridal buns", "Beach waves or soft curls"]
  },
  {
    id: "facial-skin-care",
    title: "Facial & Skin Care",
    category: "skin",
    priceRange: "Custom glow recipes",
    duration: "1 Hour",
    description: "Rejuvenating luxury facials and organic fruit peels designed to hydrate, brighten, and deep-cleanse your skin for a radiant, youthful glow.",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800",
    features: ["Deep pore cleansing", "Hydrating massage with serums", "Organic & herbal extracts", "Anti-aging & de-tan therapies", "Expert skin consultation"]
  },
  {
    id: "threading",
    title: "Threading",
    category: "other",
    priceRange: "Quick & Precise",
    duration: "15 Mins",
    description: "Precise eyebrows shaping and upper lip threading to define your facial features with minimal discomfort, performed by highly skilled specialists.",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800",
    features: ["Custom shape definition", "Hygienic cotton thread", "Soothing post-threading gel", "Quick and virtually painless", "Forehead & chin shaping options"]
  },
  {
    id: "waxing",
    title: "Waxing",
    category: "skin",
    priceRange: "Smooth & Clean",
    duration: "30 - 60 Mins",
    description: "Hygienic wax options including chocolate, honey, and Rica Brazilian wax for long-lasting, smooth hair-free skin with minimal skin irritation.",
    image: "https://images.unsplash.com/photo-1604654894610-df4906b197ae?auto=format&fit=crop&q=80&w=800",
    features: ["Rica peelable wax option", "Exfoliates dead skin cells", "Hygienic single-use applicators", "Leaves skin silky smooth", "Post-wax soothing mist"]
  },
  {
    id: "hair-spa",
    title: "Hair Spa",
    category: "hair",
    priceRange: "Rejuvenating Therapy",
    duration: "1 Hour",
    description: "Deep conditioning steam spa treatment for damaged, dry, or frizzy hair. Restores natural scalp moisture, strengthens hair follicles, and adds gorgeous shine.",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800",
    features: ["Scalp massage therapy", "Steam conditioning", "L'Oreal / Matrix premium creams", "Reduces dandruff & hairfall", "Improves blood circulation"]
  },
  {
    id: "hair-cut",
    title: "Hair Cut",
    category: "hair",
    priceRange: "Trendy styling",
    duration: "45 Mins",
    description: "Precision women's hair cutting and styling. Choose from modern feather, classic step cuts, bob, layers, or split-ends removal followed by professional blowdry.",
    image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=800",
    features: ["Expert styling consultation", "Includes wash & deep conditioning", "Professional blowdry styling", "Layered, steps, or custom cuts", "Fringe & bang trim additions"]
  },
  {
    id: "saree-draping",
    title: "Saree Draping",
    category: "other",
    priceRange: "Starting from ₹300",
    duration: "20 Mins",
    description: "Perfect draping of saree in traditional Bihari style, Bengali style, lehenga style, or modern designer drapes, securely pinned to ensure seamless elegance and comfort.",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800",
    features: ["Perfect neat pleats", "Stable security pinning", "Traditional & modern drape styles", "Lehenga draping options", "Quick and highly comfortable styling"]
  },
  {
    id: "ladies-salon-services",
    title: "Ladies Salon Services",
    category: "other",
    priceRange: "All-in-one beauty packages",
    duration: "Flexible",
    description: "Comprehensive beauty procedures tailored for modern women, including manicure, pedicure, body polishing, de-tan, hair coloring, and highlight styling.",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800",
    features: ["Professional pedicure / manicure", "Premium body scrubs & polishing", "Global hair coloring & highlights", "Root touchup services", "Combo savings packages"]
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: "g1",
    title: "Royal Bridal Makeover",
    category: "bridal",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "g2",
    title: "Flawless HD Makeup Close-Up",
    category: "makeup",
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "g3",
    title: "Elegant Hair Bun with Flowers",
    category: "hair",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "g4",
    title: "Hydrating Premium Facial Care",
    category: "skin",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "g5",
    title: "Stunning Saree Draping & Styling",
    category: "bridal",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "g6",
    title: "Vibrant Hair Spa & Styling",
    category: "hair",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=600"
  }
];

export const REVIEWS: Testimonial[] = [
  {
    id: "r1",
    name: "Priya Sharma",
    rating: 5,
    text: "I booked NR Makeup Studio for my bridal makeup in Anisabad and it was the best decision ever! The HD airbrush was flawless, and they gave me the exact royal Bihari bride look I wanted. They use 100% original premium brands. Everyone praised my makeup throughout the wedding! Highly recommended!",
    date: "June 2026",
    service: "Bridal Makeup",
    isBridal: true
  },
  {
    id: "r2",
    name: "Anjali Kumari",
    rating: 5,
    text: "This is the best ladies salon in Patna. I regularly get my hair spa, facial, and waxing done here. The staff are incredibly friendly, professional, and maintain utmost hygiene. The owner pays personal attention to every client. Affordable prices for such high-end luxury services!",
    date: "May 2026",
    service: "Facial & Hair Spa"
  },
  {
    id: "r3",
    name: "Nehal Singh",
    rating: 5,
    text: "Excellent party makeup! I got saree draping, hair styling, and party makeup done for my cousin's sangeet. The makeup didn't feel heavy at all and stayed radiant for over 8 hours in summer. Best makeup artist and salon in Police Colony area.",
    date: "April 2026",
    service: "Party Makeup & Hair Styling"
  },
  {
    id: "r4",
    name: "Roshni Gupta",
    rating: 5,
    text: "NR Makeup Studio has 510 reviews on Google and all are genuinely 5-star, and now I know why! They treat you like family, understand your skin type, and suggest exactly what suits you. My wedding makeover was simply stunning. Best in Patna!",
    date: "March 2026",
    service: "Bridal Makeover",
    isBridal: true
  }
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: "w1",
    title: "Experienced Professional Staff",
    description: "Our certified artists and stylists bring years of specialized experience in ladies' luxury treatments, bridal design, and modern beauty trends.",
    iconName: "Sparkles"
  },
  {
    id: "w2",
    title: "Best Bridal Makeovers",
    description: "Patna's leading experts in HD and Airbrush bridal makeup. We ensure you feel confident, radiant, and absolutely royal on your most memorable day.",
    iconName: "Heart"
  },
  {
    id: "w3",
    title: "Utmost Clean & Hygienic",
    description: "We maintain strict hygiene protocols, using fully sanitized tools, premium disposable sheets, and high-standard sterilization for every guest.",
    iconName: "ShieldCheck"
  },
  {
    id: "w4",
    title: "Friendly & Warm Hospitality",
    description: "Enjoy a luxurious, calm, and highly pampering space designed exclusively for women. Relax while our warm staff caters to your beauty desires.",
    iconName: "Users"
  },
  {
    id: "w5",
    title: "Affordable Premium Beauty",
    description: "Indulge in high-end, top-tier international brands (M.A.C, Huda Beauty, Kryolan, Estée Lauder) at competitive prices that deliver extreme value.",
    iconName: "Award"
  }
];

export const FAQS = [
  {
    q: "Do you offer bridal makeup trials?",
    a: "Yes, we offer professional bridal makeup consultations and trial sessions. You can discuss your outfit, theme, and skin tone with our head artist to select your exact look."
  },
  {
    q: "Which makeup brands do you use?",
    a: "We use only premium, authentic, international makeup brands including M.A.C, Huda Beauty, Anastasia Beverly Hills, Kryolan, NARS, Estée Lauder, and Smashbox."
  },
  {
    q: "Can I book appointments online?",
    a: "Yes, you can schedule an appointment using our easy online booking form on this website. Our team will verify and confirm your date and slot via phone call or WhatsApp."
  },
  {
    q: "Is your salon exclusively for ladies?",
    a: "Yes, NR Makeup Studio and Salon is a premium, ladies-only space. We provide a comfortable, safe, and private environment where women can unwind and be pampered."
  },
  {
    q: "What is your location in Anisabad?",
    a: "We are located in Police Colony, Anisabad, Patna. You can find us right opposite V-Mart, above the Killer Showroom on the first floor. Free parking is available nearby."
  }
];
