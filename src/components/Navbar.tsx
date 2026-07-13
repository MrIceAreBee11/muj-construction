import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronDown, ChevronRight } from 'lucide-react';
import type { PageKey, ModalType, AboutTab } from '../types';
import Logo from './Logo';

interface NavItem {
  label: string;
  action: () => void;
  hasDropdown?: boolean;
  active: boolean;
}

interface NavbarProps {
  navItems: NavItem[];
  isAboutDropdownOpen: boolean;
  setIsAboutDropdownOpen: (v: boolean) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (v: boolean) => void;
  isMobileAboutOpen: boolean;
  setIsMobileAboutOpen: (v: boolean) => void;
  setCurrentPage: (page: PageKey) => void;
  setAboutActiveTab: (tab: AboutTab) => void;
  openModal: (type: ModalType) => void;
  scrollToTop: () => void;
}

const SCROLL_THRESHOLD = 20;

const ABOUT_SUBITEMS: { name: string; id: AboutTab }[] = [
  { name: 'Our Profile', id: 'profile' },
  { name: 'Gallery', id: 'gallery' },
  { name: 'Video Gallery', id: 'video' },
  { name: 'FAQ', id: 'faq' },
];

/**
 * Navigation bar isolated from the main App tree.
 *
 * Scroll state lives here as a boolean (`isScrolled`) updated through a
 * rAF-throttled passive listener, so scrolling no longer re-renders the entire
 * App — only this component flips when crossing the threshold.
 */
export default function Navbar({
  navItems,
  isAboutDropdownOpen,
  setIsAboutDropdownOpen,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  isMobileAboutOpen,
  setIsMobileAboutOpen,
  setCurrentPage,
  setAboutActiveTab,
  openModal,
  scrollToTop,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
        ticking = false;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const goToPage = (page: PageKey) => {
    setCurrentPage(page);
    scrollToTop();
  };

  const handleAboutSubItem = (id: AboutTab) => {
    if (id === 'profile' || id === 'gallery' || id === 'video' || id === 'faq') {
      setCurrentPage(id as PageKey);
      scrollToTop();
    } else {
      setAboutActiveTab(id);
      openModal('about');
    }
    setIsAboutDropdownOpen(false);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* HEADER NAVBAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-black/90 border-b border-white/5 py-4'
            : 'bg-transparent py-6 md:py-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-16 flex items-center justify-between">
          {/* Brand Logo & Name */}
          <div
            onClick={() => goToPage('home')}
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
                    className="font-sans text-xs md:text-sm font-semibold tracking-wide text-gray-300 hover:text-white transition-colors py-1 cursor-pointer flex items-center gap-1 group bg-transparent border-none"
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
                          className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-neutral-950/95 border border-neutral-900 rounded-md shadow-2xl py-1.5 z-50"
                        >
                          {ABOUT_SUBITEMS.map((subItem) => (
                            <button
                              key={subItem.id}
                              onClick={() => handleAboutSubItem(subItem.id)}
                              className="w-full text-left px-4 py-2.5 text-xs text-gray-400 hover:text-white hover:bg-white/5 transition-colors font-sans block font-semibold tracking-wide cursor-pointer bg-transparent border-none"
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

          {/* MOBILE MENU TOGGLE (Hamburger Button) */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="block lg:hidden p-1.5 rounded bg-neutral-950 border border-neutral-900 text-gray-400 hover:text-white transition-all cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* MOBILE DRAWER SHEET MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/90 z-45 backdrop-blur-sm lg:hidden"
            />

            {/* Drawer Container */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35 }}
              className="fixed top-0 right-0 bottom-0 w-4/5 max-w-[340px] bg-neutral-950 border-l border-neutral-900 p-6 pt-24 z-46 flex flex-col justify-between lg:hidden"
            >
              {/* Menu Navigation Links */}
              <div className="space-y-6">
                <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 block border-b border-neutral-900 pb-2 mb-4">
                  Navigation Directory
                </span>
                <div className="flex flex-col gap-5">
                  {navItems.map((item, idx) => {
                    const isAboutUs = item.label === 'About Us';
                    return (
                      <div key={idx} className="space-y-2">
                        <button
                          onClick={() => {
                            if (isAboutUs) {
                              setIsMobileAboutOpen(!isMobileAboutOpen);
                            } else {
                              item.action();
                            }
                          }}
                          className="w-full text-left font-display text-lg font-bold tracking-tight text-gray-300 hover:text-white transition-colors flex items-center justify-between cursor-pointer group"
                        >
                          <span className="flex items-center gap-2">
                            {item.active && <span className="w-1.5 h-1.5 bg-[#FF1E27] rounded-full" />}
                            {item.label}
                          </span>
                          {isAboutUs ? (
                            <ChevronDown
                              size={16}
                              className={`text-neutral-500 transition-transform duration-300 ${isMobileAboutOpen ? 'rotate-180 text-white' : ''}`}
                            />
                          ) : (
                            <ChevronRight size={16} className="text-neutral-700 group-hover:translate-x-1 group-hover:text-[#0156C5] transition-all" />
                          )}
                        </button>

                        {/* Mobile Submenu accordion */}
                        {isAboutUs && isMobileAboutOpen && (
                          <div className="pl-4 flex flex-col gap-3.5 border-l border-neutral-900 mt-2">
                            {ABOUT_SUBITEMS.map((subItem) => (
                              <button
                                key={subItem.id}
                                onClick={() => handleAboutSubItem(subItem.id)}
                                className="w-full text-left text-sm font-sans text-gray-400 hover:text-white transition-colors py-1 cursor-pointer block font-semibold bg-transparent border-none"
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
              </div>

              {/* Mobile CTA */}
              <div className="space-y-5 border-t border-neutral-900 pt-6">
                <p className="text-[10px] font-mono text-gray-500 leading-normal">
                  Calculate instant, preliminary direct materials and structural labor estimates.
                </p>
                <button
                  onClick={() => openModal('quote')}
                  className="w-full clip-chamfer bg-[#0156C5] hover:bg-[#017CFF] text-white font-bold text-xs tracking-wider uppercase py-4 flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg"
                >
                  <span>Request Premium Quote</span>
                  <ChevronRight size={14} className="stroke-[3px]" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
