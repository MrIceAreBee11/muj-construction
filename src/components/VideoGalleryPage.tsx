import React, { useState, useEffect } from 'react';
import { scrollToTop } from '../lib/scroll';
import Logo from './Logo';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronDown, 
  Menu, 
  X, 
  Play, 
  ArrowRight,
  Video,
  ExternalLink,
  Volume2,
  VolumeX,
  Maximize2
} from 'lucide-react';
import InteractiveHeading from './InteractiveHeading';
import Footer from './Footer';

interface VideoGalleryPageProps {
  onBackToHome: () => void;
  openModal: (type: 'quote' | 'about' | 'services' | 'projects' | 'contact' | null) => void;
  currentNav: 'home' | 'projects' | 'services' | 'contact' | 'profile' | 'gallery' | 'video' | 'faq';
  setCurrentNav: (val: 'home' | 'projects' | 'services' | 'contact' | 'profile' | 'gallery' | 'video' | 'faq') => void;
  setAboutActiveTab?: (tab: 'profile' | 'gallery' | 'video' | 'faq') => void;
}

const VIDEO_CLIPS = [
  {
    id: 1,
    title: "MUJ Rainy Drone Site Sweep",
    duration: "0:24",
    desc: "Live visual background captured during premium site foundations pouring in heavy rain, showcasing our specialized wet-weather logistics and site drainage engineering.",
    category: "Onsite Progress",
    videoUrl: "https://res.cloudinary.com/dmk3615za/video/upload/v1782375842/kling_20260625_Image_to_Video_rainy_driz_4064_0_r5mgsd.mp4"
  },
  {
    id: 2,
    title: "SCBD Tower A Concrete Lift",
    duration: "2:15",
    desc: "Cinematic overview of high-tensile core column concrete placement and tower safety rigging systems implemented during vertical core progression.",
    category: "High-Rise Logistics",
    videoUrl: "https://res.cloudinary.com/dmk3615za/video/upload/v1782359756/kling_20260625_Image_to_Video_Ciptakan_a_2905_0_i4d4c7.mp4"
  },
  {
    id: 3,
    title: "LEED Platinum Steel Assembly",
    duration: "1:45",
    desc: "Timelapse detailing rapid prefabricated framing, high-strength bolt connections, and automated structural health tracking systems deployed for minimal environmental impact.",
    category: "Green Infrastructure",
    videoUrl: "https://res.cloudinary.com/dmk3615za/video/upload/v1782375842/kling_20260625_Image_to_Video_rainy_driz_4064_0_r5mgsd.mp4"
  }
];

export default function VideoGalleryPage({
  onBackToHome,
  openModal,
  currentNav,
  setCurrentNav,
  setAboutActiveTab
}: VideoGalleryPageProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const [isMobileAboutOpen, setIsMobileAboutOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState<typeof VIDEO_CLIPS[0] | null>(null);
  const [isMuted, setIsMuted] = useState(true);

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
      active: true // Active because we are on Video Gallery, which is under About Us group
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
                                  // Already on video gallery page, scroll to top
                                  scrollToTop();
                                } else if (subItem.id === 'faq') {
                                  setCurrentNav('faq');
                                  scrollToTop();
                                }
                                setIsAboutDropdownOpen(false);
                              }}
                              className={`w-full text-left px-4 py-2.5 text-xs transition-colors font-sans block font-semibold tracking-wide cursor-pointer bg-white border-none ${
                                subItem.id === 'video' ? 'text-[#0156C5] bg-neutral-50' : 'text-neutral-700 hover:text-[#0156C5] hover:bg-neutral-50'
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
                                // Already here, scroll to top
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
                            className={`text-left py-2 text-xs font-semibold tracking-wide cursor-pointer bg-white border-none block ${
                              subItem.id === 'video' ? 'text-[#0156C5]' : 'text-neutral-500 hover:text-[#0156C5]'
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

      {/* ==================== PAGE HERO SECTION / BANNER ==================== */}
      <section 
        className="relative w-full h-[400px] md:h-[450px] min-h-[50vh] bg-cover bg-center bg-no-repeat flex items-center overflow-hidden z-10"
        style={{
          backgroundImage: "url('https://res.cloudinary.com/dmk3615za/image/upload/v1782976625/videogallery_hero_vthwnr.jpg')"
        }}
      >
        {/* Left-Side Dark Overlay Mask with Horizontal Gradient */}
        <div className="bg-gradient-to-r from-[#011328]/95 via-[#011328]/70 to-transparent absolute inset-0 z-0" />

        {/* Stacked Vertical Content Container */}
        <div className="max-w-7xl mx-auto w-full px-6 md:px-16 h-full flex flex-col justify-center items-start relative z-10 gap-4">
          
          {/* Element 1: Breadcrumb ('Home / Gallery') */}
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 text-xs md:text-sm font-medium uppercase tracking-wider font-sans"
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
            <span className="text-red-500 font-bold font-sans">/</span>
            <span className="text-red-500 font-semibold font-sans">
              Gallery
            </span>
          </motion.div>

          {/* Element 2: Main Title ('Video Gallery') */}
          <div className="relative">
            <InteractiveHeading
              text="Video Gallery"
              as="h1"
              parallaxDirection="left"
              parallaxStrength={35}
              className="font-sans text-white font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight leading-none"
            />
          </div>

          {/* Element 3: Red Accent Line */}
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: 40 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-10 h-[3px] bg-red-600 mt-1"
          />

          {/* Element 4: Paragraph Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-gray-300 text-sm md:text-base leading-relaxed mt-2 max-w-md font-sans text-left"
          >
            Explore our projects, progress updates, and behind-the-scenes stories through our video library.
          </motion.p>

          {/* Element 5: Watch Showreel CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-4"
          >
            <div 
              onClick={() => {
                // Play first video clip
                setActiveVideo(VIDEO_CLIPS[0]);
              }}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-full border border-white flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <Play size={12} className="text-white fill-white ml-0.5" />
              </div>
              <span className="text-white uppercase text-xs font-semibold tracking-widest group-hover:text-blue-400 transition-colors font-sans">
                WATCH SHOWREEL
              </span>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ==================== VIDEO GRID SECTION ==================== */}
      <section className="bg-white py-20 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="border-b border-neutral-100 pb-4 mb-12 flex justify-between items-center">
            <h2 className="text-[#011328] font-bold text-3xl font-sans tracking-tight">
              Featured Video Clips
            </h2>
            <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
              <Video size={14} className="text-red-600" />
              <span>{VIDEO_CLIPS.length} CLIPS AVAILABLE</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {VIDEO_CLIPS.map((clip) => (
              <motion.div
                key={clip.id}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="bg-neutral-50 border border-neutral-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md flex flex-col group"
              >
                {/* Video container with realistic preview */}
                <div className="relative aspect-video bg-neutral-900 overflow-hidden flex items-center justify-center">
                  <video
                    src={clip.videoUrl}
                    className="w-full h-full object-cover opacity-80"
                    muted
                    loop
                    playsInline
                    autoPlay
                  />
                  {/* Play Overlay Button */}
                  <div 
                    onClick={() => setActiveVideo(clip)}
                    className="absolute inset-0 bg-neutral-950/40 group-hover:bg-neutral-950/20 transition-colors flex items-center justify-center cursor-pointer"
                  >
                    <motion.div 
                      whileHover={{ scale: 1.15 }}
                      className="w-12 h-12 rounded-full bg-red-600 hover:bg-red-700 flex items-center justify-center text-white shadow-lg transition-transform duration-300"
                    >
                      <Play size={18} className="fill-white ml-0.5 text-white" />
                    </motion.div>
                  </div>
                  
                  {/* Category & Duration Indicators */}
                  <div className="absolute top-3 left-3 bg-[#011328]/85 text-white text-[10px] font-mono uppercase tracking-widest px-2 py-1 rounded">
                    {clip.category}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/75 text-white text-[10px] font-mono px-2 py-1 rounded">
                    {clip.duration}
                  </div>
                </div>

                {/* Info Area */}
                <div className="p-6 flex-1 flex flex-col justify-between text-left">
                  <div>
                    <h3 className="font-sans font-bold text-[#011328] text-lg mb-2 group-hover:text-[#0156C5] transition-colors">
                      {clip.title}
                    </h3>
                    <p className="text-gray-500 font-sans text-xs leading-relaxed line-clamp-3">
                      {clip.desc}
                    </p>
                  </div>

                  <button
                    onClick={() => setActiveVideo(clip)}
                    className="mt-6 flex items-center gap-1.5 text-xs font-bold text-[#0156C5] hover:text-[#014197] tracking-wider uppercase font-sans cursor-pointer bg-transparent border-none text-left"
                  >
                    LAUNCH INTERACTIVE VIDEO
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== INTERACTIVE MODAL VIDEO PLAYER ==================== */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-neutral-950/95 z-50 flex items-center justify-center p-4 md:p-8"
          >
            <div className="w-full max-w-5xl bg-neutral-900 rounded-xl overflow-hidden border border-neutral-800 shadow-2xl relative flex flex-col">
              
              {/* Close Button */}
              <button
                onClick={() => setActiveVideo(null)}
                className="absolute top-4 right-4 bg-black/60 hover:bg-black text-white p-2.5 rounded-full z-10 transition-colors border-none cursor-pointer"
              >
                <X size={20} />
              </button>

              {/* Video Player */}
              <div className="relative aspect-video bg-black w-full">
                <video
                  src={activeVideo.videoUrl}
                  className="w-full h-full"
                  controls
                  autoPlay
                  playsInline
                  muted={isMuted}
                />
                
                {/* Quick Toggle Controls Overlay */}
                <div className="absolute bottom-16 right-4 flex items-center gap-2">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="bg-black/60 hover:bg-black text-white p-2 rounded-full transition-colors border-none cursor-pointer"
                  >
                    {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                  </button>
                </div>
              </div>

              {/* Video Information Metadata Area */}
              <div className="p-6 md:p-8 text-left bg-neutral-950 border-t border-neutral-850">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                  <div>
                    <span className="text-xs font-mono text-red-500 uppercase tracking-widest font-bold">
                      {activeVideo.category}
                    </span>
                    <h2 className="text-white font-sans font-bold text-xl md:text-2xl mt-1">
                      {activeVideo.title}
                    </h2>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-neutral-400 font-mono border border-neutral-800 px-3 py-1 rounded bg-neutral-900">
                      Duration: {activeVideo.duration}
                    </span>
                  </div>
                </div>
                <p className="text-neutral-400 font-sans text-sm leading-relaxed mt-2">
                  {activeVideo.desc}
                </p>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer 
        theme="light" 
        setCurrentPage={setCurrentNav} 
        openModal={openModal} 
        setAboutActiveTab={setAboutActiveTab} 
        currentPage="video"
      />

    </div>
  );
}
