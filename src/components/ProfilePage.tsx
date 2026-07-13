import { useState, useEffect } from 'react';
import { scrollToTop } from '../lib/scroll';
import Logo from './Logo';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import InteractiveHeading from './InteractiveHeading';
import Footer from './Footer';
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  Facebook,
  Linkedin,
  Instagram,
  Youtube,
  Star,
  Award,
  ShieldCheck,
  Flame,
  User,
  FileText,
  Building2,
  Users,
  ThumbsUp,
  Calendar,
  MapPin,
  CheckSquare,
  Settings,
  Eye,
  Target,
  Shield,
  Lightbulb,
  HardHat,
  Handshake,
  TrendingUp,
  Briefcase,
  Building,
  Wrench,
  Cpu,
  Zap,
  Fan,
  Droplet,
  Leaf,
  Globe,
  Heart
} from 'lucide-react';

interface ProfilePageProps {
  onBackToHome: () => void;
  openModal: (type: 'quote' | 'about' | 'services' | 'projects' | 'contact' | null) => void;
  currentNav: 'home' | 'projects' | 'services' | 'contact' | 'profile' | 'gallery' | 'video' | 'faq';
  setCurrentNav: (val: 'home' | 'projects' | 'services' | 'contact' | 'profile' | 'gallery' | 'video' | 'faq') => void;
  setAboutActiveTab?: (tab: 'profile' | 'gallery' | 'video' | 'faq') => void;
}

export default function ProfilePage({
  onBackToHome,
  openModal,
  currentNav,
  setCurrentNav,
  setAboutActiveTab
}: ProfilePageProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const [isMobileAboutOpen, setIsMobileAboutOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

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
      action: () => { },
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
        setCurrentNav('contact');
        scrollToTop();
        setIsMobileMenuOpen(false);
      },
      active: false
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white relative font-sans overflow-x-hidden select-none">

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-600 via-red-500 to-blue-500 origin-[0%] z-[100]"
        style={{ scaleX }}
      />

      {/* ==================== HEADER NAVBAR ==================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled
          ? 'bg-black/90 border-b border-white/5 py-4'
          : 'bg-transparent py-6 md:py-8'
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
              <span className="font-display font-black text-xl md:text-2xl text-white tracking-wide uppercase leading-none">
                MUJ
              </span>
              <span className="tracking-[0.24em] text-[8px] md:text-[9.5px] text-gray-400 uppercase font-sans font-medium mt-1 leading-none">
                CONSTRUCTION
              </span>
            </div>
          </div>

          {/* DESKTOP NAVIGATION MENU */}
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
                    className={`font-sans text-xs md:text-sm font-semibold tracking-wide transition-colors py-1 cursor-pointer flex items-center gap-1 group bg-transparent border-none ${item.active ? 'text-white' : 'text-gray-300 hover:text-white'
                      }`}
                  >
                    <span className="relative">
                      {item.label}
                      {item.active ? (
                        <div className="absolute -bottom-2 left-0 right-0 h-[2px] flex">
                          <div className="w-1/2 h-full bg-[#FF1E27]" />
                          <div className="w-1/2 h-full bg-white" />
                        </div>
                      ) : (
                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 group-hover:w-full h-[2px] bg-white/60 transition-all duration-300 origin-center" />
                      )}
                    </span>
                    {item.hasDropdown && (
                      <ChevronDown size={12} className="text-gray-500 group-hover:text-white transition-colors" />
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
                          className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-neutral-950 border border-neutral-900 rounded-md shadow-2xl py-1.5 z-50"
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
                              className={`w-full text-left px-4 py-2.5 text-xs transition-colors font-sans block font-semibold tracking-wide cursor-pointer border-none bg-transparent ${subItem.id === 'profile' ? 'text-white bg-white/5' : 'text-gray-400 hover:text-white hover:bg-white/5'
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

          {/* DESKTOP CALL-TO-ACTION BUTTON PLACEHOLDER */}
          <div className="hidden lg:block w-[142px] invisible shrink-0"></div>

          {/* MOBILE MENU TOGGLE */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="block lg:hidden p-1.5 rounded bg-neutral-950 border border-neutral-900 text-gray-400 hover:text-white transition-all cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* MOBILE NAVIGATION DRAWER */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[73px] left-0 right-0 bg-neutral-950 border-b border-neutral-900 z-35 px-6 py-6 flex flex-col gap-5 lg:hidden overflow-hidden"
          >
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
                    className={`font-sans text-sm font-bold tracking-wider uppercase text-left w-full py-1 bg-transparent border-none ${item.active ? 'text-[#0156C5]' : 'text-gray-300'
                      } flex justify-between items-center`}
                  >
                    <span>{item.label}</span>
                    {isAboutUs && (
                      <ChevronDown size={16} className={`text-gray-500 transition-transform ${isMobileAboutOpen ? 'rotate-180' : ''}`} />
                    )}
                  </button>

                  {isAboutUs && isMobileAboutOpen && (
                    <div className="pl-4 border-l border-neutral-800 flex flex-col gap-3 mt-1 py-1">
                      {[
                        { name: 'Our Profile', id: 'profile' },
                        { name: 'Gallery', id: 'gallery' },
                        { name: 'Video Gallery', id: 'video' },
                        { name: 'FAQ', id: 'faq' },

                      ].map((sub) => (
                        <button
                          key={sub.id}
                          onClick={() => {
                            setIsMobileMenuOpen(false);
                            if (sub.id === 'profile') {
                              scrollToTop();
                            } else if (sub.id === 'gallery') {
                              setCurrentNav('gallery');
                              scrollToTop();
                            } else if (sub.id === 'video') {
                              setCurrentNav('video');
                              scrollToTop();
                            } else if (sub.id === 'faq') {
                              setCurrentNav('faq');
                              scrollToTop();
                            } else {
                              if (setAboutActiveTab) setAboutActiveTab(sub.id as any);
                              openModal('about');
                            }
                          }}
                          className={`text-left text-xs uppercase tracking-wider py-1 font-sans bg-transparent border-none ${sub.id === 'profile' ? 'text-[#0156C5] font-bold' : 'text-gray-400 hover:text-white'
                            }`}
                        >
                          {sub.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                openModal('quote');
              }}
              className="w-full bg-[#0156C5] hover:bg-[#017CFF] text-white font-bold text-xs tracking-wider uppercase py-3.5 flex items-center justify-center gap-2 mt-2 rounded-sm border-none cursor-pointer"
            >
              <span>Get a Quote</span>
              <ChevronRight size={14} className="stroke-[3px]" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== HERO SECTION ==================== */}
      <section
        className="relative w-full min-h-screen flex items-center bg-black overflow-hidden z-10"
        style={{
          backgroundImage: `url('https://res.cloudinary.com/dmk3615za/image/upload/v1782878418/hero_profile_cr7fd5.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent pointer-events-none -z-10" />

        {/* Subtle Atmospheric Glows matching other pages */}
        <div className="absolute top-1/4 left-10 w-[400px] h-[400px] bg-[#0156C5]/10 rounded-full blur-[150px] pointer-events-none -z-10" />
        <div className="absolute bottom-1/4 right-10 w-[400px] h-[400px] bg-[#FF1E27]/5 rounded-full blur-[150px] pointer-events-none -z-10" />

        {/* Content Container aligned matching the Navbar logo (max-w-7xl, px-6 md:px-16) */}
        <div className="max-w-7xl mx-auto px-6 md:px-16 w-full pt-32 pb-20 md:pt-36 md:pb-24 text-left">
          <div className="max-w-xl lg:max-w-2xl flex flex-col justify-center">

            {/* Subheading with dot */}
            <div className="flex items-center gap-1.5 mb-4">
              <span className="text-xs sm:text-sm font-mono uppercase tracking-widest text-gray-300 font-semibold block">
                WHO WE ARE
              </span>
              <span className="h-1.5 w-1.5 bg-red-600 rounded-full inline-block" />
            </div>

            {/* Main Heading */}
            <InteractiveHeading
              text="OUR PROFILE"
              as="h1"
              parallaxDirection="left"
              parallaxStrength={40}
              className="font-display text-[2.75rem] sm:text-[4rem] md:text-[80px] font-semibold leading-[1.05] tracking-tighter text-white uppercase mb-6 select-none"
            />

            {/* Description */}
            <p className="font-sans text-sm sm:text-base text-gray-300 leading-relaxed font-medium mb-6 max-w-xl">
              MUJ Construction is more than a construction company, we're your partner in turning visions into reality. Delivering high-quality, innovative, and sustainable solutions across every sector.
            </p>

            {/* Red Accent Line */}
            <div className="h-[2px] w-8 bg-[#FF1E27] mb-8" />

            {/* Call to Action */}
            <div className="flex flex-col gap-4">
              <motion.a
                id="explore-cta"
                href="#our-journey-section"
                whileHover={{ x: 6 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('our-journey-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex items-center gap-1.5 text-white font-mono text-sm font-semibold uppercase tracking-wider text-left bg-transparent border-none cursor-pointer group w-fit self-start p-0 no-underline"
              >
                <span className="group-hover:text-neutral-200 transition-colors">EXPLORE OUR JOURNEY</span>
                <span className="text-red-500 font-bold font-sans">&gt;</span>
              </motion.a>

              <motion.a
                href="/docs/MUJ.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 6 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="flex items-center gap-1.5 text-white font-mono text-sm font-semibold uppercase tracking-wider text-left bg-transparent border-none cursor-pointer group w-fit self-start p-0 no-underline"
              >
                <span className="group-hover:text-neutral-200 transition-colors">Download Our Company Profile</span>
                <span className="text-red-500 font-bold font-sans">&gt;</span>
              </motion.a>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== ABOUT/COMPANY OVERVIEW: TOP SECTION ==================== */}
      <div id="our-journey-section" className="bg-[#011328] py-16 px-6 md:px-12 lg:px-16 text-left overflow-hidden">
        <div className="max-w-7xl mx-auto">

          {/* TOP AREA: 2-Column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

            {/* Left Column: Text & Details */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-4"
            >
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-blue-500 font-bold block mb-1">
                  WHO WE ARE
                </span>
                <InteractiveHeading
                  text={"BUILDING WITH PURPOSE.\nDELIVERING EXCELLENCE."}
                  as="h2"
                  parallaxDirection="right"
                  parallaxStrength={30}
                  className="font-display text-2xl sm:text-3xl md:text-[34px] font-semibold text-white uppercase leading-tight tracking-tight"
                />
              </div>

              <p className="font-sans text-[13px] sm:text-sm text-gray-400 leading-relaxed font-normal text-justify">
                PT. Multitech Utama Jaya (MUJ) is a premier construction company established on November 17, 2019. Founded with a clear vision, MUJ has become a significant entity in construction business solutions, supported by a professional team of experienced experts delivering creative and innovative results.
              </p>
              <p className="font-sans text-[13px] sm:text-sm text-gray-400 leading-relaxed font-normal mt-2 text-justify">
                We are committed to prioritizing client satisfaction through high-quality construction, punctuality, efficiency, and cost flexibility. Our diverse portfolio spans various construction, mechanical, electrical, and plumbing (MEP) projects across residential, commercial, industrial, healthcare, banking, and F&B sectors.
              </p>

              {/* Details Grid (5 items matching reference) */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-4 pt-5 border-t border-white/5">

                {/* Founded */}
                <div className="flex gap-3 items-start">
                  <div className="text-blue-500 shrink-0 mt-0.5">
                    <Calendar size={18} />
                  </div>
                  <div>
                    <h4 className="text-white text-xs font-bold uppercase tracking-wider font-sans">Founded</h4>
                    <p className="text-gray-400 text-xs sm:text-sm mt-0.5">November 17, 2019</p>
                  </div>
                </div>

                {/* Project Completion */}
                <div className="flex gap-3 items-start">
                  <div className="text-blue-500 shrink-0 mt-0.5">
                    <CheckSquare size={18} />
                  </div>
                  <div>
                    <h4 className="text-white text-xs font-bold uppercase tracking-wider font-sans">Project Completion</h4>
                    <p className="text-gray-400 text-xs sm:text-sm mt-0.5 leading-snug">
                      48+ Completed Projects Successfully
                    </p>
                  </div>
                </div>

                {/* Headquarters */}
                <div className="flex gap-3 items-start">
                  <div className="text-blue-500 shrink-0 mt-0.5">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="text-white text-xs font-bold uppercase tracking-wider font-sans">Headquarters</h4>
                    <p className="text-gray-400 text-xs sm:text-sm mt-0.5">Bekasi, Indonesia</p>
                  </div>
                </div>

                {/* Core Services */}
                <div className="flex gap-3 items-start">
                  <div className="text-blue-500 shrink-0 mt-0.5">
                    <Settings size={18} />
                  </div>
                  <div>
                    <h4 className="text-white text-xs font-bold uppercase tracking-wider font-sans">Core Services</h4>
                    <p className="text-gray-400 text-xs sm:text-sm mt-0.5 leading-snug">
                      Construction | Civil | MEP |<br />Renovation | Interior
                    </p>
                  </div>
                </div>

                {/* Expertise */}
                <div className="flex gap-3 items-start">
                  <div className="text-blue-500 shrink-0 mt-0.5">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <h4 className="text-white text-xs font-bold uppercase tracking-wider font-sans">Professional Team</h4>
                    <p className="text-gray-400 text-xs sm:text-sm mt-0.5">Experienced Experts</p>
                  </div>
                </div>

              </div>
            </motion.div>

            {/* Right Column: Stats & Image */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-col gap-6"
            >

              {/* Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">

                {/* Stat 1 */}
                <motion.div
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="bg-[#03172F] border border-white/5 rounded-lg py-8 px-4 flex flex-col items-center text-center justify-center transition-all duration-300"
                >
                  <div className="text-blue-400 mb-1.5">
                    <Building2 size={24} />
                  </div>
                  <span className="text-xl sm:text-2xl font-bold text-white font-sans block leading-none">50+</span>
                  <span className="text-[9px] text-gray-300 mt-1 uppercase font-semibold tracking-wider">Completed Projects</span>
                </motion.div>

                {/* Stat 2 */}
                <motion.div
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="bg-[#03172F] border border-white/5 rounded-lg py-8 px-4 flex flex-col items-center text-center justify-center transition-all duration-300"
                >
                  <div className="text-blue-400 mb-1.5">
                    <TrendingUp size={24} />
                  </div>
                  <span className="text-xl sm:text-2xl font-bold text-white font-sans block leading-none">5+</span>
                  <span className="text-[9px] text-gray-300 mt-1 uppercase font-semibold tracking-wider">Years Exp</span>
                </motion.div>

                {/* Stat 3 */}
                <motion.div
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="bg-[#03172F] border border-white/5 rounded-lg py-8 px-4 flex flex-col items-center text-center justify-center transition-all duration-300"
                >
                  <div className="text-blue-400 mb-1.5">
                    <Users size={24} />
                  </div>
                  <span className="text-xl sm:text-2xl font-bold text-white font-sans block leading-none">150+</span>
                  <span className="text-[9px] text-gray-300 mt-1 uppercase font-semibold tracking-wider">Professionals</span>
                </motion.div>

                {/* Stat 4 */}
                <motion.div
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="bg-[#03172F] border border-white/5 rounded-lg py-8 px-4 flex flex-col items-center text-center justify-center transition-all duration-300"
                >
                  <div className="text-blue-400 mb-1.5">
                    <ThumbsUp size={24} />
                  </div>
                  <span className="text-xl sm:text-2xl font-bold text-white font-sans block leading-none">98%</span>
                  <span className="text-[9px] text-gray-300 mt-1 uppercase font-semibold tracking-wider">Client Sat</span>
                </motion.div>

              </div>

              {/* Embedded Image */}
              <div className="w-full h-[220px] sm:h-[260px] overflow-hidden rounded-lg shadow-xl border border-white/5 group">
                <img
                  src="https://res.cloudinary.com/dmk3615za/image/upload/v1782880303/asset_profile1_d8siom.jpg"
                  alt="Construction Site Workers"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>

            </motion.div>

          </div>
        </div>
      </div>

      {/* ==================== ABOUT/COMPANY OVERVIEW: BOTTOM SECTION ==================== */}
      <div className="bg-[#03172F] py-16 px-6 md:px-12 lg:px-16 text-left overflow-hidden">
        <div className="max-w-7xl mx-auto">

          {/* BOTTOM AREA: Vision, Mission & Core Values */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 gap-x-10 items-start">

            {/* Left Side: Vision & Mission (5 Cols) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-5 grid grid-cols-1 md:grid-cols-2 gap-8"
            >

              {/* Vision */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex gap-3 items-start w-full p-4 bg-[#011328]/30 rounded-lg border border-white/5 transition-all duration-300"
              >
                <div className="text-blue-500 shrink-0 mt-1">
                  <Eye size={24} />
                </div>
                <div>
                  <h3 className="text-white text-sm font-bold uppercase tracking-wider font-mono">
                    VISION
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mt-1.5 text-left md:text-justify font-sans">
                    To be an industry leader known for innovation, uncompromising standards, and impactful results in the communities we serve and the environments we build for the future.
                  </p>
                </div>
              </motion.div>

              {/* Mission */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex gap-3 items-start w-full p-4 bg-[#011328]/30 rounded-lg border border-white/5 transition-all duration-300"
              >
                <div className="text-blue-500 shrink-0 mt-1">
                  <Target size={24} />
                </div>
                <div>
                  <h3 className="text-white text-sm font-bold uppercase tracking-wider font-mono">
                    MISSION
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mt-1.5 text-left md:text-justify font-sans">
                    Deliver excellent construction services through client-focused solutions, skilled people, and innovation-inspired by safety, integrity, and a spirit of continuous growth.
                  </p>
                </div>
              </motion.div>

            </motion.div>

            {/* Right Side: Core Values (7 Cols) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="lg:col-span-7 w-full"
            >
              <div className="flex flex-col items-start">
                <h3 className="text-white text-xs font-mono font-bold uppercase tracking-[0.2em] leading-none">
                  OUR CORE VALUES
                </h3>
                <div className="w-8 h-[2px] bg-red-500 mt-1 mb-5" />
              </div>

              {/* Values Grid (Stacking to 1 col on mobile, 2 on md, 4 on lg) */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

                {/* Integrity */}
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="flex flex-col items-start gap-2 w-full p-3.5 bg-[#011328]/20 border border-white/5 rounded-lg hover:border-blue-500/30 transition-all duration-300"
                >
                  <div className="text-blue-500">
                    <ShieldCheck size={28} />
                  </div>
                  <div>
                    <h4 className="text-white text-xs font-bold uppercase tracking-wider">INTEGRITY</h4>
                    <p className="text-gray-400 text-xs md:text-[11px] leading-relaxed md:leading-snug mt-1 text-left md:text-justify font-sans">
                      We uphold the highest ethical standards in every decision and action.
                    </p>
                  </div>
                </motion.div>

                {/* Excellence */}
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="flex flex-col items-start gap-2 w-full p-3.5 bg-[#011328]/20 border border-white/5 rounded-lg hover:border-blue-500/30 transition-all duration-300"
                >
                  <div className="text-blue-500">
                    <Award size={28} />
                  </div>
                  <div>
                    <h4 className="text-white text-xs font-bold uppercase tracking-wider">EXCELLENCE</h4>
                    <p className="text-gray-400 text-xs md:text-[11px] leading-relaxed md:leading-snug mt-1 text-left md:text-justify font-sans">
                      We are committed to superior quality and continuous improvement.
                    </p>
                  </div>
                </motion.div>

                {/* Safety */}
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="flex flex-col items-start gap-2 w-full p-3.5 bg-[#011328]/20 border border-white/5 rounded-lg hover:border-blue-500/30 transition-all duration-300"
                >
                  <div className="text-blue-500">
                    <HardHat size={28} />
                  </div>
                  <div>
                    <h4 className="text-white text-xs font-bold uppercase tracking-wider">SAFETY</h4>
                    <p className="text-gray-400 text-xs md:text-[11px] leading-relaxed md:leading-snug mt-1 text-left md:text-justify font-sans">
                      We prioritize the well-being of our people, partners, and the communities.
                    </p>
                  </div>
                </motion.div>

                {/* Innovation */}
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="flex flex-col items-start gap-2 w-full p-3.5 bg-[#011328]/20 border border-white/5 rounded-lg hover:border-blue-500/30 transition-all duration-300"
                >
                  <div className="text-blue-500">
                    <Lightbulb size={28} />
                  </div>
                  <div>
                    <h4 className="text-white text-xs font-bold uppercase tracking-wider">INNOVATION</h4>
                    <p className="text-gray-400 text-xs md:text-[11px] leading-relaxed md:leading-snug mt-1 text-left md:text-justify font-sans">
                      We embrace new ideas and technologies to drive smarter solutions.
                    </p>
                  </div>
                </motion.div>

              </div>
            </motion.div>

          </div>
        </div>
      </div>

      {/* ==================== OUR LEADERSHIP SECTION ==================== */}
      <section className="bg-[#011328] py-16 px-6 md:px-12 lg:px-16 text-left border-t border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto">

          {/* Header Area */}
          <div className="mb-10">
            <span className="text-[#3b82f6] text-xs font-bold uppercase tracking-wider block mb-1">
              OUR LEADERSHIP
            </span>
            <InteractiveHeading
              text="THE PEOPLE BEHIND OUR SUCCESS"
              as="h2"
              parallaxDirection="left"
              parallaxStrength={20}
              className="text-white text-2xl md:text-3xl font-semibold uppercase tracking-tight"
            />
            <div className="w-8 h-[2px] bg-red-500 mt-2" />
          </div>

          {/* Leadership Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              {
                name: "M. M. Qamruzzaman Sayem",
                role: "Managing Director",
                bio: "Visionary leadership driving the company's growth and strategic direction.",
                image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&h=500&q=80"
              },
              {
                name: "Engr. Towhid Sadat",
                role: "Director | Civil",
                bio: "Oversees civil engineering operations with a focus on quality and timely delivery.",
                image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&h=500&q=80"
              },
              {
                name: "Mst. Umme Salma",
                role: "Director | Operations",
                bio: "Ensures operational excellence and client satisfaction across all projects.",
                image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&h=500&q=80"
              },
              {
                name: "Engr. Arif Mahbub",
                role: "Director | MEP",
                bio: "Leads MEP operations with technical expertise and precision.",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=500&q=80"
              },
              {
                name: "Engr. Kibria Nia Anika",
                role: "Director | Business Development",
                bio: "Drives business growth and builds strong partnerships worldwide.",
                image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&h=500&q=80"
              },
              {
                name: "Yasmin Murshed",
                role: "Director | Finance",
                bio: "Manages financial strategy and sustainable growth.",
                image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=400&h=500&q=80"
              }
            ].map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, ease: "easeOut", delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-[#011328]/40 border border-white/10 rounded-lg overflow-hidden flex flex-col h-full backdrop-blur-sm group hover:border-blue-500/30 transition-all duration-300"
              >
                {/* Profile Image */}
                <div className="aspect-[3/4] w-full overflow-hidden bg-neutral-900">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Content Padding */}
                <div className="p-4 flex flex-col flex-grow gap-2 justify-between bg-[#03172F]">
                  <div>
                    <h3 className="text-white text-xs md:text-sm font-bold tracking-tight leading-snug">
                      {member.name}
                    </h3>
                    <p className="text-[#3b82f6] text-[10px] md:text-xs font-medium uppercase font-mono mt-0.5">
                      {member.role}
                    </p>
                    <p className="text-gray-400 text-[11px] leading-relaxed mt-2 text-justify font-sans line-clamp-4">
                      {member.bio}
                    </p>
                  </div>

                  {/* Social Link */}
                  <div className="pt-2 flex items-center justify-start mt-auto">
                    <a
                      href="#"
                      className="text-white/60 hover:text-[#0156C5] transition-colors"
                      aria-label={`${member.name} LinkedIn Profile`}
                    >
                      <Linkedin size={14} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ==================== OUR JOURNEY SECTION ==================== */}
      <section className="bg-[#011328] pt-6 pb-16 px-6 md:px-12 lg:px-16 text-left border-t border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto">

          {/* Header Area */}
          <div className="mb-10">
            <span className="text-[#3b82f6] text-xs font-bold uppercase tracking-wider block mb-1">
              OUR JOURNEY
            </span>
            <InteractiveHeading
              text="MILESTONES THAT SHAPE OUR GROWTH"
              as="h2"
              parallaxDirection="right"
              parallaxStrength={25}
              className="text-white text-2xl md:text-3xl font-semibold uppercase tracking-tight"
            />
            <div className="w-8 h-[2px] bg-red-500 mt-2" />
          </div>

          {/* Timeline Wrapper Container */}
          <div className="relative mt-12">

            {/* Horizontal connecting line (only on desktop) */}
            <div className="absolute top-[28px] left-[8%] right-[8%] h-[2px] bg-blue-600/30 hidden lg:block z-0" />

            {/* Timeline Nodes Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-12 gap-x-4 text-center relative z-10">
              {[
                {
                  year: "2019",
                  subtitle: "ESTABLISHED",
                  desc: "Formally founded PT. Multitech Utama Jaya providing general contracting solutions.",
                  icon: <Building2 className="text-[#3b82f6]" size={18} />
                },
                {
                  year: "2020",
                  subtitle: "LEGAL EXPANSION",
                  desc: "Officially integrated corporate legality with Notarial Deed No. 01 and NIB registration.",
                  icon: <FileText className="text-[#3b82f6]" size={18} />
                },
                {
                  year: "2021",
                  subtitle: "DIVERSIFICATION",
                  desc: "Rapidly expanded capabilities into specialized MEP, HVAC systems, and power supply integration.",
                  icon: <Settings className="text-[#3b82f6]" size={18} />
                },
                {
                  year: "2022",
                  subtitle: "INFRASTRUCTURE",
                  desc: "Executed major pipeline and wastewater treatment infrastructure projects.",
                  icon: <HardHat className="text-[#3b82f6]" size={18} />
                },
                {
                  year: "2023",
                  subtitle: "INNOVATION FOCUS",
                  desc: "Pioneered advanced smart solutions and creative architectural designs for corporate clients.",
                  icon: <Lightbulb className="text-[#3b82f6]" size={18} />
                },
                {
                  year: "2024",
                  subtitle: "MARKET LEADER",
                  desc: "Established a premier reputation as a resilient multidisciplinary general contractor.",
                  icon: <Handshake className="text-[#3b82f6]" size={18} />
                }
              ].map((milestone, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: idx * 0.1 }}
                  className="flex flex-col items-center group"
                >

                  {/* Top Element: Circle Ring containing Wireframe Line-art Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    className="w-14 h-14 rounded-full border-2 border-[#3b82f6] bg-[#011328] flex items-center justify-center mx-auto transition-all duration-300 relative z-10 shadow-lg shadow-blue-500/10 group-hover:border-white cursor-pointer"
                  >
                    {milestone.icon}
                  </motion.div>

                  {/* Middle Element: Year & Subtitle */}
                  <div className="mt-4 flex flex-col items-center">
                    <span className="text-white text-sm font-bold tracking-tight">
                      {milestone.year}
                    </span>
                    <span className="text-[#3b82f6] text-[10px] md:text-[11px] font-extrabold uppercase tracking-wider mt-0.5 group-hover:text-white transition-colors">
                      {milestone.subtitle}
                    </span>
                  </div>

                  {/* Bottom Element: Compact Muted Paragraph */}
                  <p className="text-gray-400 text-xs leading-relaxed mt-2.5 max-w-[160px] mx-auto text-center font-sans">
                    {milestone.desc}
                  </p>

                </motion.div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* ==================== OUR CAPABILITIES & SERVICE FOCUS SECTION ==================== */}
      <section className="bg-[#03172F] pt-10 pb-16 px-6 md:px-12 lg:px-16 text-left border-t border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto">

          {/* Header Area */}
          <div className="mb-8">
            <span className="text-[#3b82f6] text-xs font-bold uppercase tracking-wider block mb-1">
              WHAT WE EXCEL IN
            </span>
            <InteractiveHeading
              text="OUR CAPABILITIES & SERVICE FOCUS"
              as="h2"
              parallaxDirection="left"
              parallaxStrength={30}
              className="text-white text-2xl md:text-3xl font-semibold uppercase tracking-tight"
            />
            <div className="w-8 h-[2px] bg-red-500 mt-2" />
          </div>

          {/* Capabilities Grid Layout (7 columns on desktop) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-4 mt-8">
            {[
              {
                icon: <Building className="text-[#3b82f6]" size={28} />,
                title: "CIVIL CONSTRUCTION",
                desc: "Delivering structural engineering excellence including comprehensive infrastructure builds and site developments."
              },
              {
                icon: <Briefcase className="text-[#3b82f6]" size={28} />,
                title: "OFFICE FIT-OUT",
                desc: "Creating high-end, productive, and modern office interiors customized to corporate specifications."
              },
              {
                icon: <Wrench className="text-[#3b82f6]" size={28} />,
                title: "RENOVATION SERVICES",
                desc: "Providing structurally sound house transformations and large-scale commercial warehouse renovations."
              },
              {
                icon: <Cpu className="text-[#3b82f6]" size={28} />,
                title: "ELECTRICAL SYSTEMS",
                desc: "Handling complex power supply integration, panel building, and structural wiring distribution systems."
              },
              {
                icon: <Fan className="text-[#3b82f6]" size={28} />,
                title: "HVAC SYSTEMS",
                desc: "Installing precision indoor and outdoor heating, ventilation, and commercial air conditioning solutions."
              },
              {
                icon: <Zap className="text-[#3b82f6]" size={28} />,
                title: "SPECIAL LIGHTING",
                desc: "Designing unique mechanical electrical systems, indoor-outdoor cabling, and architectural illumination."
              },
              {
                icon: <Droplet className="text-[#3b82f6]" size={28} />,
                title: "PLUMBING & WWTP",
                desc: "Building highly efficient clean water pipelines and advanced wastewater treatment systems."
              }
            ].map((capability, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, ease: "easeOut", delay: idx * 0.08 }}
                whileHover={{ y: -8 }}
                className="bg-[#011328]/40 hover:bg-[#011328]/60 border border-white/10 hover:border-[#3b82f6]/50 rounded-lg p-5 flex flex-col items-center text-center transition-colors duration-300"
              >
                {/* Bare Wireframe Icon (no circle background/box) */}
                <div className="flex items-center justify-center mb-1">
                  {capability.icon}
                </div>

                {/* Card Title */}
                <h3 className="text-white text-xs font-bold uppercase tracking-wider mt-4 leading-snug text-center">
                  {capability.title}
                </h3>

                {/* Card Description */}
                <p className="text-gray-400 text-xs leading-relaxed mt-2 font-sans text-justify">
                  {capability.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ==================== QUALITY, SAFETY & SUSTAINABILITY SECTION ==================== */}
      <section className="bg-[#011328] border-t border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto pt-10 pb-16 px-6 md:px-12 lg:px-16 flex flex-col gap-10 text-left">

          {/* Top Component: Quality & Safety Features Grid */}
          <div>
            {/* Header Area */}
            <div className="mb-8">
              <span className="text-[#3b82f6] text-xs font-bold uppercase tracking-wider block mb-1">
                READY TO BUILD?
              </span>
              <InteractiveHeading
                text="QUALITY, SAFETY & SUSTAINABILITY"
                as="h2"
                parallaxDirection="right"
                parallaxStrength={20}
                className="text-white text-2xl md:text-3xl font-semibold uppercase tracking-tight"
              />
              <div className="w-8 h-[2px] bg-red-500 mt-2" />
            </div>

            {/* Features 6-Column Grid (Landscape layout) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
              {[
                {
                  icon: <ShieldCheck className="text-white shrink-0" size={24} />,
                  title: "SUPERIOR QUALITY",
                  subtitle: "Quality Assured"
                },
                {
                  icon: <FileText className="text-white shrink-0" size={24} />,
                  title: "CREATIVE DESIGN",
                  subtitle: "Innovative & Tailored"
                },
                {
                  icon: <HardHat className="text-white shrink-0" size={24} />,
                  title: "100% SAFETY",
                  subtitle: "Workplace Priority Safety"
                },
                {
                  icon: <Wrench className="text-white shrink-0" size={24} />,
                  title: "EXPERTISE",
                  subtitle: "Skilled Team & Experts"
                },
                {
                  icon: <Leaf className="text-white shrink-0" size={24} />,
                  title: "SUSTAINABLE",
                  subtitle: "Eco-Friendly Solutions"
                },
                {
                  icon: <Heart className="text-white shrink-0" size={24} />,
                  title: "CLIENT FOCUS",
                  subtitle: "Exceeding Expectations"
                }
              ].map((card, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: idx * 0.08 }}
                  whileHover={{ scale: 1.03 }}
                  className="bg-[#011328]/40 hover:bg-[#011328]/60 border border-white/10 hover:border-white/25 rounded-lg p-4 flex items-center gap-3 text-left transition-colors duration-300 cursor-pointer"
                >
                  {/* Bare white line-art icon */}
                  {card.icon}

                  {/* Text details */}
                  <div className="flex flex-col">
                    <span className="text-white text-xs font-bold uppercase tracking-tight">
                      {card.title}
                    </span>
                    <span className="text-gray-400 text-[10px] mt-0.5 font-sans">
                      {card.subtitle}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom Component: CTA Banner Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="rounded-xl overflow-hidden relative min-h-[220px] flex items-center mt-4 w-full group shadow-2xl"
          >
            {/* Background Image with Cover Settings */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url('https://res.cloudinary.com/dmk3615za/image/upload/v1782894913/asset_profile2_jkxrdn.jpg')` }}
            />
            {/* Dark tint overlay for white text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/40 z-0" />

            {/* Inner Content Split Layout */}
            <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-center p-8 md:p-12 gap-6 relative z-10">

              {/* Left Column Content: Text */}
              <div className="flex flex-col text-left">
                <h3 className="text-white text-2xl md:text-3xl font-black uppercase tracking-tight leading-tight max-w-xl">
                  LET'S BUILD<br />WITH CONFIDENCE
                </h3>
                <div className="w-8 h-[2px] bg-red-500 mt-2 mb-3" />
                <p className="text-neutral-300 text-xs md:text-sm max-w-xl font-sans leading-relaxed">
                  Whether it's a large-scale development or a specialized project, MUJ Construction is your trusted partner in every step of the way.
                </p>
              </div>

              {/* Right Column Content: Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => { setCurrentNav('contact'); onBackToHome(); scrollToTop(); }}
                className="bg-[#0052cc] hover:bg-[#0041a3] text-white py-3.5 px-6 font-bold text-xs uppercase tracking-wider transition-all duration-300 rounded-lg md:self-center shrink-0 flex items-center gap-2 cursor-pointer shadow-lg hover:shadow-[#0052cc]/35 border-none"
              >
                <span>CONTACT US TODAY</span>
                <ChevronRight size={14} className="stroke-[3px]" />
              </motion.button>

            </div>
          </motion.div>

        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <Footer
        theme="profile"
        setCurrentPage={setCurrentNav}
        openModal={openModal}
        setAboutActiveTab={setAboutActiveTab}
        currentPage="profile"
      />

    </div>
  );
}
