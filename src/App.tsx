import { useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ArrowRight, Building2, ShieldCheck, HardHat } from 'lucide-react';

import type { PageKey, ModalType, AboutTab } from './types';
import { useLenis } from './hooks/useLenis';
import Navbar from './components/Navbar';
import Logo from './components/Logo';

import Modal from './components/Modal';
import QuoteCalculator from './components/QuoteCalculator';
import ProjectPortfolio from './components/ProjectPortfolio';
import ServicesShowcase from './components/ServicesShowcase';

import AboutUsSection from './components/AboutUsSection';
import { Testimonials } from './components/ui/testimonials';
import InteractiveHeading from './components/InteractiveHeading';
import Footer from './components/Footer';

// Lazy-loaded route pages — kept out of the initial home bundle so the landing
// page ships light and each page is fetched on demand.
const ProjectsPage = lazy(() => import('./components/ProjectsPage'));
const ServicesPage = lazy(() => import('./components/ServicesPage'));
const ContactPage = lazy(() => import('./components/ContactPage'));
const ProfilePage = lazy(() => import('./components/ProfilePage'));
const GalleryPage = lazy(() => import('./components/GalleryPage'));
const VideoGalleryPage = lazy(() => import('./components/VideoGalleryPage'));
const FAQPage = lazy(() => import('./components/FAQPage'));

// Cloudinary still-frame posters (so_0 = frame at second 0) for the hero video.
const HERO_VIDEO_SRC =
  'https://res.cloudinary.com/dmk3615za/video/upload/v1782359756/kling_20260625_Image_to_Video_Ciptakan_a_2905_0_i4d4c7.mp4';
const HERO_POSTER_SRC =
  'https://res.cloudinary.com/dmk3615za/video/upload/so_0/v1782359756/kling_20260625_Image_to_Video_Ciptakan_a_2905_0_i4d4c7.jpg';

// Splash feature badges (bottom-left row)
const SPLASH_FEATURES = [
  { icon: Building2, top: 'PREMIUM', bottom: 'CONSTRUCTION' },
  { icon: ShieldCheck, top: 'BUILT ON', bottom: 'TRUST' },
  { icon: HardHat, top: 'SAFETY', bottom: 'FIRST' },
] as const;

// Lightweight fallback shown while a lazy page chunk loads.
function PageLoader() {
  return (
    <div className="min-h-screen w-full bg-black flex items-center justify-center">
      <div className="h-8 w-8 border-2 border-neutral-700 border-t-[#0156C5] rounded-full animate-spin" />
    </div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageKey>('home');
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [isSplashActive, setIsSplashActive] = useState<boolean>(true);
  const [aboutActiveTab, setAboutActiveTab] = useState<AboutTab>('profile');
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState<boolean>(false);
  const [isMobileAboutOpen, setIsMobileAboutOpen] = useState<boolean>(false);

  // Single app-wide smooth-scroll instance (enabled once the splash clears).
  const { scrollToTop } = useLenis(!isSplashActive);

  // 5 seconds automatic splash timeout
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isSplashActive) {
      timer = setTimeout(() => {
        setIsSplashActive(false);
      }, 5000);
    }
    return () => clearTimeout(timer);
  }, [isSplashActive]);

  // If page changes to projects or any modal opens, skip splash immediately
  useEffect(() => {
    if (currentPage === 'projects' || activeModal !== null) {
      setIsSplashActive(false);
    }
  }, [currentPage, activeModal]);

  const openModal = (type: ModalType) => {
    if (type === 'contact') {
      setCurrentPage('contact');
      setIsSplashActive(false);
      scrollToTop();
      setIsMobileMenuOpen(false);
      return;
    }
    setActiveModal(type);
    setIsMobileMenuOpen(false); // Close mobile drawer if open
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  // Nav items structure
  const navItems = [
    { 
      label: 'Home', 
      action: () => { 
        setCurrentPage('home'); 
        setIsSplashActive(false);
        scrollToTop(); 
        setIsMobileMenuOpen(false); 
      }, 
      active: currentPage === 'home' && !isSplashActive
    },
    { 
      label: 'About Us', 
      action: () => {
        setAboutActiveTab('profile');
        openModal('about');
      },
      hasDropdown: true,
      active: activeModal === 'about'
    },
    { 
      label: 'Services', 
      action: () => {
        setCurrentPage('services');
        scrollToTop();
        setIsMobileMenuOpen(false);
      }, 
      active: currentPage === 'services'
    },
    { 
      label: 'Projects', 
      action: () => { 
        setCurrentPage('projects'); 
        scrollToTop(); 
        setIsMobileMenuOpen(false); 
      }, 
      active: currentPage === 'projects' 
    },
    { 
      label: 'Contact', 
      action: () => {
        setCurrentPage('contact');
        setIsSplashActive(false);
        scrollToTop();
        setIsMobileMenuOpen(false);
      },
      active: currentPage === 'contact'
    },
  ];

  return (
    <div className={`min-h-screen bg-black text-white relative font-sans overflow-x-hidden select-none ${isSplashActive ? 'h-screen overflow-hidden' : ''}`}>
      <Suspense fallback={<PageLoader />}>
      {currentPage === 'profile' ? (
        <ProfilePage 
          onBackToHome={() => setCurrentPage('home')}
          openModal={openModal}
          currentNav={currentPage}
          setCurrentNav={setCurrentPage}
          setAboutActiveTab={setAboutActiveTab}
        />
      ) : currentPage === 'gallery' ? (
        <GalleryPage 
          onBackToHome={() => setCurrentPage('home')}
          openModal={openModal}
          currentNav={currentPage}
          setCurrentNav={setCurrentPage}
          setAboutActiveTab={setAboutActiveTab}
        />
      ) : currentPage === 'video' ? (
        <VideoGalleryPage 
          onBackToHome={() => setCurrentPage('home')}
          openModal={openModal}
          currentNav={currentPage}
          setCurrentNav={setCurrentPage}
          setAboutActiveTab={setAboutActiveTab}
        />
      ) : currentPage === 'projects' ? (
        <ProjectsPage 
          onBackToHome={() => setCurrentPage('home')}
          openModal={openModal}
          currentNav={currentPage}
          setCurrentNav={setCurrentPage}
          setAboutActiveTab={setAboutActiveTab}
        />
      ) : currentPage === 'services' ? (
        <ServicesPage 
          onBackToHome={() => setCurrentPage('home')}
          openModal={openModal}
          currentNav={currentPage}
          setCurrentNav={setCurrentPage}
          setAboutActiveTab={setAboutActiveTab}
        />
      ) : currentPage === 'contact' ? (
        <ContactPage 
          onBackToHome={() => setCurrentPage('home')}
          openModal={openModal}
          currentNav={currentPage}
          setCurrentNav={setCurrentPage}
          setAboutActiveTab={setAboutActiveTab}
        />
      ) : currentPage === 'faq' ? (
        <FAQPage 
          onBackToHome={() => setCurrentPage('home')}
          openModal={openModal}
          currentNav={currentPage}
          setCurrentNav={setCurrentPage}
          setAboutActiveTab={setAboutActiveTab}
        />
      ) : (
        <>
          {/* HEADER + MOBILE DRAWER — isolated so scroll no longer re-renders App */}
          {!isSplashActive && (
            <Navbar
              navItems={navItems}
              isAboutDropdownOpen={isAboutDropdownOpen}
              setIsAboutDropdownOpen={setIsAboutDropdownOpen}
              isMobileMenuOpen={isMobileMenuOpen}
              setIsMobileMenuOpen={setIsMobileMenuOpen}
              isMobileAboutOpen={isMobileAboutOpen}
              setIsMobileAboutOpen={setIsMobileAboutOpen}
              setCurrentPage={setCurrentPage}
              setAboutActiveTab={setAboutActiveTab}
              openModal={openModal}
              scrollToTop={scrollToTop}
            />
          )}

          {/* MAIN CONTAINER SWITCHER WITH SPLASH SCREEN */}
          <AnimatePresence mode="wait">
            {isSplashActive ? (
              <motion.div
                key="splash-screen"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
                className="relative min-h-screen w-full flex flex-col overflow-hidden z-10"
              >
                {/* BACKGROUND — pre-composited hero (diagonal navy panel + sunset build) */}
                <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
                  <img
                    src="/brand/splash_hero.png"
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover object-center"
                  />
                  {/* Deepen the left panel so copy stays legible on every viewport width */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#060f22] via-[#060f22]/70 to-transparent md:via-[#060f22]/25" />
                </div>

                {/* CONTENT — staggered top→bottom reveal */}
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1, transition: { staggerChildren: 0.14, delayChildren: 0.1 } }
                  }}
                  className="relative z-10 w-full px-6 md:px-12 lg:px-16 flex-1 flex flex-col"
                >
                  {/* TOP: Brand lockup */}
                  <motion.div
                    variants={{
                      hidden: { opacity: 0, y: -12 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                    }}
                    className="pt-8 md:pt-12 flex items-center gap-3 select-none"
                  >
                    <Logo className="h-11 md:h-12 shrink-0" />
                    <div className="flex flex-col">
                      <span className="font-display font-black text-2xl md:text-3xl text-white tracking-wide uppercase leading-none">
                        MUJ
                      </span>
                      <span className="tracking-[0.3em] text-[9px] md:text-[10px] text-gray-400 uppercase font-sans font-medium mt-1 leading-none">
                        CONSTRUCTION
                      </span>
                    </div>
                  </motion.div>

                  {/* MIDDLE: hero headline block */}
                  <div className="flex-1 flex flex-col justify-center max-w-xl py-10">
                    {/* Eyebrow */}
                    <motion.div
                      variants={{
                        hidden: { opacity: 0, x: -20 },
                        visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
                      }}
                      className="flex items-center gap-3 mb-6 select-none"
                    >
                      <div className="w-8 h-[2px] bg-[#FF1E27]" />
                      <span className="font-sans text-[10px] md:text-[11px] uppercase tracking-[0.28em] text-gray-300 font-semibold">
                        PREMIUM ENGINEERING &amp; INFRASTRUCTURE
                      </span>
                    </motion.div>

                    {/* Headline */}
                    <motion.h1
                      variants={{
                        hidden: { opacity: 0, y: 30 },
                        visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 60, damping: 15 } }
                      }}
                      className="font-display font-black uppercase leading-[0.92] tracking-tight text-6xl sm:text-7xl md:text-8xl select-none"
                    >
                      <span className="block text-white">BUILT</span>
                      <span className="block text-[#1E6BF2]">FOR</span>
                      <span className="block text-white">
                        LEGACY<span className="text-[#FF1E27]">.</span>
                      </span>
                    </motion.h1>

                    {/* Description */}
                    <motion.p
                      variants={{
                        hidden: { opacity: 0 },
                        visible: { opacity: 1, transition: { duration: 0.6 } }
                      }}
                      className="text-neutral-300 text-sm md:text-base leading-relaxed mt-7 max-w-md font-sans"
                    >
                      Delivering world-class construction and infrastructure solutions with precision, integrity, and a commitment to excellence.
                    </motion.p>

                    {/* CTA */}
                    <motion.div
                      variants={{
                        hidden: { opacity: 0, scale: 0.95 },
                        visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
                      }}
                      className="mt-9"
                    >
                      <button
                        onClick={() => setIsSplashActive(false)}
                        className="group inline-flex items-center gap-3 rounded-full pl-8 pr-5 py-4 bg-gradient-to-r from-[#B0232B] via-[#8A1A20] to-[#5E1116] text-white font-display font-bold text-xs md:text-sm tracking-[0.2em] uppercase shadow-[0_10px_30px_-8px_rgba(255,30,39,0.45)] hover:shadow-[0_14px_40px_-8px_rgba(255,30,39,0.6)] transition-shadow cursor-pointer"
                      >
                        <span>Get Started</span>
                        <span className="flex items-center justify-center w-7 h-7 rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1">
                          <ArrowRight size={14} className="stroke-[2.5px]" />
                        </span>
                      </button>
                    </motion.div>
                  </div>

                  {/* BOTTOM: feature badges + tagline */}
                  <motion.div
                    variants={{
                      hidden: { opacity: 0, y: 12 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                    }}
                    className="pb-8 md:pb-12 flex items-end justify-between gap-6 select-none"
                  >
                    <div className="flex items-center overflow-x-auto scrollbar-none -mx-6 px-6 md:mx-0 md:px-0">
                      {SPLASH_FEATURES.map((feat, idx) => {
                        const Icon = feat.icon;
                        return (
                          <div
                            key={idx}
                            className={`flex items-center gap-2.5 md:gap-3 shrink-0 ${idx > 0 ? 'ml-4 pl-4 md:ml-10 md:pl-10 border-l border-white/15' : ''}`}
                          >
                            <Icon size={20} strokeWidth={1.5} className="text-[#2E7BFF] shrink-0 md:w-[22px] md:h-[22px]" />
                            <div className="flex flex-col leading-tight">
                              <span className="font-sans text-[9px] md:text-[11px] font-semibold tracking-[0.14em] md:tracking-[0.16em] uppercase text-white">
                                {feat.top}
                              </span>
                              <span className="font-sans text-[9px] md:text-[11px] font-semibold tracking-[0.14em] md:tracking-[0.16em] uppercase text-white/60">
                                {feat.bottom}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <span className="hidden md:block font-sans text-[10px] tracking-[0.25em] uppercase text-white/55 text-right whitespace-nowrap">
                      Strong Foundations. Greater Tomorrows.
                    </span>
                  </motion.div>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="home-screen"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
                className="relative w-full bg-black flex flex-col"
              >
                {/* SECTION 1: CORE HERO VIDEO BANNER */}
                <section className="relative min-h-screen w-full flex flex-col justify-center overflow-hidden">
                  {/* BACKGROUND VIDEO */}
                  <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      poster={HERO_POSTER_SRC}
                      className="w-full h-full object-cover opacity-90"
                      src={HERO_VIDEO_SRC}
                    />
                    {/* Left-to-right premium ambient dark gradient for high contrast */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/45 to-transparent" />
                    {/* Bottom fade transition to solid black */}
                    <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black via-black/30 to-transparent pointer-events-none z-1" />
                  </div>

                  {/* BACKGROUND ACCENTS — painted radial gradients (no blur filter) */}
                  <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_28%_18%,rgba(1,86,197,0.10),transparent_42%),radial-gradient(circle_at_88%_66%,rgba(255,30,39,0.05),transparent_42%)]" />

                  <div className="max-w-7xl mx-auto px-6 md:px-16 py-32 md:py-40 w-full flex flex-col justify-center relative z-10">
                    {/* Left-Aligned Staggered Entrance Content */}
                    <motion.div 
                      initial="hidden"
                      animate="visible"
                      variants={{
                        hidden: { opacity: 0 },
                        visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
                      }}
                      className="w-full max-w-[600px] lg:max-w-[50%] text-left flex flex-col items-start"
                    >
                      {/* Subtitle Banner / Tagline */}
                      <motion.div 
                        variants={{
                          hidden: { opacity: 0, y: 15 },
                          visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
                        }}
                        className="flex items-center gap-2 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-gray-400 select-none mb-4"
                      >
                        <span>PT. MULTITECH UTAMA JAYA</span>
                        <span className="text-[#FF1E27] font-semibold font-mono text-xs select-none">/</span>
                        <span className="text-gray-500 text-sm select-none">EST. 2019</span>
                      </motion.div>
 
                      {/* Main Large Headline */}
                      <InteractiveHeading
                        text={"Quality Product,\nHonest Service,\nGreat Value"}
                        as="h1"
                        variant="default"
                        parallaxDirection="left"
                        parallaxStrength={40}
                        className="font-display text-[1.85rem] sm:text-[2.75rem] md:text-[50px] lg:text-[56px] font-semibold leading-[1.1] tracking-tighter text-white select-none uppercase"
                      />
 
                      {/* Description Paragraph */}
                      <motion.p 
                        variants={{
                          hidden: { opacity: 0 },
                          visible: { opacity: 1, transition: { duration: 0.6, delay: 0.3 } }
                        }}
                        className="text-neutral-400 text-[16px] md:text-[18px] leading-relaxed mt-[20px] max-w-[500px]"
                      >
                        We are fully committed to prioritizing client satisfaction through outstanding construction quality, punctuality, efficiency, and cost flexibility.
                      </motion.p>
 
                      {/* Action CTA Buttons */}
                      <motion.div 
                        variants={{
                          hidden: { opacity: 0, scale: 0.95 },
                          visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 100, damping: 12, delay: 0.45 } }
                        }}
                        className="flex flex-row flex-wrap items-center gap-[16px] mt-8"
                      >
                        <motion.button
                           whileHover={{ scale: 1.04, y: -2 }}
                           whileTap={{ scale: 0.98, y: 0 }}
                           onClick={() => {
                             setCurrentPage('projects');
                             scrollToTop();
                           }}
                           className="clip-chamfer bg-[#0156C5] hover:bg-[#017CFF] text-white font-bold text-xs sm:text-sm tracking-wider uppercase px-8 py-4.5 flex items-center gap-2.5 transition-colors cursor-pointer shadow-xl shadow-blue-950/20"
                        >
                          <span>Explore Our Projects</span>
                          <ChevronRight size={16} className="stroke-[3px]" />
                        </motion.button>
 
                        <motion.button
                           whileHover={{ scale: 1.04, x: 2 }}
                           whileTap={{ scale: 0.98 }}
                           onClick={() => {
                             setCurrentPage('services');
                             scrollToTop();
                           }}
                           className="group flex items-center font-display text-xs sm:text-sm font-bold tracking-wider text-white uppercase hover:text-gray-300 transition-colors py-1 cursor-pointer bg-transparent border-none"
                        >
                           <span className="border-b border-neutral-400 group-hover:border-white pb-0.5 transition-colors">
                             Our Services
                           </span>
                           <span className="text-[#FF1E27] ml-2 font-black font-mono transition-transform duration-300 group-hover:translate-x-1.5 select-none">
                             &gt;
                           </span>
                        </motion.button>
                      </motion.div>
                    </motion.div>
                  </div>
                </section>

                {/* SECTION 2-6: INTEGRATED PREMIUM LUXURY BACKDROP */}
                <div className="relative w-full overflow-hidden">
                  {/* Shared Localized Background Image */}
                  <div className="absolute inset-0 z-0 pointer-events-none">
                    <img 
                      src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop"
                      alt="Premium Architectural Twilight Heritage Background"
                      className="absolute inset-0 w-full h-full object-cover opacity-80 md:opacity-90"
                      referrerPolicy="no-referrer"
                    />
                    {/* Exquisite premium overlays: subtle top and bottom dark masks to blend with Section 1 and Section 7, and a middle semi-transparent dark mask for absolute text legibility */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black via-black/65 to-black" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(1,86,197,0.12),transparent_75%)]" />
                  </div>

                  {/* Wrapper to hold sections above the shared background */}
                  <div className="relative z-10">


                    {/* SECTION 3: CORE CAPABILITIES & SPECIALIZED ENGINEERING */}
                    <section className="relative z-10 py-20 bg-transparent">
                      <div className="max-w-7xl mx-auto px-6 md:px-16">
                        {/* Section Header */}
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                          <div>
                            <div className="flex items-center gap-2 font-mono text-[10px] md:text-xs font-bold uppercase tracking-[0.25em] text-gray-500 mb-2">
                              <div className="w-6 h-[1.5px] bg-[#FF1E27]" />
                              <span>OPERATIONAL SECTORS</span>
                            </div>
                            <InteractiveHeading
                              text={"ENGINEERING EXCELLENCE FOR\nHIGH-STAKE INFRASTRUCTURE"}
                              as="h2"
                              parallaxDirection="right"
                              parallaxStrength={35}
                              className="font-display text-2xl md:text-4xl font-semibold uppercase text-white tracking-tight leading-tight"
                            />
                          </div>
                          <button 
                            onClick={() => {
                              setCurrentPage('services');
                              scrollToTop();
                            }}
                            className="group inline-flex items-center font-display text-xs font-bold tracking-wider text-white uppercase hover:text-gray-300 transition-colors cursor-pointer"
                          >
                            <span className="border-b border-neutral-600 group-hover:border-white pb-0.5 transition-colors">
                              View Full Specifications
                            </span>
                            <ArrowRight size={14} className="ml-2 text-[#FF1E27] group-hover:translate-x-1 transition-transform" />
                          </button>
                        </div>

                        {/* Capabilities Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                          {[
                            { num: '01', title: 'CIVIL', desc: 'Structural and space works for high-durability residential, office, and commercial construction projects.', highlights: ['House/Warehouse', 'Office Fit-Out', 'Infrastructure'] },
                            { num: '02', title: 'ELECTRICAL SYSTEM', desc: 'Bespoke high-performance electrical design, panel boards, and stable grid load integrations.', highlights: ['HVAC Systems', 'Panel Builder', 'Power Integration'] },
                            { num: '03', title: 'MECHANICAL ELECTRICAL', desc: 'Operational machinery systems, layout cabling, and integrated ME designs for indoor and outdoor environments.', highlights: ['Special Lightning', 'ME Installations', 'Cabling Systems'] },
                            { num: '04', title: 'PLUMBING SYSTEM', desc: 'High-quality fluid conduit networks, wastewater compliance systems, and clean water delivery.', highlights: ['Wastewater Treatment', 'Water Pipelines', 'Leak-proof Systems'] }
                          ].map((cap, idx) => (
                            <motion.div
                              key={idx}
                              initial={{ opacity: 0, y: 30 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true, margin: "-100px" }}
                              transition={{ duration: 0.5, delay: idx * 0.1 }}
                              whileHover={{ y: -8, scale: 1.03 }}
                              className="p-6 bg-neutral-950/90 border border-neutral-900/50 transition-[border-color,box-shadow] duration-300 rounded-sm flex flex-col justify-between group h-[320px] shadow-lg shadow-black/30 cursor-pointer hover:border-[#FF1E27]/40 hover:shadow-[0_20px_40px_-15px_rgba(255,30,39,0.15)]"
                            >
                              <div>
                                <div className="flex justify-between items-center mb-6">
                                  <span className="font-mono text-xs font-bold text-[#FF1E27] tracking-widest">{cap.num} //</span>
                                  <span className="text-[9.5px] font-mono text-neutral-600 group-hover:text-neutral-400 transition-colors uppercase">SECTOR</span>
                                </div>
                                <h3 className="font-display font-extrabold text-sm text-white tracking-widest uppercase mb-3 group-hover:text-[#0156C5] transition-colors">
                                  {cap.title}
                                </h3>
                                <p className="text-xs text-neutral-400 leading-relaxed font-sans font-medium line-clamp-4">
                                  {cap.desc}
                                </p>
                              </div>
                              
                              <div className="border-t border-neutral-900/60 pt-4 mt-4">
                                <div className="flex flex-wrap gap-1.5">
                                  {cap.highlights.map((h, hIdx) => (
                                    <span key={hIdx} className="text-[9px] font-mono uppercase bg-neutral-900 text-neutral-400 px-2 py-0.5 rounded-sm">
                                      {h}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </section>

                    {/* SECTION 4: MILESTONES & HISTORICAL PEDIGREE */}
                    <section className="relative z-10 py-20 bg-transparent border-t border-b border-neutral-900/40">
                      <div className="max-w-7xl mx-auto px-6 md:px-16">
                        <div className="max-w-2xl mb-12">
                          <span className="text-[#FF1E27] font-mono text-[10px] md:text-xs font-bold uppercase tracking-[0.25em] block mb-2">
                            TRACK RECORD &amp; MILESTONES
                          </span>
                          <InteractiveHeading
                            text={"TRACK RECORD & COMPANY HISTORY"}
                            as="h2"
                            parallaxDirection="left"
                            parallaxStrength={25}
                            className="font-display text-2xl md:text-4xl font-semibold uppercase text-white tracking-tight leading-tight"
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
                          {/* Vertical connector line on mobile, horizontal on desktop */}
                          <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-neutral-900/40 hidden md:block -translate-y-1/2 z-0" />
                          
                          {[
                            { year: '2019', title: 'Founding of MUJ', desc: 'Established on November 17, 2019, as an essential entity in construction business solutions.' },
                            { year: '2020', title: 'Legal & Notary Seal', desc: 'Received official notary deed validation No. 01 (Dec 03, 2020), business registration, and tax ID.' },
                            { year: '2021', title: 'Multi-Sector Delivery', desc: 'Completed various office, banking, warehouse, and food & beverage construction projects.' },
                            { year: '2026', title: 'Continuous Innovation', desc: 'Continuously innovating and adapting to meet the challenges of the future.' }
                          ].map((milestone, idx) => (
                            <motion.div
                              key={idx}
                              initial={{ opacity: 0, scale: 0.95 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true, margin: "-100px" }}
                              transition={{ duration: 0.5, delay: idx * 0.1 }}
                              whileHover={{ y: -6, scale: 1.02 }}
                              className="relative z-10 p-6 bg-neutral-950/90 border border-neutral-900/50 rounded-sm transition-[border-color,box-shadow] duration-300 group shadow-lg shadow-black/45 cursor-pointer hover:border-[#0156C5]/50 hover:shadow-[0_15px_30px_-10px_rgba(1,86,197,0.25)]"
                            >
                              {/* Year indicator dot */}
                              <div className="absolute -top-3 left-6 px-3 py-0.5 bg-[#0156C5] font-mono text-[10px] font-black text-white uppercase tracking-widest rounded-sm shadow-md">
                                {milestone.year}
                              </div>
                              
                              <h3 className="font-display font-extrabold text-xs text-white tracking-widest uppercase mt-3 mb-2 group-hover:text-[#FF1E27] transition-colors">
                                {milestone.title}
                              </h3>
                              <p className="text-[11px] text-neutral-400 leading-relaxed font-sans font-medium">
                                {milestone.desc}
                              </p>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </section>

                    {/* SECTION 5: SIGNATURE PROJECT SHOWREEL */}
                    <section className="relative z-10 py-20 bg-transparent">
                      <div className="max-w-7xl mx-auto px-6 md:px-16">
                        {/* Header */}
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                          <div>
                            <span className="text-[#0156C5] font-mono text-[10px] md:text-xs font-bold uppercase tracking-[0.25em] block mb-2">
                              Featured Projects
                            </span>
                            <InteractiveHeading
                              text={"OUR LATEST WORK IN ACTION"}
                              as="h2"
                              parallaxDirection="right"
                              parallaxStrength={30}
                              className="font-display text-2xl md:text-4xl font-semibold uppercase text-white tracking-tight leading-tight"
                            />
                          </div>
                          <button 
                            onClick={() => {
                              setCurrentPage('projects');
                              scrollToTop();
                            }}
                            className="group inline-flex items-center font-display text-xs font-bold tracking-wider text-white uppercase hover:text-gray-300 transition-colors cursor-pointer"
                          >
                            <span className="border-b border-neutral-600 group-hover:border-white pb-0.5 transition-colors">
                              Launch Full Portfolio View
                            </span>
                            <ArrowRight size={14} className="ml-2 text-[#FF1E27] group-hover:translate-x-1 transition-transform" />
                          </button>
                        </div>

                        {/* Project Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                          {[
                            {
                              title: "Fit Out Epiroc Office",
                              category: "Office Fit-Out",
                              location: "Jakarta, ID",
                              image: "/projects/Fit Out Epiroc Office (Jakarta)/1.jpg",
                              stat: "Corporate // Complete"
                            },
                            {
                              title: "Renovation HILTI Nusantara",
                              category: "Renovation & Commercial",
                              location: "Jakarta, ID",
                              image: "/projects/Renovasi Nusantara Office HILTI/1.jpg",
                              stat: "Office // Complete"
                            },
                            {
                              title: "Residential Cibubur Country",
                              category: "Residential",
                              location: "Cibubur, ID",
                              image: "/projects/Renovasi Rumah Cibubur Country/1.jpg",
                              stat: "Villa // Complete"
                            },
                            {
                              title: "Warehouse Industrial Bekasi",
                              category: "Warehouse & Industrial",
                              location: "Bekasi, ID",
                              image: "/projects/Renovasi Warehouse (Bekasi)/1.jpg",
                              stat: "Industrial // Complete"
                            }
                          ].map((proj, idx) => (
                            <motion.div
                              key={idx}
                              initial={{ opacity: 0, y: 30 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true, margin: "-100px" }}
                              transition={{ duration: 0.5, delay: idx * 0.1 }}
                              whileHover={{ y: -10, scale: 1.03 }}
                              onClick={() => {
                                setCurrentPage('projects');
                                scrollToTop();
                              }}
                              className="relative group h-[340px] rounded-sm overflow-hidden border border-neutral-900/50 transition-[border-color,box-shadow] duration-300 cursor-pointer hover:border-[#0156C5]/60 hover:shadow-[0_25px_50px_-15px_rgba(1,86,197,0.3)]"
                            >
                              {/* Hover Zoom Image */}
                              <img 
                                src={proj.image} 
                                alt={proj.title} 
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                referrerPolicy="no-referrer"
                              />
                              {/* Gradient overlay */}
                              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent transition-opacity duration-300 group-hover:opacity-95" />
                              
                              {/* Hover highlight bar */}
                              <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#0156C5] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                              {/* Content */}
                              <div className="absolute bottom-0 left-0 right-0 p-5 flex flex-col justify-end z-10">
                                <span className="font-mono text-[9px] uppercase tracking-widest text-[#FF1E27] font-bold mb-1">
                                  {proj.category}
                                </span>
                                <h3 className="font-display font-extrabold text-xs sm:text-sm text-white tracking-widest uppercase leading-snug group-hover:text-blue-400 transition-colors">
                                  {proj.title}
                                </h3>
                                <p className="text-[10px] text-neutral-400 mt-1.5 font-sans font-semibold tracking-wider uppercase flex items-center gap-1.5">
                                  <span>{proj.location}</span>
                                  <span className="text-neutral-700 font-mono">|</span>
                                  <span className="text-[#0156C5] font-mono text-[9px]">{proj.stat}</span>
                                </p>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </section>

                    {/* SECTION 6: VOICE OF PRESTIGE (CLIENT TESTIMONIALS) */}
                    <section className="relative z-10 py-20 bg-transparent border-t border-b border-neutral-900/40">
                      <div className="max-w-7xl mx-auto px-6 md:px-16">
                        <div className="max-w-2xl mb-12">
                          <span className="text-[#FF1E27] font-mono text-[10px] md:text-xs font-bold uppercase tracking-[0.25em] block mb-2">
                            VOICE OF TRUST
                          </span>
                          <InteractiveHeading
                            text={"ENDORSED BY INDUSTRY MAJORS"}
                            as="h2"
                            parallaxDirection="left"
                            parallaxStrength={20}
                            className="font-display text-2xl md:text-4xl font-semibold uppercase text-white tracking-tight leading-tight"
                          />
                        </div>

                        <Testimonials />
                      </div>
                    </section>
                  </div>
                </div>

                {/* SECTION 7: CTA */}
                <section className="relative z-10 py-24 bg-black overflow-hidden">
                  <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_50%_40%_at_50%_50%,rgba(1,86,197,0.06),transparent_70%)]" />
                  <div className="max-w-4xl mx-auto px-6 text-center relative z-10 flex flex-col items-center">

                    <span className="text-[#FF1E27] font-mono text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] block mb-4">
                      Konsultasikan Proyek Anda
                    </span>

                    <InteractiveHeading
                      text={"WUJUDKAN VISI ANDA BERSAMA KAMI"}
                      as="h2"
                      variant="default"
                      parallaxDirection="right"
                      parallaxStrength={20}
                      className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold uppercase text-white tracking-tight leading-tight mb-6"
                    />

                    <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed max-w-xl mb-10 font-sans font-medium">
                      Dari perencanaan hingga serah terima, tim MUJ siap mendampingi setiap tahap proyek Anda. Hubungi kami sekarang untuk konsultasi gratis dan penawaran yang disesuaikan dengan kebutuhan Anda.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
                      <motion.button
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.98, y: 0 }}
                        onClick={() => { setCurrentPage('contact'); scrollToTop(); }}
                        className="w-full sm:w-auto clip-chamfer bg-[#0156C5] hover:bg-[#017CFF] text-white font-bold text-xs tracking-wider uppercase px-8 py-4.5 flex items-center justify-center gap-2.5 transition-colors cursor-pointer shadow-xl shadow-blue-950/25"
                      >
                        <span>Hubungi Kami</span>
                        <ChevronRight size={16} className="stroke-[3px]" />
                      </motion.button>

                      <motion.button
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.98, y: 0 }}
                        onClick={() => { setCurrentPage('services'); scrollToTop(); }}
                        className="w-full sm:w-auto group inline-flex items-center justify-center font-display text-xs font-bold tracking-wider text-white uppercase transition-colors py-4.5 px-6 border border-neutral-800 hover:border-[#FF1E27]/50 rounded-sm bg-neutral-950/50 hover:bg-[#FF1E27]/5 cursor-pointer"
                      >
                        <span>Lihat Layanan Kami</span>
                        <ArrowRight size={14} className="ml-2 text-[#FF1E27] group-hover:translate-x-1 transition-transform" />
                      </motion.button>
                    </div>
                  </div>
                </section>

                {/* SECTION 8: CORE CORPORATE FOOTER */}
                <Footer 
                  theme="dark" 
                  setCurrentPage={setCurrentPage} 
                  openModal={openModal} 
                  setAboutActiveTab={setAboutActiveTab} 
                  currentPage={currentPage}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
      </Suspense>

      {/* =====================================================================
          MODAL INTERACTIVE CONTAINERS
          ===================================================================== */}
      
      {/* 1. GET A QUOTE ESTIMATION CALCULATOR */}
      <Modal 
        isOpen={activeModal === 'quote'} 
        onClose={closeModal} 
        title="Interactive Proposal Calculator"
      >
        <QuoteCalculator />
      </Modal>

      {/* 2. ABOUT US OVERVIEW */}
      <Modal
        isOpen={activeModal === 'about'}
        onClose={closeModal}
        title="Corporate Pedigree"
      >
        <AboutUsSection activeTab={aboutActiveTab} onTabChange={setAboutActiveTab} />
      </Modal>

      {/* 3. CAPABILITY / SERVICES SHOWCASE */}
      <Modal
        isOpen={activeModal === 'services'}
        onClose={closeModal}
        title="Engineering Services"
      >
        <ServicesShowcase onQuoteTrigger={(type) => {
          // If they click inside a service, we transition them directly to the calculator!
          setActiveModal('quote');
        }} />
      </Modal>

      {/* 4. COMPLETED & ONGOING PROJECTS */}
      <Modal
        isOpen={activeModal === 'projects'}
        onClose={closeModal}
        title="Project Blueprint Portfolio"
      >
        <ProjectPortfolio />
      </Modal>


    </div>
  );
}
