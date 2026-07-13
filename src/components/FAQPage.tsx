import React, { useState, useEffect } from 'react';
import { scrollToTop } from '../lib/scroll';
import Logo from './Logo';
import { motion, AnimatePresence } from 'motion/react';
import Footer from './Footer';
import { 
  ChevronDown, 
  Menu, 
  X, 
  Plus,
  Minus,
  ArrowRight,
  HelpCircle
} from 'lucide-react';

interface FAQPageProps {
  onBackToHome: () => void;
  openModal: (type: 'quote' | 'about' | 'services' | 'projects' | 'contact' | null) => void;
  currentNav: 'home' | 'projects' | 'services' | 'contact' | 'profile' | 'gallery' | 'video' | 'faq';
  setCurrentNav: (val: 'home' | 'projects' | 'services' | 'contact' | 'profile' | 'gallery' | 'video' | 'faq') => void;
  setAboutActiveTab?: (tab: 'profile' | 'gallery' | 'video' | 'faq') => void;
}

const GENERAL_QUESTIONS = [
  {
    id: 1,
    q: "What is PT. Multitech Utama Jaya?",
    a: "PT. Multitech Utama Jaya, also known as MUJ, is a construction company that provides general contractor services, including civil, mechanical, electrical, and plumbing work."
  },
  {
    id: 2,
    q: "When was PT. Multitech Utama Jaya established?",
    a: "PT. Multitech Utama Jaya was established on November 17, 2019."
  },
  {
    id: 3,
    q: "What services does PT. Multitech Utama Jaya provide?",
    a: "PT. Multitech Utama Jaya provides construction services in civil works, electrical systems, mechanical electrical work, plumbing systems, renovation, fit out office projects, infrastructure, panel building, HVAC systems, cabling, wastewater treatment, and clean water pipelines."
  },
  {
    id: 4,
    q: "Does PT. Multitech Utama Jaya have legal company documents?",
    a: "Yes. PT. Multitech Utama Jaya has legal company documents, including a Notarial Deed, Business Identification Number, and Taxpayer Identification Number."
  },
  {
    id: 5,
    q: "What are the main strengths of MUJ?",
    a: "The main strengths of MUJ are excellent quality, creative design, experience and expertise, and strong commitment to customer satisfaction."
  },
  {
    id: 6,
    q: "What makes PT. Multitech Utama Jaya different?",
    a: "PT. Multitech Utama Jaya is supported by professional and experienced experts, pays close attention to project details, and focuses on delivering quality results for every client."
  },
  {
    id: 7,
    q: "Where is PT. Multitech Utama Jaya located?",
    a: "PT. Multitech Utama Jaya is located at Mediterania Regency Cikunir Blok C104 to 105, Jakamulya, South Bekasi, Bekasi City, West Java."
  },
  {
    id: 8,
    q: "How can clients contact PT. Multitech Utama Jaya?",
    a: "Clients can contact PT. Multitech Utama Jaya through the phone numbers and email addresses listed in the company profile’s contact information section."
  }
];

const MORE_QUESTIONS = [
  {
    id: 1,
    q: "What civil services does MUJ offer?",
    a: "MUJ provides civil services such as house and warehouse renovation, office fit out, and infrastructure work."
  },
  {
    id: 2,
    q: "What electrical system services does MUJ offer?",
    a: "MUJ provides electrical system services such as HVAC systems, panel building, and power supply integration."
  },
  {
    id: 3,
    q: "What mechanical electrical services does MUJ offer?",
    a: "MUJ provides mechanical electrical services such as special lighting, indoor and outdoor work, and cabling."
  },
  {
    id: 4,
    q: "What plumbing services does MUJ offer?",
    a: "MUJ provides plumbing services such as wastewater treatment and clean water pipeline installation."
  },
  {
    id: 5,
    q: "What is the vision of PT. Multitech Utama Jaya?",
    a: "The vision of PT. Multitech Utama Jaya is to become a trusted contractor company known for high integrity, continuous innovation, and client focused service."
  },
  {
    id: 6,
    q: "What is the mission of PT. Multitech Utama Jaya?",
    a: "The mission of PT. Multitech Utama Jaya is to provide professional and reliable contractor services, prioritize quality, meet client expectations, offer creative solutions for design and construction needs, and manage the company effectively, efficiently, and competitively."
  },
  {
    id: 7,
    q: "What are the core values of MUJ?",
    a: "The core values of MUJ are customer focus, professionalism, integrity, and innovation."
  },
  {
    id: 8,
    q: "How does MUJ prioritize customer satisfaction?",
    a: "MUJ prioritizes customer satisfaction by focusing on building quality, timely project completion, cost efficiency, and flexible budgeting."
  },
  {
    id: 9,
    q: "What types of projects has MUJ handled?",
    a: "MUJ has handled projects in various sectors, including residential buildings, offices, food and beverage, healthcare, factories, banking, warehouses, and other commercial sectors."
  },
  {
    id: 10,
    q: "What is the working process at MUJ?",
    a: "The working process at MUJ begins with survey and 3D design, followed by construction work and installation."
  },
  {
    id: 11,
    q: "What happens during the survey stage?",
    a: "During the survey stage, the MUJ team visits the project location to collect important information, measure and record site conditions, evaluate project dimensions, and understand the client’s needs and preferences."
  },
  {
    id: 12,
    q: "Why is 3D design important in MUJ’s process?",
    a: "3D design helps visualize the interior or exterior design plan before physical work begins. It allows clients to clearly understand the final concept and request adjustments before construction starts."
  },
  {
    id: 13,
    q: "What happens during the construction stage?",
    a: "During the construction stage, the MUJ team carries out physical work based on the approved design, such as building partitions, replacing flooring, painting walls, installing furniture, arranging lighting, and completing other construction requirements."
  },
  {
    id: 14,
    q: "What does the installation stage include?",
    a: "The installation stage includes the installation of infrastructure, electrical systems, plumbing systems, and other required elements according to the approved design and specifications."
  },
  {
    id: 15,
    q: "What are some projects in MUJ’s portfolio?",
    a: "Some projects in MUJ’s portfolio include Fit Out CSUL Office at TMT Building, Renovation of TUE Workshop in Balikpapan, AC Installation Office in Balikpapan, Hydrant Installation in Pekanbaru, Fit Out Interior Hyundai BSD, Warehouse Renovation in Bekasi, Fit Out Customer Service in Jogjakarta, Fit Out Epiroc Office in Jakarta, Fit Out Interior Restaurant in Cibubur, and House Renovation in Cibubur Country."
  },
  {
    id: 16,
    q: "Who are some of MUJ’s clients?",
    a: "Some clients listed in MUJ’s company profile include Trakindo, Hilti, Sarana Mulya Logistics, Altrak 1978, Ninja Xpress, Tokopedia, VADS, Epiroc, Hyundai, STS, and Burger Lumer."
  }
];

export default function FAQPage({
  onBackToHome,
  openModal,
  currentNav,
  setCurrentNav,
  setAboutActiveTab
}: FAQPageProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const [isMobileAboutOpen, setIsMobileAboutOpen] = useState(false);

  // Accordion state
  const [openGeneralIds, setOpenGeneralIds] = useState<Record<number, boolean>>({
    1: true,
    5: true,
  });
  const [openMoreIds, setOpenMoreIds] = useState<Record<number, boolean>>({
    1: true,
    5: true,
  });

  const toggleGeneral = (id: number) => {
    setOpenGeneralIds(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const toggleMore = (id: number) => {
    setOpenMoreIds(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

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
        // Dropdown handled separately
      },
      hasDropdown: true,
      active: true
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
        openModal('contact');
        setIsMobileMenuOpen(false);
      },
      active: false
    },
  ];

  return (
    <div className="min-h-screen bg-white text-neutral-900 relative font-sans overflow-x-hidden select-none">
      
      {/* ==================== HEADER NAVBAR (UNCHANGED EXCEPTION) ==================== */}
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
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-white border border-neutral-200 rounded-md shadow-xl py-1.5 z-50"
                        >
                          {[
                            { name: 'Our Profile', id: 'profile' },
                            { name: 'Gallery', id: 'gallery' },
                            { name: 'Video Gallery', id: 'video' },
                            { name: 'FAQ', id: 'faq' },
                          ].map((subItem) => (
                            <button
                              key={subItem.id}
                              onClick={() => {
                                if (subItem.id === 'profile') {
                                  setCurrentNav('profile');
                                  scrollToTop();
                                } else if (subItem.id === 'gallery') {
                                  setCurrentNav('gallery');
                                  scrollToTop();
                                } else if (subItem.id === 'video') {
                                  setCurrentNav('video');
                                  scrollToTop();
                                } else if (subItem.id === 'faq') {
                                  // Already on FAQ
                                  scrollToTop();
                                }
                                setIsAboutDropdownOpen(false);
                              }}
                              className={`w-full text-left px-4 py-2.5 text-xs transition-colors font-sans block font-semibold tracking-wide cursor-pointer bg-white border-none ${
                                subItem.id === 'faq' ? 'text-[#0156C5] bg-neutral-50' : 'text-neutral-700 hover:text-[#0156C5] hover:bg-neutral-50'
                              }`}
                            >
                              {subItem.name}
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

          {/* Action Call / Quote Button Placeholder */}
          <div className="hidden lg:block w-[142px] invisible shrink-0"></div>

          {/* Mobile Menu Hamburg Menu */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-neutral-800 hover:text-[#0156C5] transition-colors p-2 cursor-pointer bg-transparent border-none"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[88px] left-0 right-0 bg-white border-b border-neutral-200 shadow-2xl z-30 lg:hidden flex flex-col p-6 max-h-[calc(100vh-88px)] overflow-y-auto"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item, idx) => {
                const isAboutUs = item.label === 'About Us';
                return (
                  <div key={idx} className="flex flex-col border-b border-neutral-100 pb-3">
                    <button
                      onClick={() => {
                        if (isAboutUs) {
                          setIsMobileAboutOpen(!isMobileAboutOpen);
                        } else {
                          item.action();
                        }
                      }}
                      className={`text-sm font-bold uppercase tracking-wider py-2 transition-colors cursor-pointer flex items-center justify-between text-left bg-white border-none ${
                        item.active ? 'text-[#0156C5]' : 'text-neutral-700 hover:text-[#0156C5]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isAboutUs && <ChevronDown size={16} className={`text-neutral-500 transition-transform ${isMobileAboutOpen ? 'rotate-180' : ''}`} />}
                    </button>

                    {isAboutUs && isMobileAboutOpen && (
                      <div className="pl-4 py-2 flex flex-col gap-2.5 border-l border-neutral-200 mt-1">
                        {[
                          { name: 'Our Profile', id: 'profile' },
                          { name: 'Gallery', id: 'gallery' },
                          { name: 'Video Gallery', id: 'video' },
                          { name: 'FAQ', id: 'faq' },
                        ].map((subItem) => (
                          <button
                            key={subItem.id}
                            onClick={() => {
                              if (subItem.id === 'profile') {
                                setCurrentNav('profile');
                                scrollToTop();
                              } else if (subItem.id === 'gallery') {
                                setCurrentNav('gallery');
                                scrollToTop();
                              } else if (subItem.id === 'video') {
                                setCurrentNav('video');
                                scrollToTop();
                              } else if (subItem.id === 'faq') {
                                // Already here, scroll to top
                                scrollToTop();
                              } else {
                                if (setAboutActiveTab) setAboutActiveTab(subItem.id as any);
                                openModal('about');
                              }
                              setIsMobileMenuOpen(false);
                            }}
                            className={`text-left py-2 text-xs font-semibold tracking-wide cursor-pointer bg-white border-none block ${
                              subItem.id === 'faq' ? 'text-[#0156C5]' : 'text-neutral-500 hover:text-[#0156C5]'
                            }`}
                          >
                            {subItem.name}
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
                className="w-full bg-[#0156C5] text-white py-3.5 rounded-md text-xs font-bold tracking-widest text-center mt-2 flex items-center justify-center gap-2 cursor-pointer border-none"
              >
                GET A QUOTE
                <ArrowRight size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="h-[88px]" /> {/* Navbar spacing shield */}

      {/* ==================== FAQ HERO SECTION / BANNER ==================== */}
      <section 
        className="relative w-full h-[300px] md:h-[320px] min-h-[35vh] bg-cover bg-center bg-no-repeat flex items-center justify-center overflow-hidden z-10"
        style={{
          backgroundImage: "url('https://res.cloudinary.com/dmk3615za/image/upload/v1782978664/faq_hero_qce5rz.jpg')"
        }}
      >
        {/* Light Overlay Mask */}
        <div className="bg-slate-900/20 absolute inset-0 z-0" />

        {/* Absolute Centered Layout Wrapper */}
        <div className="w-full h-full flex flex-col justify-center items-center text-center relative z-10 px-4 gap-2">
          
          {/* Element 1: Main Page Title ('FAQ') */}
          <motion.h1 
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-white font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight mb-2 font-sans"
          >
            FAQ
          </motion.h1>

          {/* Element 2: Center Breadcrumb ('Home / FAQ') */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="flex items-center gap-1.5 text-xs md:text-sm font-medium tracking-wide font-sans text-white/90"
          >
            <span 
              onClick={() => {
                setCurrentNav('home');
                onBackToHome();
                scrollToTop();
              }}
              className="hover:text-white transition-colors cursor-pointer font-sans"
            >
              Home
            </span>
            <span className="font-semibold font-sans">/</span>
            <span className="text-white font-bold font-sans">
              FAQ
            </span>
          </motion.div>

        </div>
      </section>

      {/* ==================== FAQ ACCORDION SECTION ==================== */}
      <section className="bg-[#f9fafb] py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col gap-16">
          
          {/* ==================== BLOCK 1: General Questions (2-Column Grid Layout) ==================== */}
          <div>
            {/* Header Area (Centered) */}
            <div className="text-center mb-8">
              <span className="px-3 py-1 bg-red-50 text-red-500 text-[10px] font-bold uppercase tracking-wider rounded-full border border-red-200/50 mb-3 mx-auto inline-block">
                GENERAL
              </span>
              <h2 className="text-[#011328] font-bold text-3xl mb-2 text-center">
                General Questions
              </h2>
              <p className="text-gray-500 text-sm max-w-xl mx-auto text-center">
                You will find answers to the most common questions about our construction services, process, and how we work.
              </p>
            </div>

            {/* Grid System (2-Column) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              {/* Column 1 (Items 1-4) */}
              <div className="flex flex-col gap-4">
                {GENERAL_QUESTIONS.slice(0, 4).map((item) => {
                  const isOpen = !!openGeneralIds[item.id];
                  return (
                    <div 
                      key={item.id}
                      className="bg-white rounded-lg border border-gray-100 p-5 shadow-sm text-left transition-all duration-300"
                    >
                      <button
                        onClick={() => toggleGeneral(item.id)}
                        className="w-full flex items-center justify-between text-left cursor-pointer bg-transparent border-none gap-4 p-0"
                      >
                        <span className={`font-sans text-sm md:text-base leading-snug transition-colors ${isOpen ? 'text-red-500 font-semibold' : 'text-[#011328] font-medium'}`}>
                          {item.id}. {item.q}
                        </span>
                        {isOpen ? (
                          <div className="w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center shrink-0 transition-transform duration-200">
                            <Minus size={12} strokeWidth={3} />
                          </div>
                        ) : (
                          <div className="w-6 h-6 rounded-full border border-red-500 bg-white text-red-500 flex items-center justify-center shrink-0 transition-transform duration-200">
                            <Plus size={12} strokeWidth={3} />
                          </div>
                        )}
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: 'easeInOut' }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-gray-100 my-3" />
                            <div className="text-gray-600 text-xs md:text-sm leading-relaxed">
                              {item.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* Column 2 (Items 5-8) */}
              <div className="flex flex-col gap-4">
                {GENERAL_QUESTIONS.slice(4, 8).map((item) => {
                  const isOpen = !!openGeneralIds[item.id];
                  return (
                    <div 
                      key={item.id}
                      className="bg-white rounded-lg border border-gray-100 p-5 shadow-sm text-left transition-all duration-300"
                    >
                      <button
                        onClick={() => toggleGeneral(item.id)}
                        className="w-full flex items-center justify-between text-left cursor-pointer bg-transparent border-none gap-4 p-0"
                      >
                        <span className={`font-sans text-sm md:text-base leading-snug transition-colors ${isOpen ? 'text-red-500 font-semibold' : 'text-[#011328] font-medium'}`}>
                          {item.id}. {item.q}
                        </span>
                        {isOpen ? (
                          <div className="w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center shrink-0 transition-transform duration-200">
                            <Minus size={12} strokeWidth={3} />
                          </div>
                        ) : (
                          <div className="w-6 h-6 rounded-full border border-red-500 bg-white text-red-500 flex items-center justify-center shrink-0 transition-transform duration-200">
                            <Plus size={12} strokeWidth={3} />
                          </div>
                        )}
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: 'easeInOut' }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-gray-100 my-3" />
                            <div className="text-gray-600 text-xs md:text-sm leading-relaxed">
                              {item.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ==================== BLOCK 2: Frequently Asked Questions (1-Column Full-Width Layout) ==================== */}
          <div>
            {/* Header Area (Centered) */}
            <div className="text-center mb-8">
              <span className="px-3 py-1 bg-red-50 text-red-500 text-[10px] font-bold uppercase tracking-wider rounded-full border border-red-200/50 mb-3 mx-auto inline-block">
                MORE QUESTIONS
              </span>
              <h2 className="text-[#011328] font-bold text-3xl mb-2 text-center">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-500 text-sm max-w-xl mx-auto text-center">
                Find detailed information about our construction process, services, payments, and project management.
              </p>
            </div>

            {/* Grid System (1-Column Full-Width wrapped inside a large border card with light grey border underline) */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm divide-y divide-gray-100 overflow-hidden text-left">
              {MORE_QUESTIONS.map((item) => {
                const isOpen = !!openMoreIds[item.id];
                return (
                  <div 
                    key={item.id}
                    className="p-5 md:p-6 transition-all duration-300"
                  >
                    <button
                      onClick={() => toggleMore(item.id)}
                      className="w-full flex items-center justify-between text-left cursor-pointer bg-transparent border-none gap-4 p-0"
                    >
                      <span className={`font-sans text-sm md:text-base leading-snug transition-colors ${isOpen ? 'text-red-500 font-semibold' : 'text-[#011328] font-medium'}`}>
                        {item.id}. {item.q}
                      </span>
                      {isOpen ? (
                        <div className="w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center shrink-0 transition-transform duration-200">
                          <Minus size={12} strokeWidth={3} />
                        </div>
                      ) : (
                        <div className="w-6 h-6 rounded-full border border-red-500 bg-white text-red-500 flex items-center justify-center shrink-0 transition-transform duration-200">
                          <Plus size={12} strokeWidth={3} />
                        </div>
                      )}
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-gray-100 my-3" />
                          <div className="text-gray-600 text-xs md:text-sm leading-relaxed">
                            {item.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      <Footer 
        theme="light" 
        setCurrentPage={setCurrentNav} 
        openModal={openModal} 
        setAboutActiveTab={setAboutActiveTab} 
        currentPage="faq"
      />

    </div>
  );
}
