import React, { useState, useEffect } from 'react';
import { scrollToTop } from '../lib/scroll';
import Logo from './Logo';
import { motion, AnimatePresence } from 'motion/react';
import Footer from './Footer';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Check,
  Send,
  ArrowRight,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Facebook,
  Linkedin,
  Instagram,
  Youtube,
  ExternalLink
} from 'lucide-react';

interface ContactPageProps {
  onBackToHome: () => void;
  openModal: (type: 'quote' | 'about' | 'services' | 'projects' | 'contact' | null) => void;
  currentNav: 'home' | 'projects' | 'services' | 'contact' | 'profile' | 'gallery' | 'video' | 'faq';
  setCurrentNav: (val: 'home' | 'projects' | 'services' | 'contact' | 'profile' | 'gallery' | 'video' | 'faq') => void;
  setAboutActiveTab?: (tab: 'profile' | 'gallery' | 'video' | 'faq') => void;
}

export default function ContactPage({
  onBackToHome,
  openModal,
  currentNav,
  setCurrentNav,
  setAboutActiveTab
}: ContactPageProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const [isMobileAboutOpen, setIsMobileAboutOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSent, setIsSent] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 20);
        ticking = false;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      alert('Please complete all required fields.');
      return;
    }
    setIsSent(true);
  };

  const navItems = [
    { 
      label: 'Home', 
      action: () => { 
        setCurrentNav('home');
        onBackToHome();
        scrollToTop();
        setIsMobileMenuOpen(false);
      }, 
      active: false 
    },
    { 
      label: 'About Us', 
      action: () => {
        if (setAboutActiveTab) setAboutActiveTab('profile');
        openModal('about');
        setIsMobileMenuOpen(false);
      },
      hasDropdown: true,
    },
    { 
      label: 'Services', 
      action: () => {
        setCurrentNav('services');
        scrollToTop();
        setIsMobileMenuOpen(false);
      }, 
      active: false 
    },
    { 
      label: 'Projects', 
      action: () => { 
        setCurrentNav('projects');
        scrollToTop();
        setIsMobileMenuOpen(false);
      }, 
      active: false 
    },
    { 
      label: 'Contact', 
      action: () => {
        scrollToTop();
        setIsMobileMenuOpen(false);
      },
      active: true
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 relative font-sans overflow-x-hidden select-none flex flex-col">
      
      {/* ==================== HEADER NAVBAR ==================== */}
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white border-b border-neutral-200/80 py-4 shadow-sm' 
            : 'bg-white py-6 md:py-8 border-b border-neutral-200/60'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-16 flex items-center justify-between">
          
          {/* Brand Logo & Name */}
          <div 
            onClick={() => {
              setCurrentNav('home');
              onBackToHome();
              scrollToTop();
            }}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <Logo className="h-10 md:h-11 transition-transform duration-500 group-hover:scale-105" />

            <div className="flex flex-col">
              <span className="font-display font-black text-xl md:text-2xl text-neutral-900 tracking-wide uppercase leading-none">
                MUJ
              </span>
              <span className="tracking-[0.24em] text-[8px] md:text-[9.5px] text-neutral-500 uppercase font-sans font-medium mt-1 leading-none">
                CONSTRUCTION
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {navItems.map((item, idx) => {
              const isAboutUs = item.label === 'About Us';
              return (
                <div 
                  key={idx}
                  className="relative"
                  onMouseEnter={() => {
                    if (isAboutUs) setIsAboutDropdownOpen(true);
                  }}
                  onMouseLeave={() => {
                    if (isAboutUs) setIsAboutDropdownOpen(false);
                  }}
                >
                  <button
                    onClick={() => {
                      if (isAboutUs) {
                        setIsAboutDropdownOpen(!isAboutDropdownOpen);
                      } else {
                        item.action();
                      }
                    }}
                    className={`font-sans text-xs md:text-sm font-semibold tracking-wide transition-colors py-1 cursor-pointer flex items-center gap-1 group bg-transparent border-none ${
                      item.active ? 'text-[#0156C5]' : 'text-neutral-600 hover:text-[#0156C5]'
                    }`}
                  >
                    <span className="relative">
                      {item.label}
                      {item.active ? (
                        <div className="absolute -bottom-2 left-0 right-0 h-[2px] flex">
                          <div className="w-1/2 h-full bg-[#FF1E27]" />
                          <div className="w-1/2 h-full bg-[#0156C5]" />
                        </div>
                      ) : (
                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 group-hover:w-full h-[2px] bg-[#0156C5]/60 transition-all duration-300 origin-center" />
                      )}
                    </span>
                    {item.hasDropdown && (
                      <ChevronDown size={12} className="text-neutral-500 group-hover:text-[#0156C5] transition-colors" />
                    )}
                  </button>

                  {/* Dropdown Menu for About Us */}
                  {isAboutUs && (
                    <AnimatePresence>
                      {isAboutDropdownOpen && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.98 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-white border border-neutral-200/80 rounded-lg shadow-xl py-2 z-50 text-left"
                        >
                          {[
                            { label: 'Our Profile', tab: 'profile' },
                            { label: 'Gallery', tab: 'gallery' },
                            { label: 'Video Gallery', tab: 'video' },
                            { label: 'FAQ', tab: 'faq' },
                          ].map((subItem, sIdx) => (
                            <button
                              key={sIdx}
                              onClick={() => {
                                if (subItem.tab === 'profile') {
                                  setCurrentNav('profile');
                                  scrollToTop();
                                } else if (subItem.tab === 'gallery') {
                                  setCurrentNav('gallery');
                                  scrollToTop();
                                } else if (subItem.tab === 'video') {
                                  setCurrentNav('video');
                                  scrollToTop();
                                } else if (subItem.tab === 'faq') {
                                  setCurrentNav('faq');
                                  scrollToTop();
                                } else {
                                  if (setAboutActiveTab) setAboutActiveTab(subItem.tab as any);
                                  openModal('about');
                                }
                                setIsAboutDropdownOpen(false);
                              }}
                              className="w-full text-left px-5 py-2.5 text-xs text-neutral-700 hover:text-[#0156C5] hover:bg-neutral-50 transition-colors font-medium bg-white border-none"
                            >
                              {subItem.label}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Action Trigger in Header Placeholder */}
          <div className="hidden lg:block w-[142px] invisible shrink-0"></div>

          {/* Hamburger Menu Mobile */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-neutral-800 hover:text-[#0156C5] transition-colors cursor-pointer bg-transparent border-none"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden fixed top-[73px] md:top-[89px] left-0 right-0 bg-white border-b border-neutral-200 z-30 shadow-lg overflow-hidden text-left"
          >
            <div className="px-6 py-8 flex flex-col gap-5">
              {navItems.map((item, idx) => {
                const isAboutUs = item.label === 'About Us';
                return (
                  <div key={idx} className="flex flex-col gap-2">
                    <button
                      onClick={() => {
                        if (isAboutUs) {
                          setIsMobileAboutOpen(!isMobileAboutOpen);
                        } else {
                          item.action();
                        }
                      }}
                      className={`font-sans text-sm font-bold tracking-wider uppercase text-left w-full py-1 bg-transparent border-none ${
                        item.active ? 'text-[#0156C5]' : 'text-neutral-700'
                      } flex justify-between items-center`}
                    >
                      <span>{item.label}</span>
                      {isAboutUs && (
                        <ChevronDown 
                          size={16} 
                          className={`text-neutral-500 transform transition-transform ${isMobileAboutOpen ? 'rotate-180' : ''}`} 
                        />
                      )}
                    </button>

                    {/* About Us Submenu for Mobile */}
                    {isAboutUs && isMobileAboutOpen && (
                      <div className="pl-4 border-l border-neutral-200/80 flex flex-col gap-3 py-1 mt-1">
                        {[
                          { label: 'Our Profile', tab: 'profile' },
                          { label: 'Gallery', tab: 'gallery' },
                          { label: 'Video Gallery', tab: 'video' },
                          { label: 'FAQ', tab: 'faq' },
                        ].map((subItem, sIdx) => (
                          <button
                            key={sIdx}
                            onClick={() => {
                              if (subItem.tab === 'profile') {
                                setCurrentNav('profile');
                                scrollToTop();
                              } else if (subItem.tab === 'gallery') {
                                setCurrentNav('gallery');
                                scrollToTop();
                              } else if (subItem.tab === 'video') {
                                setCurrentNav('video');
                                scrollToTop();
                              } else if (subItem.tab === 'faq') {
                                setCurrentNav('faq');
                                scrollToTop();
                              } else {
                                if (setAboutActiveTab) setAboutActiveTab(subItem.tab as any);
                                openModal('about');
                              }
                              setIsMobileMenuOpen(false);
                            }}
                            className="text-left text-xs font-semibold text-neutral-500 hover:text-[#0156C5] py-1 bg-transparent border-none"
                          >
                            {subItem.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <button
                onClick={() => {
                  openModal('quote');
                  setIsMobileMenuOpen(false);
                }}
                className="w-full bg-[#0156C5] hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider py-4 rounded-lg mt-4 shadow-md transition-colors border-none"
              >
                Estimate Proposal
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== MAIN CONTENT AREA ==================== */}
      <main className="flex-1 pt-20 md:pt-24 pb-20">
        
        {/* 1. Page Header (Hero Section) */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
          <section 
            className="w-full h-[320px] md:h-[380px] min-h-[40vh] relative overflow-hidden rounded-2xl shadow-md bg-cover bg-center bg-no-repeat flex items-center"
            style={{
              backgroundImage: `url('https://res.cloudinary.com/dmk3615za/image/upload/v1782985425/contact2_hero_jfl8hx.jpg')`
            }}
          >
            {/* Left-to-Right Dark Gradient Overlay */}
            <div className="bg-gradient-to-r from-[#011328]/95 via-[#011328]/60 to-transparent absolute inset-0 z-0" />

            {/* Content Elements - Left-shifted via wrapper width constraint while remaining internally centered */}
            <div className="w-full h-full flex flex-col justify-center relative z-10 px-6 md:px-12">
              <div className="mr-auto w-full lg:w-[55%] flex flex-col justify-center items-center text-center gap-3">
                <span className="text-xs md:text-sm font-mono uppercase tracking-[0.25em] text-[#4FA3E3] font-bold block">
                  GET IN TOUCH
                </span>
                <h1 className="font-display text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
                  CONTACT OUR TEAM
                </h1>
                
                {/* Red Accent Line */}
                <div className="w-12 h-[3px] bg-red-600 mt-1 mx-auto" />

                <p className="text-gray-200 text-sm max-w-2xl leading-relaxed">
                  Have a project or partnership inquiry? Reach out to our expert operations, engineering, and support teams. We're here to turn your specifications into reality.
                </p>
              </div>
            </div>
          </section>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-16 w-full">
          
          {/* 2. Main Contact Section (2-Column Grid) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12 text-left">
            
            {/* Left Column (Contact Information - spans 5 columns on large screens) */}
            <div className="lg:col-span-5 space-y-8 flex flex-col justify-start">
              <div className="space-y-3">
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#0156C5] font-extrabold block">
                  OFFICE CHANNELS
                </span>
                <h2 className="font-display font-semibold text-2xl md:text-3xl text-[#021B4E] uppercase tracking-tight">
                  Contact Information
                </h2>
                <div className="w-12 h-1 bg-[#FF1E27]" />
                <p className="text-sm text-neutral-500 leading-relaxed max-w-md pt-2">
                  Connect directly with our engineering, procurement, and operations divisions at MUJ Group. Feel free to reach out via phone, email, or by visiting our regional office.
                </p>
              </div>

              <div className="space-y-8 pt-4">
                {/* Office/Location Block */}
                <div className="flex gap-5 items-start group">
                  <div className="p-4 bg-[#0156C5]/10 text-[#0156C5] rounded-xl transition-all group-hover:bg-[#0156C5] group-hover:text-white duration-300 shadow-sm shrink-0">
                    <MapPin size={22} />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 font-bold">
                      OFFICE / LOCATION
                    </h4>
                    <p className="text-sm text-neutral-800 font-semibold leading-relaxed whitespace-pre-line">
                      Mediterania Regency Cikunir Blok C104 - 105{"\n"}
                      Jakamulya, Bekasi Selatan{"\n"}
                      Kota Bekasi - Jawa Barat, Indonesia
                    </p>
                  </div>
                </div>

                {/* Phone Block */}
                <div className="flex gap-5 items-start group">
                  <div className="p-4 bg-[#0156C5]/10 text-[#0156C5] rounded-xl transition-all group-hover:bg-[#0156C5] group-hover:text-white duration-300 shadow-sm shrink-0">
                    <Phone size={22} />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 font-bold">
                      PHONE
                    </h4>
                    <div className="space-y-1">
                      <a href="tel:+6281387135358" className="text-sm md:text-base text-[#0156C5] hover:text-[#FF1E27] font-extrabold block transition-colors">
                        +62 813-8713-5358
                      </a>
                      <a href="tel:+6281380322095" className="text-sm md:text-base text-[#0156C5] hover:text-[#FF1E27] font-extrabold block transition-colors">
                        +62 813-8032-2095
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email Block */}
                <div className="flex gap-5 items-start group">
                  <div className="p-4 bg-[#0156C5]/10 text-[#0156C5] rounded-xl transition-all group-hover:bg-[#0156C5] group-hover:text-white duration-300 shadow-sm shrink-0">
                    <Mail size={22} />
                  </div>
                  <div className="space-y-1.5 overflow-hidden">
                    <h4 className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 font-bold">
                      EMAIL
                    </h4>
                    <div className="space-y-1">
                      <a href="mailto:engineering.design@multitechutamajaya.com" className="text-xs sm:text-sm text-[#0156C5] hover:text-[#FF1E27] font-bold block transition-colors break-all">
                        engineering.design@multitechutamajaya.com
                      </a>
                      <a href="mailto:fernandysaiza1980@gmail.com" className="text-xs sm:text-sm text-[#0156C5] hover:text-[#FF1E27] font-bold block transition-colors break-all">
                        fernandysaiza1980@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column (Contact Form - spans 7 columns on large screens) */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-neutral-200/80 p-8 md:p-10 rounded-2xl space-y-6 shadow-lg h-auto">
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-xl md:text-2xl text-[#021B4E] uppercase tracking-tight">
                    Send a Message
                  </h3>
                  <p className="text-xs md:text-sm text-neutral-500">
                    Please enter your project or question details below. All fields are required. Our engineering desk will review and respond shortly.
                  </p>
                </div>

                <AnimatePresence mode="wait">
                  {isSent ? (
                    <motion.div 
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="flex flex-col items-center justify-center py-12 px-4 text-center max-w-md mx-auto"
                    >
                      <div className="w-16 h-16 bg-emerald-50 border border-emerald-200 text-emerald-600 rounded-full flex items-center justify-center mb-6 shadow-inner">
                        <Check size={28} className="stroke-[3px]" />
                      </div>
                      <h3 className="font-display text-xl md:text-2xl font-semibold text-[#021B4E] uppercase tracking-tighter mb-3">
                        Message Sent!
                      </h3>
                      <p className="text-neutral-500 text-xs sm:text-sm leading-relaxed mb-8">
                        Thank you for reaching out, <span className="text-[#021B4E] font-bold">{formData.name}</span>. Your message has been successfully received by our engineering team. We will respond to <span className="text-[#021B4E] font-medium">{formData.email}</span> shortly.
                      </p>
                      <button
                        onClick={() => {
                          setIsSent(false);
                          setFormData({ name: '', email: '', subject: '', message: '' });
                        }}
                        className="bg-[#0156C5] hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-lg transition-all cursor-pointer border-none shadow-md shadow-blue-500/10"
                      >
                        Send Another Message
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {/* Name Field */}
                        <div className="space-y-2">
                          <label className="text-[11px] uppercase font-extrabold tracking-wider text-[#021B4E] block">
                            Your Name
                          </label>
                          <input
                            type="text"
                            required
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="E.g., John Doe"
                            className="w-full bg-neutral-50 border border-neutral-200 focus:border-[#0156C5] rounded-lg px-4 py-3 text-sm text-neutral-800 focus:outline-none focus:ring-2 focus:ring-[#0156C5]/15 placeholder-neutral-400 transition-all shadow-sm"
                          />
                        </div>

                        {/* Email Field */}
                        <div className="space-y-2">
                          <label className="text-[11px] uppercase font-extrabold tracking-wider text-[#021B4E] block">
                            Email Address
                          </label>
                          <input
                            type="email"
                            required
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="E.g., johndoe@example.com"
                            className="w-full bg-neutral-50 border border-neutral-200 focus:border-[#0156C5] rounded-lg px-4 py-3 text-sm text-neutral-800 focus:outline-none focus:ring-2 focus:ring-[#0156C5]/15 placeholder-neutral-400 transition-all shadow-sm"
                          />
                        </div>
                      </div>

                      {/* Subject Field */}
                      <div className="space-y-2">
                        <label className="text-[11px] uppercase font-extrabold tracking-wider text-[#021B4E] block">
                          Subject
                        </label>
                        <input
                          type="text"
                          required
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          placeholder="E.g., Project Proposal Inquiry"
                          className="w-full bg-neutral-50 border border-neutral-200 focus:border-[#0156C5] rounded-lg px-4 py-3 text-sm text-neutral-800 focus:outline-none focus:ring-2 focus:ring-[#0156C5]/15 placeholder-neutral-400 transition-all shadow-sm"
                        />
                      </div>

                      {/* Message Field */}
                      <div className="space-y-2">
                        <label className="text-[11px] uppercase font-extrabold tracking-wider text-[#021B4E] block">
                          Message
                        </label>
                        <textarea
                          required
                          name="message"
                          rows={5}
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Type your detailed message here..."
                          className="w-full bg-neutral-50 border border-neutral-200 focus:border-[#0156C5] rounded-lg px-4 py-3 text-sm text-neutral-800 focus:outline-none focus:ring-2 focus:ring-[#0156C5]/15 placeholder-neutral-400 transition-all resize-none shadow-sm"
                        />
                      </div>

                      {/* Submit Button */}
                      <motion.button
                        type="submit"
                        whileHover={{ y: -2, scale: 1.01, backgroundColor: "#025dd5", boxShadow: "0 10px 15px -3px rgba(1, 86, 197, 0.3)" }}
                        whileTap={{ scale: 0.99 }}
                        className="w-full bg-[#0156C5] text-white font-bold text-xs tracking-wider uppercase py-4 rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer border-none shadow-md shadow-blue-500/10"
                      >
                        <span>SEND MESSAGE ➔</span>
                      </motion.button>
                    </form>
                  )}
                </AnimatePresence>
              </div>
            </div>

          </div>

          {/* 3. Interactive Map Section */}
          <div className="mt-16 space-y-6 border-t border-neutral-200 pt-16 text-left w-full">
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#0156C5] font-extrabold block">
                LOCATION FINDER
              </span>
              <h3 className="font-display font-semibold text-2xl text-[#021B4E] uppercase tracking-tight">
                Interactive Office Map
              </h3>
              <div className="w-12 h-1 bg-[#FF1E27]" />
              <p className="text-sm text-neutral-500 max-w-xl">
                Our main operations headquarters is located in Jakamulya, South Bekasi. Use the interactive MapLibre map below to locate or navigate to our office.
              </p>
            </div>

            {/* Container for Google Maps Iframe */}
            <div className="relative w-full h-[400px] md:h-[500px] mt-8 rounded-xl overflow-hidden shadow-lg border border-neutral-200">
              <a 
                href="https://maps.app.goo.gl/jvh1HALyinFTM5eP8"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-4 right-4 z-20 bg-white text-[#011328] font-bold text-[11px] tracking-wider px-4 py-2.5 rounded shadow-md hover:bg-neutral-50 hover:text-[#0156C5] flex items-center gap-2 transition-all duration-200 no-underline border border-neutral-200"
              >
                <MapPin size={12} className="text-[#FF1E27]" />
                <span>OPEN IN GOOGLE MAPS</span>
                <ExternalLink size={12} className="text-neutral-400" />
              </a>

              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.9756741266324!2d106.9578319252064!3d-6.266929496202921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e698d98335b3933%3A0x5ba7a777a08595ca!2sMediterania%20Regency%20Cikunir%2C%20Jl%20Chrysan%20III!5e0!3m2!1sid!2sid!4v1783052548250!5m2!1sid!2sid" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              ></iframe>
            </div>
          </div>

        </div>
      </main>

      {/* ==================== FOOTER ==================== */}
      <Footer 
        theme="light" 
        setCurrentPage={setCurrentNav} 
        openModal={openModal} 
        setAboutActiveTab={setAboutActiveTab} 
        currentPage="contact"
      />

    </div>
  );
}
