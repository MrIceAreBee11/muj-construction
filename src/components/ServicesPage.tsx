import { useState, useEffect } from 'react';
import { scrollToTop } from '../lib/scroll';
import Logo from './Logo';
import { motion, AnimatePresence } from 'motion/react';
import InteractiveHeading from './InteractiveHeading';
import Footer from './Footer';
import { LogoCloud } from "@/components/ui/logo-cloud-3";
import { InfiniteSlider } from "@/components/ui/infinite-slider";
import {
  Building,
  Zap,
  Wrench,
  Droplet,
  Clock,
  ShieldCheck,
  Award,
  Cpu,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  Home,
  ShoppingBag,
  Box,
  Factory,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  Facebook,
  Linkedin,
  Instagram,
  Youtube,
  Users,
  Briefcase,
  Compass,
  ClipboardCheck,
  HardHat
} from 'lucide-react';

interface ServicesPageProps {
  onBackToHome: () => void;
  openModal: (type: 'quote' | 'about' | 'services' | 'projects' | 'contact' | null) => void;
  currentNav: 'home' | 'projects' | 'services' | 'contact' | 'profile' | 'gallery' | 'video' | 'faq';
  setCurrentNav: (val: 'home' | 'projects' | 'services' | 'contact' | 'profile' | 'gallery' | 'video' | 'faq') => void;
  setAboutActiveTab?: (tab: 'profile' | 'gallery' | 'video' | 'faq') => void;
}

const detailedServiceData = [
  {
    title: "Renovation House/Warehouse",
    fullDesc: "Complete structural renovation, refurbishment, and capacity upgrades for existing commercial, industrial, and residential spaces. We improve performance, load capacity, and aesthetic layout with minimal disruption to your ongoing operations.",
    tags: ["STRUCTURAL INTEGRITY", "SPACE OPTIMIZATION", "CODE COMPLIANCE"]
  },
  {
    title: "Fit Out Office",
    fullDesc: "Tailored interior solutions from drywall layout, acoustic ceiling installation, flooring, glazing partitions, custom cabinetry, and premium finishes. Designed to maximize workflow and reinforce corporate identity.",
    tags: ["INTERIOR BRANDING", "ACOUSTICS", "ERGONOMIC LAYOUTS"]
  },
  {
    title: "Infrastructure",
    fullDesc: "Professional heavy-civil site preparation, excavation, foundation reinforcement, drainage corridors, access paving, and site support networks engineered for ultimate lifespan.",
    tags: ["CIVIL FOUNDATIONS", "EARTHWORKS", "UTILITY PATHS"]
  },
  {
    title: "HVAC System",
    fullDesc: "Industrial and commercial mechanical air systems, including high-capacity chillers, air handling units (AHU), computerized climate zoning, and optimized ventilation distribution.",
    tags: ["THERMAL COMFORT", "AIR FILTRATION", "ENERGY EFFICIENCY"]
  },
  {
    title: "Panel Builder",
    fullDesc: "In-house engineering, assembly, and testing of low-voltage/medium-voltage electrical control panels, switchgear cabinets, automation relays, and circuit breakers matching global standard certifications.",
    tags: ["CUSTOM SWITCHGEAR", "LOAD BALANCING", "FACTORY COMPLIANT"]
  },
  {
    title: "Power Supply Integration",
    fullDesc: "Sustained high-voltage distribution wiring, backup generator plants, uninterruptible power supplies (UPS), sub-station setup, and automatic transfer switches for uninterrupted daily operations.",
    tags: ["EMERGENCY BACKUP", "GRID COUPLING", "OVERLOAD PROTECTION"]
  },
  {
    title: "Special Lightning",
    fullDesc: "Bespoke architectural, industrial, and hazard-zone lightning protection grids and advanced exterior surge containment structures designed to meet safety codes and energy standards.",
    tags: ["ARCHITECTURAL FAÇADE", "HIGH-LUX INDUSTRIAL", "LED INTEGRATION"]
  },
  {
    title: "Indoor & Outdoor",
    fullDesc: "Robust mechanical and electrical installations engineered for tough ambient conditions, including weatherproofing, explosion-proofing, and high-temperature operational environments.",
    tags: ["EXPLOSION-PROOF", "WEATHERPROOF COATING", "UTILITY LOOPS"]
  },
  {
    title: "Wastewater Treatment",
    fullDesc: "Biological and mechanical water filtration, sewage treatment systems (STP), grease separators, and automated pH balancing equipment for guaranteed industrial environmental compliance.",
    tags: ["STP SYSTEMS", "ECO RECYCLING", "REGULATORY REVIEWS"]
  },
  {
    title: "Clean Water Pipeline",
    fullDesc: "High-pressure clean water supply networks, pumping stations, backflow preventers, and sanitary plumbing systems for reliable utility routing in large commercial buildings.",
    tags: ["SANITARY LOOPS", "HIGH-PRESSURE PUMPS", "POTABLE NETWORKS"]
  }
];

const logos = [
  { src: "/partners/3m_logo_standardized.svg", alt: "3M" },
  { src: "/partners/bosch_logo_standardized.svg", alt: "Bosch" },
  { src: "/partners/daikin_logo_standardized.svg", alt: "Daikin" },
  { src: "/partners/ergotec_logo_standardized.png", alt: "Ergotec" },
  { src: "/partners/fischer_logo_standardized.svg", alt: "Fischer" },
  { src: "/partners/hikvision_logo_standardized.svg", alt: "Hikvision" },
  { src: "/partners/hilti_logo_standardized.svg", alt: "Hilti" },
  { src: "/partners/jotun_logo_standardized.svg", alt: "Jotun" },
  { src: "/partners/kansai_paint_logo_standardized.png", alt: "Kansai Paint" },
  { src: "/partners/makita_logo_standardized.png", alt: "Makita" },
  { src: "/partners/onda_logo_standardized.svg", alt: "Onda" },
  { src: "/partners/osram_logo_standardized.png", alt: "OSRAM" },
  { src: "/partners/philips_logo_standardized.svg", alt: "Philips" },
  { src: "/partners/rucika_logo_standardized.png", alt: "Rucika" },
  { src: "/partners/schneider_electric_logo_standardized.svg", alt: "Schneider Electric" },
  { src: "/partners/semen_garuda_logo_standardized.png", alt: "Semen Garuda" },
  { src: "/partners/wasser_logo_standardized.svg", alt: "Wasser" },
  { src: "/partners/broco_logo_standardized.png", alt: "Broco" },
  { src: "/partners/grc_board_logo_standardized.png", alt: "GRC Board" },
  { src: "/partners/nippon_paint_logo_standardized.png", alt: "Nippon Paint" }
];


export default function ServicesPage({
  onBackToHome,
  openModal,
  currentNav,
  setCurrentNav,
  setAboutActiveTab
}: ServicesPageProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const [isMobileAboutOpen, setIsMobileAboutOpen] = useState(false);
  const [selectedDetailedService, setSelectedDetailedService] = useState<number>(0);
  const [isMobileHero, setIsMobileHero] = useState(false);
  const [imageBuster] = useState(() => Date.now());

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

  useEffect(() => {
    const handleResize = () => {
      setIsMobileHero(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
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
        if (setAboutActiveTab) setAboutActiveTab('profile');
        openModal('about');
        setIsMobileMenuOpen(false);
      },
      hasDropdown: true,
    },
    {
      label: 'Services',
      action: () => {
        scrollToTop();
        setIsMobileMenuOpen(false);
      },
      active: true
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
      }
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 relative font-sans overflow-x-hidden select-none">

      {/* ==================== HEADER NAVBAR (UNCHANGED EXCEPTION) ==================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled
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
                    className={`font-sans text-xs md:text-sm font-semibold tracking-wide transition-colors py-1 cursor-pointer flex items-center gap-1 group bg-transparent border-none ${item.active ? 'text-[#0156C5]' : 'text-neutral-600 hover:text-[#0156C5]'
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
                                  setCurrentNav('gallery');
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
                              className="w-full text-left px-4 py-2.5 text-xs text-neutral-700 hover:text-[#0156C5] hover:bg-neutral-50 transition-colors font-sans block font-semibold tracking-wide cursor-pointer bg-white border-none"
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
                      className={`text-sm font-bold uppercase tracking-wider py-2 transition-colors cursor-pointer flex items-center justify-between text-left bg-white border-none ${item.active ? 'text-[#0156C5]' : 'text-neutral-700 hover:text-[#0156C5]'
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
                                setCurrentNav('gallery');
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
                            className="text-xs text-neutral-500 hover:text-[#0156C5] py-1 text-left font-semibold cursor-pointer bg-transparent border-none"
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

      {/* ==================== SECTION 1: HERO SECTION ==================== */}
      <section
        className="relative w-full min-h-screen flex items-center border-b border-neutral-100 bg-white"
        style={{
          background: isMobileHero
            ? `linear-gradient(to bottom, rgba(255,255,255,1) 0%, rgba(255,255,255,1) 55%, rgba(255,255,255,0) 85%, rgba(255,255,255,0) 100%), url('https://res.cloudinary.com/dmk3615za/image/upload/v1782875267/hero_services_gdhkvt.jpg') no-repeat center bottom / cover`
            : `linear-gradient(to right, rgba(255,255,255,1) 0%, rgba(255,255,255,1) 35%, rgba(255,255,255,0) 65%, rgba(255,255,255,0) 100%), url('https://res.cloudinary.com/dmk3615za/image/upload/v1782875267/hero_services_gdhkvt.jpg') no-repeat center right / cover`,
        }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-16 w-full pt-32 pb-24 md:pt-36 md:pb-24">
          <div className="max-w-xl lg:max-w-2xl text-left flex flex-col justify-center">
            <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.25em] text-[#0156C5] font-extrabold block mb-3">
              WHAT WE DO
            </span>
            <InteractiveHeading
              as="h1"
              text={"OUR\nSERVICES"}
              className="font-display text-5xl sm:text-6xl lg:text-[5rem] xl:text-[5.5rem] font-semibold text-[#021B4E] uppercase tracking-tighter leading-[0.95] mb-6"
              parallaxDirection="right"
              parallaxStrength={40}
            />
            <p className="text-neutral-600 text-sm md:text-base leading-relaxed max-w-md font-sans font-medium mb-6">
              We deliver integrated construction and engineering solutions tailored to your needs. From concept to completion, our expertise ensures quality, safety, and long-term value in every project.
            </p>

            {/* Horizontal Red Line */}
            <div className="w-[32px] h-[2px] bg-[#FF1E27] my-6" />

            {/* Explore Link */}
            <motion.button
              onClick={() => {
                const el = document.getElementById('core-categories');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.97 }}
              className="group text-[#021B4E] hover:text-[#0156C5] transition-colors font-bold text-xs uppercase flex items-center gap-2 cursor-pointer bg-transparent border-none p-0 w-fit"
            >
              <span>EXPLORE OUR CAPABILITIES</span>
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              >
                <ArrowRight size={14} className="stroke-[2.5px] text-[#0156C5]" />
              </motion.span>
            </motion.button>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 2: OUR APPROACH ==================== */}
      <section className="relative bg-[#021B4E] py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-16 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            {/* Left Column Text & Grid */}
            <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-10 py-4">
              <div className="space-y-4">
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-blue-400 font-extrabold block">
                  OUR APPROACH
                </span>
                <InteractiveHeading
                  as="h2"
                  text={"Built on Precision,\nDelivered with Integrity"}
                  className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white uppercase tracking-tight leading-tight"
                  parallaxDirection="left"
                  parallaxStrength={30}
                />
                <p className="text-neutral-300 text-sm md:text-base leading-relaxed max-w-xl">
                  We combine technical expertise, innovative methods, and a commitment to excellence to build spaces that inspire and perform.
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-8">
                {[
                  { title: "QUALITY", desc: "High standards in every phase", icon: <Award className="h-5 w-5" /> },
                  { title: "SAFETY", desc: "Zero compromise on safety", icon: <ShieldCheck className="h-5 w-5" /> },
                  { title: "ON-TIME", desc: "Committed to your schedule", icon: <Clock className="h-5 w-5" /> },
                  { title: "INTEGRITY", desc: "Transparent process, lasting trust", icon: <Users className="h-5 w-5" /> },
                ].map((stat, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: 0.1 * idx }}
                    whileHover={{ x: 4 }}
                    className="flex flex-col space-y-2.5 group cursor-default"
                  >
                    <motion.div
                      whileHover={{ scale: 1.08, rotate: 5, borderColor: "#FF1E27", color: "#FF1E27" }}
                      className="h-10 w-10 border border-white/20 rounded-none flex items-center justify-center text-white shrink-0 transition-all"
                    >
                      {stat.icon}
                    </motion.div>
                    <div>
                      <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider group-hover:text-blue-400 transition-colors">
                        {stat.title}
                      </h4>
                      <p className="text-[11px] text-neutral-300 font-sans mt-1">
                        {stat.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right Column Architectural Image */}
            <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-full overflow-hidden">
              <motion.div
                initial={{ scale: 1.1, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="absolute inset-0 w-full h-full"
              >
                <motion.img
                  src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=800&auto=format&fit=crop"
                  alt="Architectural steel cladding"
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.6 }}
                  className="w-full h-full object-cover brightness-[0.85] contrast-[1.1]"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 3: CORE SERVICE CATEGORIES ==================== */}
      <section id="core-categories" className="py-24 bg-white scroll-mt-20 border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-6 md:px-16 w-full text-center space-y-4">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#0156C5] font-extrabold block">
            OUR CORE SERVICE CATEGORIES
          </span>
          <InteractiveHeading
            as="h2"
            text="Comprehensive Solutions for Every Need"
            className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-neutral-900 uppercase tracking-tight justify-center text-center flex"
            parallaxDirection="right"
            parallaxStrength={20}
          />
          <div className="w-12 h-1 bg-[#FF1E27] mx-auto mt-4" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pt-12">
            {[
              {
                title: "CIVIL",
                desc: "Civil construction and renovation services for functional, durable, and efficient built environments.",
                image: "/services/civil.jpg",
                icon: <Building className="h-5 w-5 text-white" />,
                sub: [
                  { name: "Renovation House/Warehouse", detail: "Renovation and upgrading services for houses, warehouses, and existing buildings." },
                  { name: "Fit Out Office", detail: "Office fit out solutions covering workplace planning, partitions, ceiling, flooring, finishes, and interior functionality." },
                  { name: "Infrastructure", detail: "Support for infrastructure works including site preparation, structural work, access roads, utility support, and related requirements." }
                ]
              },
              {
                title: "ELECTRICAL SYSTEM",
                desc: "Reliable electrical solutions designed for performance, safety, and uninterrupted operation.",
                image: "/services/electrical_system.jpg",
                icon: <Zap className="h-5 w-5 text-white" />,
                sub: [
                  { name: "HVAC System", detail: "Integrated HVAC support for comfortable and efficient climate control." },
                  { name: "Panel Builder", detail: "Custom electrical panel fabrication and assembly tailored to project requirements." },
                  { name: "Power Supply Integration", detail: "End-to-end power supply integration ensuring stable distribution and safe connection." }
                ]
              },
              {
                title: "MECHANICAL ELECTRICAL",
                desc: "Mechanical and electrical installation services that support operational readiness and technical performance.",
                image: "/services/mechanical_electrical.jpg",
                icon: <Wrench className="h-5 w-5 text-white" />,
                sub: [
                  { name: "Special Lightning", detail: "Specialized lighting systems for functional, decorative, architectural, or industrial applications." },
                  { name: "Indoor & Outdoor", detail: "Integrated mechanical-electrical works for both indoor and outdoor environments." },
                  { name: "Cabling", detail: "Organized and professional cabling works for power, network, and supporting systems." }
                ]
              },
              {
                title: "PLUMBING SYSTEM",
                desc: "Plumbing solutions for clean water, wastewater, and efficient utility management.",
                image: "/services/plumbing_system.jpg",
                icon: <Droplet className="h-5 w-5 text-white" />,
                sub: [
                  { name: "Wastewater Treatment", detail: "Wastewater handling and treatment system solutions that support environmental compliance." },
                  { name: "Clean Water Pipeline", detail: "Design and installation of clean water pipeline systems for reliable water distribution." }
                ]
              }
            ].map((cat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                whileHover={{ y: -8 }}
                className="bg-white border border-neutral-200/80 rounded-none overflow-hidden flex flex-col text-left group transition-[border-color,box-shadow] duration-300 hover:border-[#0156C5]/30 hover:shadow-[0_20px_25px_-5px_rgb(0_0_0/0.1),0_8px_10px_-6px_rgb(0_0_0/0.1)]"
              >
                {/* Image & Floating Badge */}
                <div className="relative h-48 bg-neutral-100 shrink-0">
                  <div className="absolute inset-0 overflow-hidden">
                    <motion.img
                      src={cat.image}
                      alt={cat.title}
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="absolute bottom-0 left-6 translate-y-1/2 h-12 w-12 bg-[#0156C5] rounded-full flex items-center justify-center shadow-lg border-2 border-white z-10 transition-transform duration-300 cursor-pointer"
                  >
                    {cat.icon}
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6 pt-10 flex-1 flex flex-col space-y-6">
                  <div className="space-y-2">
                    <h3 className="font-display font-black text-lg text-neutral-900 tracking-wide uppercase">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-neutral-500 leading-relaxed font-sans font-medium">
                      {cat.desc}
                    </p>
                  </div>

                  <div className="space-y-4 pt-5 border-t border-neutral-100 flex-1">
                    {cat.sub.map((subItem, sIdx) => (
                      <div key={sIdx} className="space-y-1">
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#0156C5] shrink-0 mt-0.5" />
                          <h4 className="text-xs font-bold text-neutral-800 tracking-wide uppercase">
                            {subItem.name}
                          </h4>
                        </div>
                        <p className="pl-5.5 text-[10px] text-neutral-500 leading-normal font-sans">
                          {subItem.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== SECTION 4: OUR DETAILED SERVICES ==================== */}
      <section className="py-20 bg-white border-b border-neutral-150">
        <div className="max-w-7xl mx-auto px-6 md:px-16 w-full text-left space-y-8">

          <div className="space-y-3">
            <InteractiveHeading
              as="h3"
              text="OUR DETAILED SERVICES"
              className="font-display font-semibold text-2xl text-neutral-900 uppercase tracking-tight"
              parallaxDirection="left"
              parallaxStrength={15}
            />
            <div className="w-12 h-1 bg-[#FF1E27]" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10 gap-3 md:gap-4 rounded-none bg-transparent">
            {[
              { title: "Renovation House/Warehouse", icon: <Building className="h-5 w-5 text-[#0156C5]" /> },
              { title: "Fit Out Office", icon: <Briefcase className="h-5 w-5 text-[#0156C5]" /> },
              { title: "Infrastructure", icon: <Compass className="h-5 w-5 text-[#0156C5]" /> },
              { title: "HVAC System", icon: <Zap className="h-5 w-5 text-[#0156C5]" /> },
              { title: "Panel Builder", icon: <Cpu className="h-5 w-5 text-[#0156C5]" /> },
              { title: "Power Supply Integration", icon: <Zap className="h-5 w-5 text-[#0156C5]" /> },
              { title: "Special Lightning", icon: <Award className="h-5 w-5 text-[#0156C5]" /> },
              { title: "Indoor & Outdoor", icon: <Home className="h-5 w-5 text-[#0156C5]" /> },
              { title: "Wastewater Treatment", icon: <Droplet className="h-5 w-5 text-[#0156C5]" /> },
              { title: "Clean Water Pipeline", icon: <CheckCircle2 className="h-5 w-5 text-[#0156C5]" /> },
            ].map((item, idx) => {
              const isSelected = selectedDetailedService === idx;
              return (
                <motion.button
                  key={idx}
                  onClick={() => setSelectedDetailedService(idx)}
                  whileHover={{
                    y: -4,
                    scale: 1.03,
                    boxShadow: isSelected ? "0 10px 15px -3px rgba(1, 86, 197, 0.15)" : "0 4px 6px -1px rgba(0, 0, 0, 0.05)"
                  }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className={`p-3 md:p-4 flex flex-col items-center justify-start gap-3 text-center transition-all cursor-pointer border rounded-md h-full min-h-[110px] min-w-0 w-full overflow-hidden ${isSelected
                    ? 'bg-white border-[#0156C5] ring-2 ring-[#0156C5]/20 z-10'
                    : 'bg-neutral-50/50 hover:bg-white text-neutral-600 hover:text-neutral-900 border-neutral-200'
                    }`}
                >
                  <div className="h-16 flex items-center justify-center w-full shrink-0">
                    <div className={`p-2 rounded-full transition-transform ${isSelected ? 'scale-110 bg-[#0156C5]/10' : 'bg-transparent'} flex items-center justify-center`}>
                      {item.icon}
                    </div>
                  </div>
                  <span
                    className={`text-[9px] md:text-[9.5px] font-bold font-sans uppercase tracking-wider leading-snug break-words whitespace-normal text-balance text-center max-w-full w-full px-1 ${isSelected ? 'text-neutral-900 font-extrabold' : 'text-neutral-500'
                      }`}
                    style={{ overflowWrap: 'break-word', wordBreak: 'break-word' }}
                  >
                    {item.title}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedDetailedService}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="p-6 md:p-8 border border-neutral-200 bg-neutral-50/50 rounded-none flex flex-col md:flex-row gap-6 items-start justify-between text-left"
            >
              <div className="space-y-3 max-w-3xl">
                <h4 className="font-display font-semibold text-lg text-neutral-900 uppercase tracking-wider">
                  {detailedServiceData[selectedDetailedService].title}
                </h4>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {detailedServiceData[selectedDetailedService].fullDesc}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {detailedServiceData[selectedDetailedService].tags.map((tag, tIdx) => (
                    <span key={tIdx} className="bg-[#0156C5]/5 border border-[#0156C5]/10 text-[#0156C5] text-[10px] font-mono uppercase px-2.5 py-1">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <motion.button
                onClick={() => openModal('contact')}
                whileHover={{ y: -3, scale: 1.02, backgroundColor: "#025dd5", boxShadow: "0 10px 15px -3px rgba(1, 86, 197, 0.3)" }}
                whileTap={{ scale: 0.98 }}
                className="bg-[#0156C5] text-white font-bold text-xs uppercase px-5 py-3 rounded-none flex items-center gap-2 transition-all shrink-0 border-none cursor-pointer"
              >
                <span>REQUEST DETAILED BRIEF</span>
                <ArrowRight size={12} className="stroke-[2.5px]" />
              </motion.button>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ==================== SECTION 5: OUR PROCESS ==================== */}
      <section className="py-24 bg-neutral-50/50 border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-6 md:px-16 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column */}
            <div className="lg:col-span-4 text-left space-y-4">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#0156C5] font-extrabold block">
                OUR PROCESS
              </span>
              <InteractiveHeading
                as="h2"
                text={"A Proven Process\nfor Successful Delivery"}
                className="font-display text-3xl md:text-4xl font-semibold text-neutral-900 uppercase tracking-tight leading-tight"
                parallaxDirection="left"
                parallaxStrength={20}
              />
              <div className="w-12 h-1 bg-[#FF1E27] mt-3 mb-6" />
              <p className="text-neutral-500 text-xs sm:text-sm leading-relaxed max-w-md">
                A clear and structured approach that ensures quality, safety, and on-time project delivery.
              </p>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-8 w-full">
              {/* Desktop View */}
              <div className="hidden md:flex items-start justify-between relative w-full pt-4">
                {/* Interactive background line that animates wide on scroll view */}
                <div className="absolute top-[28px] left-[32px] right-[32px] h-[2px] bg-neutral-200 z-0 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    className="h-full bg-gradient-to-r from-[#0156C5] via-[#FF1E27] to-[#0156C5]"
                  />
                </div>

                {[
                  { num: "01", title: "Consultation", icon: <Users className="h-5 w-5 text-white" />, desc: "We understand your needs, goals, and project requirements." },
                  { num: "02", title: "Site Assessment", icon: <ClipboardCheck className="h-5 w-5 text-white" />, desc: "We evaluate the site conditions, scope, and constraints." },
                  { num: "03", title: "Technical Planning", icon: <Compass className="h-5 w-5 text-white" />, desc: "We develop the optimal plan, design, and execution strategy." },
                  { num: "04", title: "Execution & Installation", icon: <HardHat className="h-5 w-5 text-white" />, desc: "Our team executes with precision, quality, and strict safety standards." },
                  { num: "05", title: "Testing & Handover", icon: <ShieldCheck className="h-5 w-5 text-white" />, desc: "We test, inspect, and handover a reliable turnkey solution." }
                ].map((step, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: 0.12 * idx }}
                    className="flex-1 flex flex-col items-center px-2 relative z-10 text-center group"
                  >
                    <motion.div
                      whileHover={{ scale: 1.12, rotate: 3, backgroundColor: "#FF1E27" }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                      className="h-14 w-14 rounded-full bg-[#0156C5] flex items-center justify-center shadow-lg border-4 border-white cursor-default transition-colors duration-300"
                    >
                      {step.icon}
                    </motion.div>
                    <div className="mt-5 space-y-1">
                      <span className="text-[10px] font-mono text-[#0156C5] font-bold tracking-widest uppercase block">
                        {step.num} {step.title}
                      </span>
                      <p className="text-[10.5px] text-neutral-500 leading-normal max-w-[140px] mx-auto font-sans">
                        {step.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Mobile View */}
              <div className="md:hidden flex flex-col gap-8 relative pl-6 text-left border-l border-neutral-200">
                {[
                  { num: "01", title: "Consultation", icon: <Users className="h-4 w-4 text-white" />, desc: "We understand your needs, goals, and project requirements." },
                  { num: "02", title: "Site Assessment", icon: <ClipboardCheck className="h-4 w-4 text-white" />, desc: "We evaluate the site conditions, scope, and constraints." },
                  { num: "03", title: "Technical Planning", icon: <Compass className="h-4 w-4 text-white" />, desc: "We develop the optimal plan, design, and execution strategy." },
                  { num: "04", title: "Execution & Installation", icon: <HardHat className="h-4 w-4 text-white" />, desc: "Our team executes with precision, quality, and strict safety standards." },
                  { num: "05", title: "Testing & Handover", icon: <ShieldCheck className="h-4 w-4 text-white" />, desc: "We test, inspect, and handover a reliable turnkey solution." }
                ].map((step, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.12 * idx }}
                    className="relative space-y-1.5 pl-6"
                  >
                    <motion.div
                      whileTap={{ scale: 1.1 }}
                      className="absolute -left-[37px] top-0 h-8 w-8 rounded-full bg-[#0156C5] flex items-center justify-center border-2 border-white shadow-md"
                    >
                      {step.icon}
                    </motion.div>
                    <h4 className="font-display font-bold text-xs text-neutral-900 uppercase tracking-wider">
                      {step.num} {step.title}
                    </h4>
                    <p className="text-xs text-neutral-500 leading-relaxed max-w-md font-sans">
                      {step.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 5.5: OUR PARTNERS ==================== */}
      <section className="relative py-20 bg-[#05111F] border-b border-white/5 w-full overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#0156C5]/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 flex flex-col items-center text-center gap-2 relative z-10">
          <span className="text-[10px] font-mono uppercase tracking-[0.28em] text-[#4A8FE8] font-extrabold block">
            OUR PARTNERS
          </span>
          <h2 className="font-display text-2xl md:text-3xl font-extrabold tracking-tight mt-1 text-white uppercase">
            TRUSTED BY EXPERTS, USED BY LEADERS
          </h2>
          <p className="text-neutral-400 text-sm max-w-2xl mx-auto mt-2 mb-10 leading-relaxed">
            We partner with world-class manufacturers and industrial brands to source high-grade materials and equipment for our projects.
          </p>
        </div>

        {/* Slider Track */}
        <div className="w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
          <InfiniteSlider gap={16} speed={60} speedOnHover={180}>
            {logos.map((logo) => (
              <div
                key={`partner-${logo.alt}`}
                className="flex-shrink-0 flex items-center justify-center
                           bg-white/5 hover:bg-white/10
                           border border-white/10 hover:border-white/25
                           rounded-xl px-6 py-4
                           transition-all duration-300 cursor-default
                           group"
                style={{ minWidth: '140px', height: '72px' }}
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="max-h-9 max-w-[110px] w-auto object-contain
                             brightness-0 invert opacity-50
                             group-hover:opacity-100 group-hover:brightness-100 group-hover:invert-0
                             transition-all duration-400 select-none pointer-events-none"
                  loading="lazy"
                  draggable={false}
                />
              </div>
            ))}
          </InfiniteSlider>
        </div>

        {/* Second row — reversed */}
        <div className="w-full overflow-hidden mt-4 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
          <InfiniteSlider gap={16} reverse speed={70} speedOnHover={180}>
            {[...logos].reverse().map((logo) => (
              <div
                key={`partner-rev-${logo.alt}`}
                className="flex-shrink-0 flex items-center justify-center
                           bg-white/5 hover:bg-white/10
                           border border-white/10 hover:border-white/25
                           rounded-xl px-6 py-4
                           transition-all duration-300 cursor-default
                           group"
                style={{ minWidth: '140px', height: '72px' }}
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="max-h-9 max-w-[110px] w-auto object-contain
                             brightness-0 invert opacity-50
                             group-hover:opacity-100 group-hover:brightness-100 group-hover:invert-0
                             transition-all duration-400 select-none pointer-events-none"
                  loading="lazy"
                  draggable={false}
                />
              </div>
            ))}
          </InfiniteSlider>
        </div>
      </section>

      {/* ==================== SECTION 6: CTA BANNER ==================== */}
      <section className="relative py-24 overflow-hidden border-t border-neutral-100 bg-[#021B4E]">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <motion.img
            initial={{ scale: 1.15 }}
            whileInView={{ scale: 1.02 }}
            viewport={{ once: false }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1500&auto=format&fit=crop"
            alt="Construction background"
            className="w-full h-full object-cover brightness-[0.2] opacity-45"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-16 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-left">
          <div className="space-y-3 max-w-2xl text-white">
            <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
              LET'S BUILD
            </span>
            <InteractiveHeading
              as="h2"
              text="YOUR NEXT PROJECT"
              className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold uppercase tracking-tight leading-none text-white"
              parallaxDirection="right"
              parallaxStrength={15}
            />
            <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed font-sans font-medium">
              Partner with MUJ Construction for reliable, high-quality construction and engineering solutions that deliver lasting value and confidence.
            </p>
          </div>

          <motion.button
            onClick={() => openModal('contact')}
            whileHover={{ y: -4, scale: 1.03, backgroundColor: "#025dd5", boxShadow: "0 20px 25px -5px rgba(1, 86, 197, 0.4)" }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="bg-[#0156C5] hover:bg-blue-600 text-white font-bold text-xs sm:text-sm tracking-wider uppercase px-8 py-4.5 flex items-center gap-2.5 transition-all cursor-pointer shadow-xl rounded-none shrink-0 border-none"
          >
            <span>TALK TO OUR TEAM</span>
            <ArrowRight size={16} className="stroke-[3px]" />
          </motion.button>
        </div>
      </section>

      {/* ==================== SECTION 7: FOOTER ==================== */}
      <Footer
        theme="light"
        setCurrentPage={setCurrentNav}
        openModal={openModal}
        setAboutActiveTab={setAboutActiveTab}
        currentPage="services"
      />

    </div>
  );
}
