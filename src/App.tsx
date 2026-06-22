/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Star,
  Sparkles,
  Heart,
  Smile,
  CheckCircle,
  Menu,
  X,
  ChevronRight,
  ChevronDown,
  Copy,
  Check,
  Image as ImageIcon,
  Award,
  ArrowRight,
  Info,
  Calendar,
  User,
  ThumbsUp
} from "lucide-react";
import { SALON_INFO, SERVICES, GALLERY_ITEMS, TESTIMONIALS, FAQS, Service, GalleryItem } from "./data";
import { VANILLA_HTML, VANILLA_CSS, VANILLA_JS } from "./raw-code";

export default function App() {
  // Navigation active link
  const [activeTab, setActiveTab] = useState<string>("all");
  const [activeGalleryTab, setActiveGalleryTab] = useState<string>("all");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  
  // Dialog / Modal for GitHub Pages Deploy Code
  const [showExporter, setShowExporter] = useState<boolean>(false);
  const [exporterActiveTab, setExporterActiveTab] = useState<"html" | "css" | "js">("html");
  const [copiedText, setCopiedText] = useState<string>("");

  // Lightbox state for gallery
  const [lightboxItem, setLightboxItem] = useState<{ src: string; title: string; category: string } | null>(null);

  // Accordion faq index
  const [faqExpanded, setFaqExpanded] = useState<number | null>(null);

  // Client inquiry form inputs
  const [clientName, setClientName] = useState<string>("");
  const [clientPhone, setClientPhone] = useState<string>("");
  const [selectedService, setSelectedService] = useState<string>("");
  const [bookingDate, setBookingDate] = useState<string>("");
  const [bookingTime, setBookingTime] = useState<string>("");
  const [specialNotes, setSpecialNotes] = useState<string>("");
  
  // Custom successful alert/toast on form submit
  const [showFormToast, setShowFormToast] = useState<boolean>(false);

  // Sticky header on scroll
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Filter systems
  const filteredServices = SERVICES.filter(
    (service) => activeTab === "all" || service.category === activeTab
  );

  const filteredGallery = GALLERY_ITEMS.filter(
    (item) => activeGalleryTab === "all" || item.category === activeGalleryTab
  );

  // Copy helper function
  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(""), 2000);
  };

  // Pre-fill selection from catalog to form and scroll smoothly
  const handleCatalogInquire = (serviceName: string) => {
    setSelectedService(serviceName);
    const element = document.getElementById("booking-card");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  // Dynamic Whatsapp submit action
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientPhone || !selectedService || !bookingDate || !bookingTime) {
      alert("Please fill out all mandatory fields to pre-format your appointment.");
      return;
    }

    // High engagement Urdu-friendly structured template
    const messageTemplate = `Assalam-o-Alaikum Hoor Mahal! 🌸
I would like to book a luxury salon slot. Here are my details:

👑 **Service Requested:** ${selectedService}
👤 **Client Name:** ${clientName}
📱 **Contact No:** ${clientPhone}
📅 **Preferred Date:** ${bookingDate}
⏰ **Selected Slot:** ${bookingTime}
📝 **Custom Notes or Sensitivities:** ${specialNotes ? specialNotes : "No specific sensitivities."}

Please confirm availability of this appointment. Jazak'Allah!`;

    const encodedMsg = encodeURIComponent(messageTemplate);
    const directWhatsAppUrl = `https://wa.me/923091152287?text=${encodedMsg}`;

    setShowFormToast(true);
    setTimeout(() => {
      setShowFormToast(false);
      window.open(directWhatsAppUrl, "_blank", "noopener,noreferrer");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-salon-bg text-salon-charcoal font-sans relative flex flex-col selection:bg-salon-pink/80 selection:text-salon-charcoal">
      
      {/* EXPORTER FLOATING BANNER (Supports GitHub Pages Direct Copy-Paste Code) */}
      <div className="bg-salon-pink border-b border-[#D4AF37]/30 text-[#333333] py-2.5 px-4 sticky top-0 z-[100] backdrop-blur-md shadow-xs text-xs md:text-sm flex flex-wrap justify-between items-center gap-2">
        <div className="flex items-center gap-2 font-medium">
          <span className="flex h-2 w-2 rounded-full bg-salon-gold animate-pulse"></span>
          <p>
            Looking to host this site on <strong>GitHub Pages</strong>? Get vanilla <strong>index.html</strong>, <strong>style.css</strong>, and <strong>script.js</strong> with 1-Click!
          </p>
        </div>
        <button
          onClick={() => setShowExporter(true)}
          className="bg-[#333333] hover:bg-salon-gold text-white text-[10px] uppercase tracking-wider font-bold py-1.5 px-4 rounded-xs shadow-xs transition-all flex items-center gap-1"
        >
          <Copy className="h-3.5 w-3.5" /> View Deployment Files
        </button>
      </div>

      {/* HEADER NAVIGATION */}
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 border-b border-salon-gold/30 ${
          scrolled ? "bg-white py-3 shadow-md" : "bg-white/95 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            {/* Branding Logo */}
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-[#D4AF37] rounded-full flex items-center justify-center text-white font-serif italic text-xs font-bold selection:bg-transparent">
                HM
              </div>
              <h1 className="text-sm sm:text-base font-serif tracking-widest font-bold uppercase text-[#333333] group-hover:text-salon-gold transition-colors">
                Hoor Mahal <span className="text-[#D4AF37] font-light">by Dil Luxury</span>
              </h1>
            </a>

            {/* Desktop Navigation links */}
            <nav className="hidden md:flex items-center space-x-6 text-xs font-semibold uppercase tracking-widest">
              <a href="#about" className="text-salon-charcoal/80 hover:text-salon-gold transition-colors">Story</a>
              <a href="#services" className="text-salon-charcoal/80 hover:text-salon-gold transition-colors">Services</a>
              <a href="#why-choose" className="text-salon-charcoal/80 hover:text-salon-gold transition-colors">Why Us</a>
              <a href="#gallery" className="text-salon-charcoal/80 hover:text-salon-gold transition-colors">Gallery</a>
              <a href="#testimonials" className="text-salon-charcoal/80 hover:text-salon-gold transition-colors">Reviews</a>
              <a href="#contact" className="text-salon-charcoal/80 hover:text-salon-gold transition-colors">Contact</a>
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="#contact"
                className="bg-[#333333] hover:bg-salon-gold-hover text-white px-5 py-2 text-[10px] uppercase tracking-wider rounded-xs font-bold transition-all text-center shadow-xs"
              >
                Book Appointment
              </a>
              <a
                href={SALON_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-[#25D366] hover:bg-green-600 text-white px-5 py-2 text-[10px] uppercase tracking-wider rounded-xs font-bold transition-all flex items-center gap-1.5 shadow-sm"
              >
                <MessageCircle className="h-3.5 w-3.5 fill-current" /> WhatsApp
              </a>
            </div>

            {/* Mobile Menu Icon toggler */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-salon-charcoal focus:outline-none p-1.5 rounded-full hover:bg-salon-pink"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6 text-salon-gold" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-salon-pink shadow-lg px-4 pt-4 pb-6 mt-3 space-y-4 animate-fade-in">
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-xs font-semibold uppercase tracking-wider text-salon-charcoal hover:text-salon-gold py-1"
            >
              Our Story
            </a>
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-xs font-semibold uppercase tracking-wider text-salon-charcoal hover:text-salon-gold py-1"
            >
              Our Services
            </a>
            <a
              href="#why-choose"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-xs font-semibold uppercase tracking-wider text-salon-charcoal hover:text-salon-gold py-1"
            >
              Why Choose Us
            </a>
            <a
              href="#gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-semibold text-salon-charcoal hover:text-salon-gold py-1"
            >
              Gallery Portfolio
            </a>
            <a
              href="#testimonials"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-semibold text-salon-charcoal hover:text-salon-gold py-1"
            >
              Client Testimonials
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-bold text-salon-gold py-1"
            >
              Inquire Booking Form
            </a>
            <div className="pt-4 border-t border-salon-pink flex flex-col gap-3">
              <a
                href="tel:+923091152287"
                className="flex items-center justify-center gap-2 bg-salon-pink text-salon-charcoal font-bold py-2.5 rounded-full text-xs uppercase tracking-wider"
              >
                <Phone className="h-4 w-4 text-salon-gold" /> Call Salon Now
              </a>
              <a
                href={SALON_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-2.5 rounded-full text-xs uppercase tracking-wider shadow-md"
              >
                <MessageCircle className="h-4 w-4" /> Message WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="relative pt-36 pb-20 md:pt-44 md:pb-28 overflow-hidden bg-[#FFF9FB] border-b border-[#F8E8EE]" id="hero">
        <div className="absolute right-[-10%] top-[5%] w-[450px] h-[450px] rounded-full bg-salon-pink/35 blur-3xl -z-10 opacity-60"></div>
        <div className="absolute left-[-10%] bottom-0 w-[400px] h-[400px] rounded-full bg-salon-pink/20 blur-3xl -z-10 opacity-60"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Info */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 border border-[#D4AF37]/20 shadow-xs rounded-xs">
                <div className="flex text-[#D4AF37]">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <Star className="h-3.5 w-3.5 fill-current" />
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-salon-charcoal/95">
                  {SALON_INFO.rating} ★ Google Rating ({SALON_INFO.reviewsCount} Reviews)
                </span>
              </div>

              <div className="space-y-2">
                <span className="text-[#D4AF37] font-serif italic text-xl block">Welcome to Excellence</span>
                <h2 className="text-4xl sm:text-5xl font-serif leading-tight text-[#333333] tracking-tight">
                  Luxury Beauty & Bridal Services <span className="text-[#D4AF37]">In Hyderabad</span>
                </h2>
              </div>

              <p className="text-sm leading-relaxed text-salon-charcoal/80 max-w-xl mx-auto lg:mx-0 border-l-2 border-[#D4AF37] pl-4 italic">
                Professional beauty treatments, bridal makeup, hair styling and premium salon services tailored for the modern woman of Hyderabad.
              </p>

              <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto lg:mx-0 pt-2">
                <div className="bg-white p-4 border border-[#D4AF37]/20 shadow-xs rounded-xs text-center sm:text-left">
                  <div className="text-[#D4AF37] text-2xl font-bold font-serif">4.9 ★</div>
                  <div className="text-[10px] uppercase tracking-widest opacity-60 font-bold">Google Rating</div>
                </div>
                <div className="bg-white p-4 border border-[#D4AF37]/20 shadow-xs rounded-xs text-center sm:text-left">
                  <div className="text-[#D4AF37] text-2xl font-bold font-serif">243+</div>
                  <div className="text-[10px] uppercase tracking-widest opacity-60 font-bold">Happy Reviews</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                <a
                  href="#contact"
                  className="bg-[#333333] hover:bg-salon-gold text-white px-8 py-3.5 text-xs font-bold uppercase tracking-widest transition-all shadow-xs text-center rounded-xs"
                >
                  Book Appointment
                </a>
                <a
                  href={SALON_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#25D366] hover:bg-green-600 text-white px-8 py-3.5 text-xs font-bold tracking-widest uppercase transition-all shadow-sm text-center flex items-center justify-center gap-2 rounded-xs"
                >
                  <MessageCircle className="h-4.5 w-4.5 fill-current" /> Chat On WhatsApp
                </a>
              </div>

              {/* Verified Badge Items */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-[#F8E8EE] max-w-lg mx-auto lg:mx-0">
                <div className="flex items-center gap-2 justify-center lg:justify-start">
                  <CheckCircle className="h-4 w-4 text-[#D4AF37] shrink-0" />
                  <span className="text-[10px] md:text-xs font-semibold text-salon-charcoal/80 text-left uppercase tracking-wider">Latifabad Studio</span>
                </div>
                <div className="flex items-center gap-2 justify-center lg:justify-start">
                  <CheckCircle className="h-4 w-4 text-[#D4AF37] shrink-0" />
                  <span className="text-[10px] md:text-xs font-semibold text-salon-charcoal/80 text-left uppercase tracking-wider">Premium Imports</span>
                </div>
                <div className="flex items-center gap-2 justify-center lg:justify-start">
                  <CheckCircle className="h-4 w-4 text-[#D4AF37] shrink-0" />
                  <span className="text-[10px] md:text-xs font-semibold text-salon-charcoal/80 text-left uppercase tracking-wider">100% Hygienic</span>
                </div>
              </div>
            </div>

            {/* Hero Right Media Gallery Collage */}
            <div className="lg:col-span-5 relative mt-8 lg:mt-0">
              <div className="relative mx-auto max-w-sm sm:max-w-md">
                
                {/* Visual block */}
                <div className="aspect-[4/5] rounded-xs overflow-hidden border-8 border-white shadow-lg relative z-10 bg-salon-pink">
                  <img
                    src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop"
                    alt="Stunning Pakistani Bridal Model"
                    className="w-full h-full object-cover select-none"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle golden filter */}
                  <div className="absolute inset-0 bg-[#D4AF37]/5 pointer-events-none"></div>
                </div>

                {/* Overlaid Badge Frame */}
                <div className="absolute -inset-4 bg-[#F8E8EE]/40 rounded-xs -z-10 rotate-3 scale-105 pointer-events-none border border-[#D4AF37]/10"></div>

                {/* Tiny Experience stats bubble */}
                <div className="absolute -bottom-6 -left-6 bg-white rounded-xs p-4 shadow-md border border-[#F8E8EE] z-20 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#FFF9FB] border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37]">
                    <Award className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-salon-charcoal font-serif">4.9 Stars Rated</p>
                    <p className="text-[10px] text-salon-charcoal/60 uppercase tracking-wider font-semibold">Top Salon in Latifabad</p>
                  </div>
                </div>

                {/* Floating floral heart badge */}
                <div className="absolute top-12 -right-8 bg-white rounded-full p-3 shadow-md border border-[#F8E8EE] z-20 animate-bounce">
                  <Heart className="h-5 w-5 text-[#D4AF37] fill-[#D4AF37]" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ABOUT US SECTION */}
      <section id="about" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Visual Portfolio Collage */}
            <div className="relative">
              <div className="relative rounded-xs overflow-hidden border border-[#F8E8EE] p-2 bg-white shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1200"
                  alt="Hoor Mahal Studio Front"
                  className="w-full h-[450px] object-cover rounded-xs"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute bottom-[-24px] right-[-24px] w-52 h-52 rounded-xs overflow-hidden shadow-xl border-8 border-white hidden sm:block bg-[#FFF9FB]">
                <img
                  src="https://images.unsplash.com/photo-1620568026546-7786f272a39f?auto=format&fit=crop&q=80&w=600"
                  alt="Meticulous Makeup Artistry"
                  className="w-full h-full object-cover rounded-xs"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Descriptive Content */}
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-bold tracking-[0.2em] text-[#D4AF37] uppercase">OUR CELEBRATED HERITAGE</p>
                <h2 className="font-display font-serif text-3xl sm:text-4xl text-[#333333] leading-tight">
                  Hoor Mahal by Dil <br />
                  <span className="text-[#D4AF37] italic font-normal">Luxury Beauty Saloon</span>
                </h2>
              </div>

              <p className="text-salon-charcoal/80 leading-relaxed font-light text-base">
                Nestled near the historic Musarrat Banquet next to Ayesha Masjid, Latifabad Unit 6, Hoor Mahal by Dil is a distinguished luxury ladies beauty sanctuary. We curate an oasis of comfort, refinement, and professional beauty perfection tailored for the modern woman of Hyderabad.
              </p>

              <p className="text-salon-charcoal/70 leading-relaxed font-light text-sm">
                Under the passionate leadership of Dil, our studio has earned an unblemished reputation (holding an incredible 4.9 Stars rating across 243+ glowing reviews). We specialize in crafting dream-like South Asian bridal makeup, elegant high-fashion updos, and advanced clinical skincare solutions, strictly implementing authentic international products. We do not just apply makeup—we craft fine confidence.
              </p>

              {/* Grid of details */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-xs text-[#333333]">Bridal Specialists</h4>
                    <p className="text-[10px] text-salon-charcoal/60">HD cosmetics & expert setting</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-xs text-[#333333]">Strict Sanitation</h4>
                    <p className="text-[10px] text-salon-charcoal/60">Single-use applicators & autoclaves</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-xs text-[#333333]">Imported Products Only</h4>
                    <p className="text-[10px] text-salon-charcoal/60">MAC, Huda, Anastasia, Kryolan</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-xs text-[#333333]">Luxury Hospitality</h4>
                    <p className="text-[10px] text-salon-charcoal/60">Polite treatments & visual comfort</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex items-center gap-4">
                <a
                  href="#services"
                  className="group inline-flex items-center gap-2 text-salon-gold font-bold hover:text-salon-gold-hover text-xs uppercase tracking-widest transition-all"
                >
                  Explore Services <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 bg-salon-bg border-t border-b border-[#F8E8EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header block */}
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <p className="text-xs font-bold tracking-[0.25em] text-[#D4AF37] uppercase">CURATED SELECTION</p>
            <h2 className="font-display font-serif text-3xl sm:text-4xl text-[#333333] font-semibold">Our Professional Services</h2>
            <div className="w-16 h-0.5 bg-[#D4AF37] mx-auto"></div>
            <p className="text-salon-charcoal/65 text-xs sm:text-sm font-light">
              Meticulous care and professional precision. Click "Inquire Service" on any catalogue package to instantly preselect it in the booking inquiry below.
            </p>
          </div>

          {/* Filtering buttons */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
            {[
              { id: "all", label: "All Services" },
              { id: "makeup", label: "Bridal & Party Makeup" },
              { id: "hair", label: "Hair Dressing & Spas" },
              { id: "skin", label: "Skincare Facials" },
              { id: "beauty", label: "Grooming & Grooming Care" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-xs text-[10px] font-bold tracking-widest uppercase transition-all ${
                  activeTab === tab.id
                    ? "bg-[#333333] text-white shadow-xs"
                    : "bg-white text-[#333333] border border-[#F8E8EE] hover:bg-stone-50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Responsive Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-xs overflow-hidden border border-[#F8E8EE] flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-350 p-2 group"
              >
                
                {/* Image block */}
                <div className="h-56 overflow-hidden relative rounded-xs">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/95 text-[#D4AF37] font-bold px-3 py-1 rounded-xs text-[9px] tracking-widest uppercase border border-[#F8E8EE]/80 shadow-xs">
                    {service.duration}
                  </div>
                </div>

                {/* Service Meta Details */}
                <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="space-y-1">
                      <h3 className="font-display font-serif text-base sm:text-lg text-[#333333] font-bold group-hover:text-[#D4AF37] transition-colors">
                        {service.name}
                      </h3>
                      <p className="text-[10px] font-extrabold text-[#D4AF37] tracking-widest uppercase">
                        {service.priceDescription}
                      </p>
                    </div>
                    <p className="text-xs text-salon-charcoal/70 leading-relaxed font-light">
                      {service.description}
                    </p>
                  </div>

                  {/* Bullet features */}
                  <ul className="space-y-2 pt-4 border-t border-[#F8E8EE]">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-[11px] text-salon-charcoal/80">
                        <Sparkles className="h-3 w-3 text-[#D4AF37] shrink-0 mt-0.5 fill-current" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Booking Link Action */}
                  <button
                    onClick={() => handleCatalogInquire(service.name)}
                    className="w-full bg-[#FFF9FB] hover:bg-[#333333] border border-[#F8E8EE] hover:border-[#333333] text-[#333333] hover:text-white font-bold text-[10px] tracking-widest uppercase py-3 rounded-xs transition-all flex items-center justify-center gap-1.5"
                  >
                    Inquire Service <ChevronRight className="h-3 w-3" />
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section id="why-choose" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Header info */}
            <div className="lg:col-span-12 xl:col-span-5 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-bold tracking-[0.2em] text-[#D4AF37] uppercase">UNCOMPROMISED EXCELLENCE</p>
                <h2 className="font-display font-serif text-3xl sm:text-4xl text-[#333333] leading-tight">
                  Why Discerning Ladies Choose Us
                </h2>
                <p className="text-salon-charcoal/70 text-xs sm:text-sm font-light leading-relaxed">
                  Every brushstroke, every facial skin prep, and every hair clinician treatment is tailored to celebrate you. Discover why we hold the supreme standard in Latifabad.
                </p>
              </div>

              {/* Reviews Stats Badge Card */}
              <div className="p-6 rounded-xs bg-[#FFF9FB] border border-[#F8E8EE] flex items-center gap-5">
                <div className="w-16 h-16 rounded-full bg-white text-[#D4AF37] flex items-center justify-center font-display font-black text-2xl shadow-xs border border-[#F8E8EE]">
                  4.9
                </div>
                <div>
                  <div className="flex text-[#D4AF37] gap-0.5 mb-1">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    <Star className="h-3.5 w-3.5 fill-current" />
                    <Star className="h-3.5 w-3.5 fill-current" />
                    <Star className="h-3.5 w-3.5 fill-current" />
                    <Star className="h-3.5 w-3.5 fill-current" />
                  </div>
                  <h4 className="font-bold text-xs text-[#333333]">243+ Verified Reviews</h4>
                  <p className="text-[10px] text-salon-charcoal/60 uppercase tracking-widest font-bold">Highest Google rating in Hyderabad, Sindh</p>
                </div>
              </div>
            </div>

            {/* Right Grid of Core Pillars */}
            <div className="lg:col-span-12 xl:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div className="p-6 rounded-xs bg-salon-bg border border-[#F8E8EE] hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full bg-salon-pink/80 text-[#D4AF37] flex items-center justify-center mb-4 shrink-0">
                  <Star className="h-5 w-5 stroke-[1.5]" />
                </div>
                <h3 className="font-bold text-base text-[#333333] mb-1">Experienced Artists</h3>
                <p className="text-salon-charcoal/70 text-xs leading-relaxed font-light">
                  Dil and top beauty artisans are skilled in the most detailed contoured traditional bridal makeups and modern events styling.
                </p>
              </div>

              <div className="p-6 rounded-xs bg-salon-bg border border-[#F8E8EE] hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full bg-salon-pink/80 text-[#D4AF37] flex items-center justify-center mb-4 shrink-0">
                  <Sparkles className="h-5 w-5 stroke-[1.5]" />
                </div>
                <h3 className="font-bold text-base text-[#333333] mb-1">Elite Branded Products</h3>
                <p className="text-salon-charcoal/70 text-xs leading-relaxed font-light">
                  We strictly practice skin safety by employing top imported products (MAC, Huda, Morphe, Kryolan, NARS) with long-lasting flawless finishes.
                </p>
              </div>

              <div className="p-6 rounded-xs bg-salon-bg border border-[#F8E8EE] hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full bg-salon-pink/80 text-[#D4AF37] flex items-center justify-center mb-4 shrink-0">
                  <Heart className="h-5 w-5 stroke-[1.5]" />
                </div>
                <h3 className="font-bold text-base text-[#333333] mb-1">Strict Hygiene Protocols</h3>
                <p className="text-salon-charcoal/70 text-xs leading-relaxed font-light">
                  Pre-sanitized grooming brushes, freshly laundered cape towels, and dynamic clinical sterilizers are the core standard before each procedure.
                </p>
              </div>

              <div className="p-6 rounded-xs bg-salon-bg border border-[#F8E8EE] hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full bg-salon-pink/80 text-[#D4AF37] flex items-center justify-center mb-4 shrink-0">
                  <Smile className="h-5 w-5 stroke-[1.5]" />
                </div>
                <h3 className="font-bold text-base text-[#333333] mb-1">Empathetic Consults</h3>
                <p className="text-salon-charcoal/70 text-xs leading-relaxed font-light">
                  We prioritize hearing your aesthetic preferences and analyzing your delicate skin sensitivities prior to initiating any treatment.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* PORTFOLIO GALLERY SECTION */}
      <section id="gallery" className="py-24 bg-salon-bg border-t border-b border-[#F8E8EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header titles */}
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <p className="text-xs font-bold tracking-[0.2em] text-[#D4AF37] uppercase">VALUABLE PORTFOLIO</p>
            <h2 className="font-display font-serif text-3xl sm:text-4xl text-[#333333] font-semibold">Our Elegant Captures</h2>
            <div className="w-16 h-0.5 bg-[#D4AF37] mx-auto"></div>
            <p className="text-salon-charcoal/65 text-xs sm:text-sm font-light">
              Witness the authentic visual artistry of transformations from actual brides and skincare clients in our Latifabad Unit 6 boutique.
            </p>
          </div>

          {/* Filtering buttons */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
            {[
              { id: "all", label: "All Portfolio" },
              { id: "bridal", label: "Bridal Shoots" },
              { id: "makeup", label: "Makeup Details" },
              { id: "hair", label: "Hair Waves" },
              { id: "skin", label: "Skincare Facials" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveGalleryTab(tab.id)}
                className={`px-4.5 py-2.5 rounded-xs text-[10px] font-bold tracking-widest uppercase transition-all ${
                  activeGalleryTab === tab.id
                    ? "bg-[#333333] text-white shadow-xs"
                    : "bg-white text-[#333333] border border-[#F8E8EE] hover:bg-stone-50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Gallery Items Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item) => (
              <div
                key={item.id}
                onClick={() => setLightboxItem({ src: item.image, title: item.title, category: item.category })}
                className="group relative rounded-xs overflow-hidden aspect-square border border-[#F8E8EE] shadow-xs cursor-pointer bg-white p-2"
              >
                <div className="w-full h-full overflow-hidden rounded-xs relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* On Hover details display overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6">
                    <span className="text-[9px] uppercase tracking-[0.2em] text-[#D4AF37] font-extrabold font-sans">
                      {item.category}
                    </span>
                    <h3 className="font-display font-serif text-white text-base font-semibold mt-1">
                      {item.title}
                    </h3>
                    <p className="text-[10px] text-stone-300 font-light italic mt-1 flex items-center gap-1 font-sans">
                      Click to enlarge preview <ChevronRight className="h-3 w-3" />
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* LIGHTBOX POPUP COMPONENT */}
      {lightboxItem && (
        <div className="fixed inset-0 bg-salon-charcoal/95 backdrop-blur-md z-50 flex flex-col items-center justify-center p-4">
          <button
            onClick={() => setLightboxItem(null)}
            className="absolute top-6 right-6 text-white hover:text-salon-gold transition-colors p-2 focus:outline-none"
            aria-label="Close Lightbox"
          >
            <X className="h-8 w-8" />
          </button>
          
          <div className="max-w-3xl w-full max-h-[75vh] rounded-2xl overflow-hidden shadow-2xl bg-black flex items-center justify-center border border-white/10">
            <img
              src={lightboxItem.src}
              alt={lightboxItem.title}
              className="max-w-full max-h-[75vh] object-contain"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="text-center mt-4 space-y-1">
            <span className="text-xs text-[#D4AF37] uppercase tracking-[0.25em] font-extrabold block">
              {lightboxItem.category}
            </span>
            <h3 className="text-white font-display text-xl font-semibold">
              {lightboxItem.title}
            </h3>
            <p className="text-xs text-stone-300 italic">Authentic Hoor Mahal transformation</p>
          </div>
        </div>
      )}

      {/* CLIENT TESTIMONIALS */}
      <section id="testimonials" className="py-24 bg-[#FFF9FB] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <p className="text-xs font-bold tracking-[0.2em] text-[#D4AF37] uppercase">HEARTFELT EXPERIENCES</p>
            <h2 className="font-display font-serif text-3xl sm:text-4xl text-[#333333] font-semibold">What Hyderabad Ladies Say</h2>
            <div className="w-16 h-0.5 bg-[#D4AF37] mx-auto"></div>
          </div>

          {/* Cards columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((review) => (
              <div
                key={review.id}
                className="p-8 rounded-xs bg-salon-bg border border-[#F8E8EE] flex flex-col justify-between relative hover:shadow-md transition-all duration-300"
              >
                <span className="font-serif text-[#F8E8EE] text-8xl absolute top-2 left-4 select-none leading-none opacity-55 pointer-events-none">
                  “
                </span>
                
                <div className="space-y-4 relative z-10">
                  {/* Testimonial Stars */}
                  <div className="flex text-[#D4AF37] gap-0.5">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current text-[#D4AF37]" />
                    ))}
                  </div>
                  
                  <p className="text-salon-charcoal/85 leading-relaxed text-sm font-light italic">
                    "{review.comment}"
                  </p>
                </div>

                <div className="flex items-center gap-4 pt-4 mt-6 border-t border-[#F8E8EE] relative z-10">
                  <div className="w-10 h-10 rounded-full bg-salon-pink text-[#D4AF37] flex items-center justify-center font-bold text-xs uppercase shadow-inner">
                    {review.name.slice(0, 2)}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-xs text-salon-charcoal">{review.name}</h4>
                    <p className="text-[10px] text-salon-charcoal/50">{review.role}</p>
                    <p className="text-[9px] text-[#D4AF37] font-semibold mt-0.5">{review.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FAQS ACCORDION */}
      <section className="py-20 bg-salon-bg border-t border-[#F8E8EE]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h3 className="font-display font-serif text-2xl sm:text-3xl text-center text-[#333333] mb-10">Frequently Asked Questions</h3>
          
          <div className="space-y-4">
            {FAQS.map((faq, index) => (
              <div key={index} className="bg-white border border-[#F8E8EE] rounded-xs overflow-hidden shadow-xs">
                <button
                  onClick={() => setFaqExpanded(faqExpanded === index ? null : index)}
                  className="w-full flex justify-between items-center px-6 py-5 font-bold text-xs sm:text-sm text-[#333333] hover:text-[#D4AF37] transition-colors text-left focus:outline-none"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#D4AF37] transition-transform duration-300 ${
                      faqExpanded === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {faqExpanded === index && (
                  <div className="px-6 pb-5 text-xs text-salon-charcoal/70 leading-relaxed font-light border-t border-salon-bg pt-1">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT & DIRECT BOOKING FORM SECTION */}
      <section id="contact" className="py-24 bg-white border-t border-[#F8E8EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Contact Information Card details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <span className="text-xs font-bold tracking-[0.2em] text-[#D4AF37] uppercase">FIND YOUR PALACE</span>
                <h2 className="font-display font-serif text-3xl text-[#333333]">Get In Touch</h2>
                <p className="text-salon-charcoal/70 text-xs sm:text-sm font-light leading-relaxed">
                  We look forward to hosting you for hair pampering, relaxing facial times, or bridal slot checkups. Reach us directly near the beautiful Musarrat banquet hall in Latifabad.
                </p>
              </div>

              <div className="space-y-5 bg-salon-bg/40 p-6 rounded-xs border border-[#F8E8EE]">
                
                {/* Physical Location Address */}
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-xs text-[#333333]">Salon Address Location</h4>
                    <p className="text-[11px] text-salon-charcoal/80 mt-0.5 leading-relaxed font-medium">
                      {SALON_INFO.location}
                    </p>
                  </div>
                </div>

                {/* Direct Calling options */}
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-xs text-[#333333]">Phone & Call Inquiries</h4>
                    <p className="text-[11px] text-salon-charcoal/80 mt-0.5 font-medium">
                      {SALON_INFO.phone}
                    </p>
                  </div>
                </div>

                {/* Operating hours */}
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-xs text-[#333333]">Studio Timings</h4>
                    <p className="text-[11px] text-salon-charcoal/80 mt-0.5 font-medium">
                      {SALON_INFO.timings}
                    </p>
                  </div>
                </div>

              </div>

              {/* Direct call / WhatsApp action rows */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${SALON_INFO.phoneRaw}`}
                  className="bg-salon-pink/60 hover:bg-salon-pink text-[#333333] flex-1 py-3.5 px-4 rounded-xs font-bold text-xs text-center tracking-wider uppercase transition-all flex items-center justify-center gap-2 shadow-xs"
                >
                  <Phone className="h-4.5 w-4.5 text-[#D4AF37]" /> Call Salon
                </a>
                <a
                  href={SALON_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#25D366] hover:bg-green-600 text-white flex-1 py-3.5 px-4 rounded-xs font-bold text-xs text-center tracking-wider uppercase transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <MessageCircle className="h-4.5 w-4.5 fill-current" /> WhatsApp Chat
                </a>
              </div>

              {/* Live Interactive Map Iframe Embed for Hyderabad */}
              <div className="rounded-xs overflow-hidden border border-[#F8E8EE] shadow-md h-60 w-full relative">
                <iframe
                  src="https://maps.google.com/maps?q=Latifabad%20Unit%2006%20Bunglow%206%20Musarrat%20Banquet%20Hyderabad&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="absolute inset-0 w-full h-full border-none"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  title="Hoor Mahal Studio Map Location"
                ></iframe>
              </div>

            </div>

            {/* Dedicated smart inquiry lead-generator form card */}
            <div
              className="lg:col-span-7 bg-salon-bg p-8 sm:p-10 rounded-xs border border-[#F8E8EE] shadow-xs relative"
              id="booking-card"
            >
              <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#D4AF37] text-white flex items-center justify-center shadow-lg">
                <Sparkles className="h-4.5 w-4.5 fill-current" />
              </div>

              <h3 className="font-display font-serif text-2xl text-[#333333] font-semibold mb-1">
                Schedule Inquiry Consultation
              </h3>
              <p className="text-xs text-salon-charcoal/70 leading-relaxed mb-6 font-light">
                Fill in your preferred date, name, and service. Press submit to immediately load your inquiry format message directly inside your WhatsApp app, ready to dispatch to Dil!
              </p>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Your Name */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-[#333333] flex items-center gap-1">
                      <User className="h-3 w-3 text-[#D4AF37]" /> Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ayesha Khan"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full bg-white border border-[#F8E8EE] rounded-xs px-4 py-3 text-xs focus:ring-1 focus:ring-[#D4AF37] focus:outline-none placeholder:text-stone-300 text-[#333333]"
                    />
                  </div>

                  {/* Phone Number */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-[#333333] flex items-center gap-1">
                      <Phone className="h-3 w-3 text-[#D4AF37]" /> Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +92 300 1234567"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      className="w-full bg-white border border-[#F8E8EE] rounded-xs px-4 py-3 text-xs focus:ring-1 focus:ring-[#D4AF37] focus:outline-none placeholder:text-stone-300 text-[#333333]"
                    />
                  </div>

                </div>

                {/* Services Choose */}
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#333333] flex items-center gap-1">
                    <Sparkles className="h-3 w-3 text-[#D4AF37]" /> Desired Makeup / Treatment Service *
                  </label>
                  <select
                    required
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full bg-white border border-[#F8E8EE] rounded-xs px-4 py-3 text-xs focus:ring-1 focus:ring-[#D4AF37] focus:outline-none text-[#333333]"
                  >
                    <option value="">-- Choose Catalogue Package --</option>
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name} ({s.priceDescription})
                      </option>
                    ))}
                    <option value="Special Custom Consultation">Special Bridal & Skin Custom Consultation</option>
                  </select>
                </div>

                {/* Scheduling dates & times */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Date Input */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-[#333333] flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-[#D4AF37]" /> Preferred Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full bg-white border border-[#F8E8EE] rounded-xs px-4 py-3 text-xs focus:ring-1 focus:ring-[#D4AF37] focus:outline-none text-[#333333]"
                    />
                  </div>

                  {/* Time dropdown */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-[#333333] flex items-center gap-1">
                      <Clock className="h-3 w-3 text-[#D4AF37]" /> Ideal Time slot *
                    </label>
                    <select
                      required
                      value={bookingTime}
                      onChange={(e) => setBookingTime(e.target.value)}
                      className="w-full bg-white border border-[#F8E8EE] rounded-xs px-4 py-3 text-xs focus:ring-1 focus:ring-[#D4AF37] focus:outline-none text-[#333333]"
                    >
                      <option value="">-- Choose Slot --</option>
                      <option value="11:30 AM">11:30 AM (Early Day)</option>
                      <option value="01:30 PM">01:30 PM (Mid Day)</option>
                      <option value="03:00 PM">03:00 PM (Afternoon)</option>
                      <option value="05:30 PM">05:30 PM (Late Afternoon)</option>
                      <option value="07:30 PM">07:30 PM (Evening slot)</option>
                    </select>
                  </div>

                </div>

                {/* Special commentary */}
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#333333]">
                    Skin / Hair sensitivities & custom requests
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Skin is sensitive to perfume / want to bring my own hair extensions"
                    value={specialNotes}
                    onChange={(e) => setSpecialNotes(e.target.value)}
                    className="w-full bg-white border border-[#F8E8EE] rounded-xs px-4 py-3 text-xs focus:ring-1 focus:ring-[#D4AF37] focus:outline-none placeholder:text-stone-300 text-[#333333]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#333333] hover:bg-[#D4AF37] text-white py-3.5 px-6 rounded-xs font-bold text-xs tracking-widest uppercase transition-all shadow-md flex items-center justify-center gap-2 hover:-translate-y-0.5 cursor-pointer mt-4"
                >
                  <MessageCircle className="h-5 w-5 fill-current" /> Send Booking to WhatsApp
                </button>
              </form>

              {/* Custom dynamic visual feedback toast */}
              {showFormToast && (
                <div className="absolute inset-0 bg-white/95 rounded-xs flex flex-col justify-center items-center p-8 text-center space-y-4 animate-fade-in z-10">
                  <div className="w-16 h-16 bg-salon-pink text-[#D4AF37] text-2xl rounded-full flex items-center justify-center animate-bounce">
                    <Sparkles className="h-8 w-8 fill-current" />
                  </div>
                  <h4 className="font-display font-serif text-xl text-[#333333] font-semibold">Formulating WhatsApp Message</h4>
                  <p className="text-xs text-salon-charcoal/70 max-w-sm font-light">
                    Your inquiry parameters are successfully compiled. Redirecting to WhatsApp to start your luxury consultation session...
                  </p>
                  <div className="h-1 bg-salon-pink w-40 rounded-full overflow-hidden">
                    <div className="bg-[#D4AF37] h-full w-2/3 rounded-full animate-pulse"></div>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#333333] text-white pt-16 pb-12 mt-auto border-t border-[#F8E8EE]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Branding Column */}
            <div className="md:col-span-2 space-y-4">
              <h4 className="font-display font-serif text-2xl tracking-[0.15em] text-[#F8E8EE] font-bold">HOOR MAHAL</h4>
              <p className="text-xs text-stone-300 leading-relaxed max-w-sm font-light">
                Premium luxury beauty and bridal salon. Under specialized management and professional beauty care standards. Serving custom radiance with love in Hyderabad, Pakistan.
              </p>
              
              {/* Social links handles */}
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xs bg-[#FFF9FB]/5 hover:bg-[#D4AF37] text-white flex items-center justify-center transition-all border border-stone-700 hover:border-[#D4AF37]"
                  aria-label="Facebook Link"
                >
                  <ThumbsUp className="h-4.5 w-4.5" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xs bg-[#FFF9FB]/5 hover:bg-[#D4AF37] text-white flex items-center justify-center transition-all border border-stone-700 hover:border-[#D4AF37]"
                  aria-label="Instagram Link"
                >
                  <ImageIcon className="h-4.5 w-4.5" />
                </a>
                <a
                  href={SALON_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xs bg-[#FFF9FB]/5 hover:bg-[#D4AF37] text-white flex items-center justify-center transition-all border border-stone-700 hover:border-[#D4AF37]"
                  aria-label="WhatsApp Link"
                >
                  <MessageCircle className="h-4.5 w-4.5 fill-current" />
                </a>
              </div>
            </div>

            {/* Quick Links Column */}
            <div className="space-y-4 col-span-1">
              <h5 className="font-bold text-[10px] md:text-xs uppercase tracking-[0.2em] text-[#D4AF37]">Quick Navigation</h5>
              <ul className="space-y-2.5 text-xs text-stone-300 font-light">
                <li><a href="#about" className="hover:text-[#D4AF37] transition-colors font-sans">Our History</a></li>
                <li><a href="#services" className="hover:text-[#D4AF37] transition-colors font-sans">Services Catalogue</a></li>
                <li><a href="#why-choose" className="hover:text-[#D4AF37] transition-colors font-sans">Why Hoor Mahal</a></li>
                <li><a href="#gallery" className="hover:text-[#D4AF37] transition-colors font-sans">Salon Captures</a></li>
                <li><a href="#testimonials" className="hover:text-[#D4AF37] transition-colors font-sans">Reviews & Testimonials</a></li>
              </ul>
            </div>

            {/* Contact details list */}
            <div className="space-y-4 col-span-1">
              <h5 className="font-bold text-[10px] md:text-xs uppercase tracking-[0.2em] text-[#D4AF37]">Boutique Details</h5>
              <p className="text-xs text-stone-300 leading-relaxed font-light">
                Bungalow # 6, next to Ayesha Masjid, Latifabad Unit 6, Hyderabad, Pakistan
              </p>
              <p className="text-xs font-bold text-[#F8E8EE]">
                Call Us: {SALON_INFO.phone}
              </p>
            </div>

          </div>

          <div className="border-t border-stone-800 mt-12 pt-8 text-center text-[11px] text-stone-400 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; 2026 Hoor Mahal by Dil Luxury Beauty Saloon. All rights reserved.</p>
            <p className="font-light">
              Crafted in premium light luxury aesthetic, customized for local businesses in Hyderabad, Sindh.
            </p>
          </div>
        </div>
      </footer>

      {/* FLOAT QUICK WHATSAPP ICON */}
      <div className="fixed bottom-6 right-6 z-40 group pointer-events-auto">
        <a
          href={SALON_INFO.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="w-14 h-14 bg-[#25D366] hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-2xl transition-transform duration-300 transform hover:scale-110"
          aria-label="Direct WhatsApp Message Bubble"
        >
          <MessageCircle className="h-7 w-7 fill-current" />
        </a>
      </div>


      {/* GITHUB PAGES EXPORTER SLIDE OUT/MODAL DIALOG */}
      {showExporter && (
        <div className="fixed inset-0 bg-[#333333]/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xs overflow-hidden w-full max-w-5xl h-[85vh] flex flex-col shadow-2xl border border-[#F8E8EE] scale-95 transition-transform duration-300">
            
            {/* Modal Header */}
            <div className="bg-[#FFF9FB] border-b border-[#F8E8EE] px-6 py-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="bg-[#D4AF37] text-white p-2.5 rounded-xs">
                  <Copy className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display font-serif text-lg sm:text-xl font-bold text-[#333333]">GitHub Pages Code Exporter</h3>
                  <p className="text-[10px] text-salon-charcoal/60 uppercase tracking-widest font-bold">Raw Copy Ready Vanilla Webpage</p>
                </div>
              </div>
              
              {/* Close Button */}
              <button
                onClick={() => setShowExporter(false)}
                className="p-1.5 hover:bg-salon-pink rounded-full transition-colors text-salon-charcoal focus:outline-none"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Modal Info Description instructions */}
            <div className="px-6 py-4 bg-amber-50 text-amber-900 border-b border-amber-100 flex items-start gap-2.5 text-xs">
              <Info className="h-5 w-5 text-[#D4AF37] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">How to deploy onto your GitHub Pages repository:</p>
                <ol className="list-decimal pl-4 mt-1 space-y-1 font-light">
                  <li>Create a new public repository on GitHub (e.g. <code>hoor-mahal-salon</code>).</li>
                  <li>In your workspace, create three files: <code>index.html</code>, <code>style.css</code>, and <code>script.js</code>.</li>
                  <li>Copy and paste the equivalent code blocks from below into each file.</li>
                  <li>Commit and push the files, then turn on <strong>GitHub Pages</strong> from the repository Settings menu!</li>
                </ol>
              </div>
            </div>

            {/* Tabs Selector list */}
            <div className="flex border-b border-[#F8E8EE] bg-salon-bg">
              {[
                { id: "html", label: "index.html", desc: "Main Structure & Meta tags" },
                { id: "css", label: "style.css", desc: "Custom style overrides" },
                { id: "js", label: "script.js", desc: "Booking logic & Accoridon triggers" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setExporterActiveTab(tab.id as any)}
                  className={`flex-1 text-center py-4 px-3 border-b-2 font-bold text-xs uppercase tracking-wider transition-all ${
                    exporterActiveTab === tab.id
                      ? "border-[#D4AF37] text-[#D4AF37] bg-white"
                      : "border-transparent text-salon-charcoal/50 hover:text-salon-charcoal hover:bg-[#F8E8EE]/40"
                  }`}
                >
                  <p className="font-mono">{tab.label}</p>
                  <p className="text-[9px] font-sans font-light normal-case text-stone-400 mt-0.5">{tab.desc}</p>
                </button>
              ))}
            </div>

            {/* Code display frame */}
            <div className="flex-1 overflow-y-auto p-6 bg-slate-900 text-slate-100 font-mono text-xs relative">
              
              {/* Copy action floating indicator button */}
              <button
                onClick={() => {
                  const toCopy =
                    exporterActiveTab === "html"
                      ? VANILLA_HTML
                      : exporterActiveTab === "css"
                      ? VANILLA_CSS
                      : VANILLA_JS;
                  handleCopy(toCopy, exporterActiveTab);
                }}
                className="absolute top-4 right-4 bg-[#333333] border border-stone-700 hover:bg-[#D4AF37] text-white py-2 px-4 rounded-xs flex items-center gap-1.5 text-xs font-bold font-sans tracking-wide transition-all active:scale-95 shadow-md cursor-pointer"
              >
                {copiedText === exporterActiveTab ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-300" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#D4AF37]" /> Copy Entire Code
                  </>
                )}
              </button>

              <pre className="whitespace-pre overflow-x-auto selection:bg-slate-700 pt-8">
                {exporterActiveTab === "html"
                  ? VANILLA_HTML
                  : exporterActiveTab === "css"
                  ? VANILLA_CSS
                  : VANILLA_JS}
              </pre>
            </div>

            {/* Modal Footer actions */}
            <div className="bg-[#FFF9FB] border-t border-[#F8E8EE] px-6 py-4 flex flex-wrap justify-between items-center gap-4 text-xs font-sans">
              <p className="text-salon-charcoal/65">
                Every line of code is fully responsive, optimized for mobile screens, SEO-friendly, and integrates live WhatsApp messaging!
              </p>
              <button
                onClick={() => setShowExporter(false)}
                className="bg-[#333333] hover:bg-stone-800 text-white font-bold py-2.5 px-6 rounded-xs uppercase tracking-wider text-[10px]"
              >
                Close Panel
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
