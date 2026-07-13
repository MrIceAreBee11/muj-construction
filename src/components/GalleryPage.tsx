import { useState, useEffect } from 'react';
import { scrollToTop } from '../lib/scroll';
import Logo from './Logo';
import { motion, AnimatePresence } from 'motion/react';
import InteractiveHeading from './InteractiveHeading';
import Footer from './Footer';
import { 
  Menu, 
  X, 
  ChevronDown, 
  ChevronRight,
  Home,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Linkedin,
  Instagram,
  Youtube
} from 'lucide-react';

const GALLERY_ITEMS = [
  // OFFICE FIT-OUT
  { id: 1,  category: 'Office Fit-Out', title: 'CSUL Office – TMT Building',            description: 'Complete interior fit-out for CSUL Office at TMT Building, covering partitioning, flooring, ceiling, and MEP works.',                                        image: '/projects/Fit Out CSUL Office, TMT Building/1.jpg' },
  { id: 2,  category: 'Office Fit-Out', title: 'CSUL Office – Workstation Area',         description: 'Precision workstation layout and glass partition system designed for a collaborative corporate environment.',                                                   image: '/projects/Fit Out CSUL Office, TMT Building/2.jpg' },
  { id: 3,  category: 'Office Fit-Out', title: 'CSUL Office – Detail Finishing',         description: 'High-quality interior detail finishing including ceiling works, lighting, and branded wall treatments.',                                                        image: '/projects/Fit Out CSUL Office, TMT Building/3.jpg' },
  { id: 4,  category: 'Office Fit-Out', title: 'Customer Service Office – Yogyakarta',   description: 'Fit-out of a customer service hub in Yogyakarta with ergonomic layout, branded wall finishes, and structured cabling.',                                       image: '/projects/Fit Out Customer Service (Jogjakarta)/1.jpg' },
  { id: 5,  category: 'Office Fit-Out', title: 'CS Office Yogyakarta – Interior',        description: 'Open-plan interior with branded partition walls and efficient workstation arrangement for a high-traffic customer service environment.',                         image: '/projects/Fit Out Customer Service (Jogjakarta)/2.jpg' },
  { id: 6,  category: 'Office Fit-Out', title: 'Epiroc Office – Jakarta',                description: 'Full interior fit-out for Epiroc\'s Jakarta office, featuring modern partitions, raised flooring, and integrated lighting.',                                    image: '/projects/Fit Out Epiroc Office (Jakarta)/1.jpg' },
  { id: 7,  category: 'Office Fit-Out', title: 'Epiroc Office – Workstation Zone',       description: 'Designed open-plan workstation area with acoustic ceiling treatment and branded color palette for Epiroc Jakarta.',                                             image: '/projects/Fit Out Epiroc Office (Jakarta)/2.jpg' },
  { id: 8,  category: 'Office Fit-Out', title: 'Hyundai BSD – Showroom Interior',        description: 'Interior fit-out for Hyundai BSD showroom, delivering a premium automotive retail experience with refined finishes.',                                           image: '/projects/Fit Out Interior (Hyundai BSD)/1.jpg' },
  { id: 9,  category: 'Office Fit-Out', title: 'Hyundai BSD – Display Area',             description: 'Custom display and feature wall construction integrating Hyundai brand identity with spatial design at BSD.',                                                   image: '/projects/Fit Out Interior (Hyundai BSD)/2.jpg' },
  { id: 10, category: 'Office Fit-Out', title: 'Bukalapak CS Office – Yogyakarta',       description: 'Fit-out of Bukalapak customer service office with modular workstations, partition systems, and structured cabling.',                                            image: '/projects/Fit out CS Office Bukalapak (Jogjakarta)/1.jpg' },
  { id: 11, category: 'Office Fit-Out', title: 'Tokopedia CS Office – Yogyakarta',       description: 'Interior fit-out for Tokopedia\'s customer service center, featuring an open layout optimized for team productivity.',                                           image: '/projects/Fit out CS Office Tokopedia (Jogjakarta)/1.jpg' },
  { id: 12, category: 'Office Fit-Out', title: 'Tokopedia CS Office – Collaboration Zone', description: 'Dedicated collaboration and breakout space with branded interior elements for Tokopedia\'s Yogyakarta team.',                                                   image: '/projects/Fit out CS Office Tokopedia (Jogjakarta)/2.jpg' },
  // RESIDENTIAL
  { id: 13, category: 'Residential',   title: 'House Renovation – Bahari',              description: 'Full residential renovation of a house in Bahari, covering structural repairs, interior remodeling, and exterior finishing.',                                    image: '/projects/Renovasi Rumah Bahari/1.jpg' },
  { id: 14, category: 'Residential',   title: 'Bahari House – Interior Finish',          description: 'Interior overhaul including new flooring, ceiling works, and fresh paint scheme for a modern residential feel.',                                                  image: '/projects/Renovasi Rumah Bahari/2.jpg' },
  { id: 15, category: 'Residential',   title: 'Cibubur Country House Renovation',       description: 'Comprehensive renovation of a house in Cibubur Country, restoring both structure and interior aesthetics.',                                                      image: '/projects/Renovasi Rumah Cibubur Country/1.jpg' },
  { id: 16, category: 'Residential',   title: 'Cibubur Country – Interior Detail',       description: 'Custom cabinetry, tile installation, and fresh paint works delivering a comfortable, modern living space.',                                                       image: '/projects/Renovasi Rumah Cibubur Country/2.jpg' },
  { id: 17, category: 'Residential',   title: 'Penrose Bekasi House Renovation',        description: 'Modern house renovation at Penrose Bekasi with updated layouts, high-quality finishes, and improved functional spaces.',                                         image: '/projects/Renovasi Rumah Penrose Bekasi/1.jpg' },
  { id: 18, category: 'Residential',   title: 'Penrose Bekasi – Living Area',            description: 'Contemporary transformation of the living and dining areas with durable material selection and refined design details.',                                          image: '/projects/Renovasi Rumah Penrose Bekasi/2.jpg' },
  // WAREHOUSE & INDUSTRIAL
  { id: 19, category: 'Warehouse',     title: 'Civil, Electrical & LAN – Warehouse Depok', description: 'Integrated civil, electrical, and LAN cabling works for a warehouse facility in Depok, ensuring reliable infrastructure.',                                  image: '/projects/Civil, electrical, LAN cabling warehouse (Depok)/1.jpg' },
  { id: 20, category: 'Warehouse',     title: 'Warehouse Depok – Electrical System',    description: 'Electrical panel installation and structured cabling network deployment across the warehouse floor in Depok.',                                                    image: '/projects/Civil, electrical, LAN cabling warehouse (Depok)/2.jpg' },
  { id: 21, category: 'Warehouse',     title: 'Warehouse Depok – LAN Cabling',          description: 'Structured LAN cabling completed and neatly routed for seamless network connectivity throughout the facility.',                                                   image: '/projects/Civil, electrical, LAN cabling warehouse (Depok)/3.jpg' },
  { id: 22, category: 'Warehouse',     title: 'Warehouse Renovation – Bekasi',          description: 'Full-scale warehouse renovation in Bekasi, including structural reinforcement, roofing repairs, and floor finishing.',                                             image: '/projects/Renovasi Warehouse (Bekasi)/1.jpg' },
  { id: 23, category: 'Warehouse',     title: 'Bekasi Warehouse – Structural Works',    description: 'Steel structure and column reinforcement works ensuring the warehouse meets industrial load and safety requirements.',                                             image: '/projects/Renovasi Warehouse (Bekasi)/2.jpg' },
  { id: 24, category: 'Warehouse',     title: 'Panel & Tank Installation – Banjarmasin', description: 'Electrical panel installation alongside solar tank and oil tank systems for a warehouse complex in Banjarmasin.',                                               image: '/projects/Panel Warehouse dan instalasi tangki solar & oil (Banjarmasin)/1.jpg' },
  { id: 25, category: 'Warehouse',     title: 'Banjarmasin Warehouse – Tank System',    description: 'Completed fuel storage and distribution tank system integrated with the warehouse electrical infrastructure.',                                                    image: '/projects/Panel Warehouse dan instalasi tangki solar & oil (Banjarmasin)/2.jpg' },
  // MEP & ELECTRICAL
  { id: 26, category: 'MEP',           title: 'AC Installation – Office Balikpapan',    description: 'Supply and installation of central air conditioning systems for a multi-floor office building in Balikpapan.',                                                   image: '/projects/Instalasi AC Office (Balikpapan)/1.jpg' },
  { id: 27, category: 'MEP',           title: 'AC System Detail – Balikpapan',          description: 'Precision ductwork and indoor unit placement for optimized cooling distribution across all office zones in Balikpapan.',                                          image: '/projects/Instalasi AC Office (Balikpapan)/2.jpg' },
  { id: 28, category: 'MEP',           title: 'Hydrant System – Pekanbaru',             description: 'Complete fire hydrant network installation for an industrial facility in Pekanbaru, meeting local fire safety regulations.',                                      image: '/projects/Instalasi Hydrant (Pekanbaru)/1.jpg' },
  { id: 29, category: 'MEP',           title: 'Hydrant Pipework – Pekanbaru',           description: 'Dedicated fire suppression pipework and hydrant pillar installation ensuring full facility fire safety compliance.',                                               image: '/projects/Instalasi Hydrant (Pekanbaru)/2.jpg' },
  { id: 30, category: 'MEP',           title: 'Panel & Genset – Bukalapak Office',      description: 'Electrical panel and backup generator installation for Bukalapak\'s Yogyakarta office, ensuring uninterrupted power supply.',                                     image: '/projects/Instalasi panel & genset Bukalapak Office (Jogjakarta)/1.jpg' },
  { id: 31, category: 'MEP',           title: 'Genset System – Bukalapak Yogyakarta',   description: 'Genset commissioning and integration with the main distribution panel for reliable emergency power backup.',                                                      image: '/projects/Instalasi panel & genset Bukalapak Office (Jogjakarta)/2.jpg' },
  // RENOVATION & COMMERCIAL
  { id: 32, category: 'Renovation',    title: 'HILTI Nusantara Office Renovation',      description: 'Renovation of HILTI\'s Nusantara office, refreshing the workspace with updated finishes, partitioning, and improved layout.',                                   image: '/projects/Renovasi Nusantara Office HILTI/1.jpg' },
  { id: 33, category: 'Renovation',    title: 'HILTI Office – Interior Upgrade',        description: 'Interior upgrade including new wall cladding, lighting fixtures, and branded signage installation for HILTI\'s representative office.',                           image: '/projects/Renovasi Nusantara Office HILTI/2.jpg' },
  { id: 34, category: 'Renovation',    title: 'Workshop Renovation – TUE Balikpapan',  description: 'Full renovation of TUE workshop facility in Balikpapan, upgrading the work floor, utilities, and safety infrastructure.',                                        image: '/projects/Renovasi Workshop TUE (Balikpapan)/1.jpg' },
  { id: 35, category: 'Renovation',    title: 'TUE Workshop – Utility Works',           description: 'Mechanical and electrical utility upgrade for TUE workshop including lighting, power points, and drainage improvement in Balikpapan.',                           image: '/projects/Renovasi Workshop TUE (Balikpapan)/2.jpg' },
  { id: 36, category: 'Renovation',    title: 'Co-Working Space – SMUN 08 Alumni',      description: 'Design and build of a co-working space for SMUN 08 alumni, combining open collaboration areas with quiet work zones.',                                          image: '/projects/Co-Working space SMUN 08 (Alumni)/1.jpg' },
  { id: 37, category: 'Renovation',    title: 'Co-Working Space – Interior Detail',     description: 'Custom furniture, acoustic panels, and branded wall graphics create a productive yet welcoming co-working atmosphere.',                                           image: '/projects/Co-Working space SMUN 08 (Alumni)/2.jpg' },
  { id: 38, category: 'Renovation',    title: 'Restaurant Fit-Out – Cibubur',           description: 'Full interior fit-out for a restaurant in Cibubur, covering custom joinery, kitchen setup, and dining area finishing.',                                          image: '/projects/Fit Out Interior Restaurant (Cibubur)/1.jpg' },
  { id: 39, category: 'Renovation',    title: 'Restaurant Interior – Cibubur',          description: 'Warm-lit dining area with bespoke wall panels and durable commercial flooring delivering an inviting guest experience.',                                          image: '/projects/Fit Out Interior Restaurant (Cibubur)/2.jpg' },
  { id: 40, category: 'Renovation',    title: 'Amar Bank Office – Wallpaper & Diffuser', description: 'Renovation works for Amar Bank office including premium wallpaper installation and acoustic diffuser fitting.',                                                image: '/projects/Renovasi kantor AMAR BANK (Wallpaper & Diffuser)/1.jpg' },
  { id: 41, category: 'Renovation',    title: 'Amar Bank – Interior Finishing',         description: 'Detailed wall finishing and ceiling diffuser installation delivering a polished, professional banking environment.',                                               image: '/projects/Renovasi kantor AMAR BANK (Wallpaper & Diffuser)/2.jpg' },
];



interface GalleryPageProps {
  onBackToHome: () => void;
  openModal: (type: 'quote' | 'about' | 'services' | 'projects' | 'contact' | null) => void;
  currentNav: 'home' | 'projects' | 'services' | 'contact' | 'profile' | 'gallery' | 'video' | 'faq';
  setCurrentNav: (val: 'home' | 'projects' | 'services' | 'contact' | 'profile' | 'gallery' | 'video' | 'faq') => void;
  setAboutActiveTab?: (tab: 'profile' | 'gallery' | 'video' | 'faq') => void;
}

export default function GalleryPage({
  onBackToHome,
  openModal,
  currentNav,
  setCurrentNav,
  setAboutActiveTab
}: GalleryPageProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const [isMobileAboutOpen, setIsMobileAboutOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Office Fit-Out' | 'Residential' | 'Warehouse' | 'MEP' | 'Renovation'>('All');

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
        // Dropdown handled separately in rendering, acts as an expander
      },
      hasDropdown: true,
      active: true // Active because we are on Gallery, which is under About Us group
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
    <div className="min-h-screen bg-neutral-50 text-neutral-900 relative font-sans overflow-x-hidden select-none">
      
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
                          ].map((subItem, sIdx) => (
                            <button
                              key={subItem.id}
                              onClick={() => {
                                if (subItem.id === 'profile') {
                                  setCurrentNav('profile');
                                  scrollToTop();
                                } else if (subItem.id === 'gallery') {
                                  // Already on Gallery
                                  scrollToTop();
                                } else if (subItem.id === 'video') {
                                  setCurrentNav('video');
                                  scrollToTop();
                                } else if (subItem.id === 'faq') {
                                  setCurrentNav('faq');
                                  scrollToTop();
                                } else {
                                  if (setAboutActiveTab) setAboutActiveTab(subItem.id as any);
                                  openModal('about');
                                }
                                setIsAboutDropdownOpen(false);
                              }}
                              className={`w-full text-left px-4 py-2.5 text-xs transition-colors font-sans block font-semibold tracking-wide cursor-pointer bg-white border-none ${
                                subItem.id === 'gallery' ? 'text-[#0156C5] bg-neutral-50' : 'text-neutral-700 hover:text-[#0156C5] hover:bg-neutral-50'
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

          {/* Right Action Button Placeholder */}
          <div className="hidden lg:block w-[142px] invisible shrink-0"></div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-neutral-600 hover:text-neutral-900 transition-colors cursor-pointer bg-transparent border-none"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden fixed top-[73px] left-0 right-0 bg-white border-b border-neutral-200 z-30 overflow-hidden shadow-xl"
          >
            <div className="px-6 py-6 flex flex-col gap-4 text-left">
              {navItems.map((item, idx) => {
                const isAboutUs = item.label === 'About Us';
                return (
                  <div key={idx} className="flex flex-col">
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
                        ].map((subItem, sIdx) => (
                          <button
                            key={subItem.id}
                            onClick={() => {
                              if (subItem.id === 'profile') {
                                setCurrentNav('profile');
                                scrollToTop();
                              } else if (subItem.id === 'gallery') {
                                // Already on gallery page, just scroll up
                                scrollToTop();
                              } else if (subItem.id === 'video') {
                                setCurrentNav('video');
                                scrollToTop();
                              } else if (subItem.id === 'faq') {
                                setCurrentNav('faq');
                                scrollToTop();
                              } else {
                                if (setAboutActiveTab) setAboutActiveTab(subItem.id as any);
                                openModal('about');
                              }
                              setIsMobileMenuOpen(false);
                            }}
                            className={`text-xs py-1 text-left font-semibold cursor-pointer bg-transparent border-none ${
                              subItem.id === 'gallery' ? 'text-[#0156C5]' : 'text-neutral-500 hover:text-[#0156C5]'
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
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== PAGE HERO SECTION / BANNER ==================== */}
      <section 
        className="relative w-full h-[450px] md:h-[500px] min-h-[55vh] py-32 bg-cover bg-center bg-no-repeat flex items-center overflow-hidden z-10"
        style={{
          backgroundImage: "url('https://res.cloudinary.com/dmk3615za/image/upload/v1782967588/hero_gallery_yxpk0i.jpg')"
        }}
      >
        {/* Dark Linear Overlay Tint to optimize legibility */}
        <div className="absolute inset-0 bg-black/40 z-10" />

        {/* Diagonal dynamic accent light matching company aesthetic */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/25 to-transparent z-15" />

        {/* Content Container */}
        <div className="max-w-7xl mx-auto w-full px-6 md:px-16 h-full flex flex-col justify-center items-start relative z-20 pt-16">
          
          {/* Breadcrumb Navigation */}
          <motion.div 
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="flex items-center gap-2 text-xs md:text-sm font-medium tracking-wide text-white select-none mb-3"
          >
            <span 
              onClick={() => {
                setCurrentNav('home');
                onBackToHome();
                scrollToTop();
              }}
              className="text-white hover:text-white/80 transition-colors cursor-pointer font-sans"
            >
              Home
            </span>
            <span className="text-red-600 font-bold">/</span>
            <span className="text-white font-semibold font-sans uppercase">
              GALLERY
            </span>
          </motion.div>

          {/* Main Page Title */}
          <div className="relative">
            <InteractiveHeading
              text="GALLERY"
              as="h1"
              parallaxDirection="left"
              parallaxStrength={35}
              className="font-display text-white font-semibold text-5xl sm:text-6xl lg:text-7xl uppercase tracking-tighter leading-[0.95]"
            />
          </div>

        </div>
      </section>

      {/* ==================== PORTFOLIO GRID SECTION ==================== */}
      <section className="bg-white py-20 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          
          {/* Header & Filter Tab Navigation */}
          <div className="mb-12 border-b border-gray-100 pb-4">
            <h2 className="text-[#011328] font-bold text-2xl md:text-3xl font-sans tracking-tight mb-5">
              From Our Gallery
            </h2>

            <div className="flex gap-5 md:gap-8 items-center overflow-x-auto scrollbar-none pb-1 -mx-6 px-6 md:mx-0 md:px-0">
              {['All', 'Office Fit-Out', 'Residential', 'Warehouse', 'MEP', 'Renovation'].map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category as any)}
                    className="relative py-2 focus:outline-none transition-colors cursor-pointer bg-transparent border-none shrink-0"
                  >
                    <span className={`text-xs font-semibold tracking-wide uppercase whitespace-nowrap transition-colors duration-200 ${
                      isActive ? 'text-[#011328]' : 'text-gray-400 hover:text-gray-700'
                    }`}>
                      {category}
                    </span>
                    {isActive && (
                      <motion.div
                        layoutId="activeCategoryIndicator"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-red-600"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Premium Masonry 'Zig-Zag' Grid Execution */}
          <motion.div 
            layout 
            className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
          >
            <AnimatePresence mode="popLayout">
              {GALLERY_ITEMS
                .filter(item => selectedCategory === 'All' || item.category === selectedCategory)
                .map((item) => (
                  <motion.div
                    layout
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    className="w-full break-inside-avoid rounded-lg overflow-hidden relative shadow-sm hover:shadow-md transition-all duration-300 group cursor-pointer mb-6 bg-neutral-50 border border-neutral-100"
                  >
                    {/* Image Card Element */}
                    <div className="relative overflow-hidden w-full h-full">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      
                      {/* Premium Soft Overlay & Details */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-left">
                        <span className="text-[10px] font-mono tracking-widest text-red-500 uppercase font-bold mb-1">
                          {item.category}
                        </span>
                        <h3 className="text-white font-sans font-bold text-lg leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-white/70 font-sans text-xs mt-1 line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>

      <Footer 
        theme="light" 
        setCurrentPage={setCurrentNav} 
        openModal={openModal} 
        setAboutActiveTab={setAboutActiveTab} 
        currentPage="gallery"
      />

    </div>
  );
}
