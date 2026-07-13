import React from 'react';
import Logo from './Logo';
import { motion } from 'motion/react';
import { 
  Facebook, 
  Linkedin, 
  Instagram, 
  Youtube, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  Compass, 
  Layers, 
  Clock,
  ArrowRight
} from 'lucide-react';

interface FooterProps {
  theme?: 'dark' | 'light' | 'profile';
  setCurrentPage: (page: string) => void;
  openModal: (type: string) => void;
  setAboutActiveTab?: (tab: string) => void;
  currentPage?: string;
}

export default function Footer({ 
  theme = 'dark', 
  setCurrentPage, 
  openModal, 
  setAboutActiveTab,
  currentPage
}: FooterProps) {

  // Scroll helper
  const navigateTo = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isDark = theme === 'dark' || theme === 'profile';
  const isProfile = theme === 'profile';

  const footerBg = theme === 'dark' 
    ? 'bg-[#050404]' 
    : theme === 'profile' 
      ? 'bg-[#03172F]' 
      : 'bg-white';

  const block1Bg = theme === 'dark' 
    ? 'bg-[#050404]' 
    : theme === 'profile' 
      ? 'bg-[#03172F]' 
      : 'bg-white';

  const block2Bg = theme === 'dark' 
    ? 'bg-[#050404]' 
    : theme === 'profile' 
      ? 'bg-[#03172F]' 
      : 'bg-[#011328]';

  const block3Bg = theme === 'dark' 
    ? 'bg-black border-t border-white/5' 
    : theme === 'profile' 
      ? 'bg-[#021124] border-t border-white/10' 
      : 'bg-[#000a16] border-t border-white/5';

  const borderCol = theme === 'dark' 
    ? 'border-white/5' 
    : theme === 'profile' 
      ? 'border-white/10' 
      : 'border-gray-200';

  const textLinkClass = theme === 'dark' 
    ? 'text-gray-300 hover:text-white' 
    : theme === 'profile' 
      ? 'text-slate-300 hover:text-white' 
      : 'text-gray-600 hover:text-[#0156C5]';

  const textMutedClass = theme === 'dark' 
    ? 'text-gray-300' 
    : theme === 'profile' 
      ? 'text-slate-300' 
      : 'text-gray-600';

  const subTextMutedClass = theme === 'dark' 
    ? 'text-gray-400' 
    : theme === 'profile' 
      ? 'text-slate-300/80' 
      : 'text-gray-400';

  const shiftCardClass = theme === 'dark' 
    ? 'bg-white/5 border-white/10' 
    : theme === 'profile' 
      ? 'bg-[#010e21]/50 border-white/10' 
      : 'bg-gray-50 border-gray-100';

  const innerBannerClass = theme === 'dark' 
    ? 'bg-white/5 border border-white/10' 
    : theme === 'profile' 
      ? 'bg-[#010e21]/60 border border-white/10' 
      : 'bg-[#011d44]/30 border border-white/5';

  const blueprintIconClass = theme === 'dark' 
    ? 'border-white/10 bg-white/5 text-gray-300' 
    : theme === 'profile' 
      ? 'border-white/10 bg-[#010e21]/50 text-slate-300' 
      : 'border-[#0156C5]/30 bg-blue-950/20 text-blue-400';

  const chevronFillColor = theme === 'dark' 
    ? '#050404' 
    : theme === 'profile' 
      ? '#03172F' 
      : '#011328';

  return (
    <footer className={`w-full ${footerBg} ${isDark ? 'text-white' : 'text-[#011328]'} transition-colors duration-300 font-sans`}>
      {/* Block 1: The 5-Column Informational Row */}
      <div className={`max-w-7xl mx-auto px-6 md:px-16 pt-12 pb-10 ${block1Bg}`}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
          
          {/* Column 1: Brand Profile */}
          <div className={`flex flex-col items-start text-left lg:pr-4 lg:border-r ${borderCol} md:border-r-0`}>
            {/* Corporate Logo */}
            <div 
              onClick={() => navigateTo('home')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <Logo className="h-10 md:h-11 transition-transform duration-500 group-hover:scale-105" />
              <div className="flex flex-col text-left">
                <span className={`font-display font-black text-xl tracking-wide uppercase leading-none ${isDark ? 'text-white' : 'text-[#011328]'}`}>
                  MUJ
                </span>
                <span className={`tracking-[0.24em] text-[8px] uppercase font-sans font-medium mt-1 leading-none ${isDark ? (isProfile ? 'text-slate-300' : 'text-gray-300') : 'text-gray-500'}`}>
                  CONSTRUCTION
                </span>
              </div>
            </div>

            <p className={`text-xs mt-4 leading-relaxed max-w-xs ${textMutedClass}`}>
              Building more than structures. We build trust, deliver quality, and create lasting value in every project we execute.
            </p>

            <div className="mt-5 flex items-center gap-1.5 font-display text-[9px] font-black tracking-widest text-[#FF1E27]">
              <span>BUILD</span>
              <span className="text-[#0156C5]">•</span>
              <span>ENGINEER</span>
              <span className="text-[#0156C5]">•</span>
              <span>DELIVER</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className={`flex flex-col items-start text-left lg:px-4 lg:border-r md:border-r-0 ${borderCol}`}>
            <div className="flex items-center gap-2 mb-5">
              <div className="w-5 h-5 rounded-sm bg-[#FF1E27]/10 text-[#FF1E27] flex items-center justify-center">
                <Compass size={11} className="stroke-[3px]" />
              </div>
              <h4 className={`font-display font-black text-xs uppercase tracking-widest ${isDark ? 'text-white' : 'text-[#FF1E27]'}`}>
                QUICK LINKS
              </h4>
            </div>

            <div className="flex flex-col gap-3 text-xs w-full">
              {[
                { name: 'Home', page: 'home' },
                { name: 'About Us', page: 'home', modal: 'about' },
                { name: 'Services', page: 'services' },
                { name: 'Projects', page: 'projects' },
                { name: 'Contact', page: 'contact' }
              ].map((link, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    if (link.modal) {
                      if (setAboutActiveTab) setAboutActiveTab('profile');
                      openModal(link.modal);
                    } else {
                      navigateTo(link.page);
                    }
                  }}
                  className={`group flex items-center gap-1.5 text-left transition-colors duration-200 cursor-pointer bg-transparent border-none p-0 ${textLinkClass}`}
                >
                  <span className="text-[#FF1E27] font-mono font-black text-[9px] transition-transform duration-200 group-hover:translate-x-0.5">&gt;</span>
                  <span className="font-medium">{link.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Column 3: Our Services */}
          <div className={`flex flex-col items-start text-left lg:px-4 lg:border-r md:border-r-0 ${borderCol}`}>
            <div className="flex items-center gap-2 mb-5">
              <div className="w-5 h-5 rounded-sm bg-[#0156C5]/10 text-[#0156C5] flex items-center justify-center">
                <Layers size={11} className="stroke-[3px]" />
              </div>
              <h4 className={`font-display font-black text-xs uppercase tracking-widest ${isDark ? 'text-white' : 'text-[#0156C5]'}`}>
                OUR SERVICES
              </h4>
            </div>

            <div className="flex flex-col gap-3 text-xs w-full">
              {[
                'Civil Construction',
                'Electrical System',
                'Mechanical Electrical',
                'Plumbing System',
                'All Services'
              ].map((service, idx) => (
                <button
                  key={idx}
                  onClick={() => navigateTo('services')}
                  className={`group flex items-center gap-1.5 text-left transition-colors duration-200 cursor-pointer bg-transparent border-none p-0 ${textLinkClass}`}
                >
                  <span className="text-[#FF1E27] font-mono font-black text-[9px] transition-transform duration-200 group-hover:translate-x-0.5">&gt;</span>
                  <span className="font-medium">{service}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Column 4: Contact Details */}
          <div className={`flex flex-col items-start text-left lg:px-4 lg:border-r md:border-r-0 ${borderCol}`}>
            <div className="flex items-center gap-2 mb-5">
              <div className="w-5 h-5 rounded-sm bg-[#FF1E27]/10 text-[#FF1E27] flex items-center justify-center">
                <Mail size={11} className="stroke-[3px]" />
              </div>
              <h4 className={`font-display font-black text-xs uppercase tracking-widest ${isDark ? 'text-white' : 'text-[#FF1E27]'}`}>
                CONTACT US
              </h4>
            </div>

            <div className="flex flex-col gap-4 w-full">
              {/* Row 1 */}
              <div className="flex items-start gap-3 min-w-0 w-full">
                <div className="w-7 h-7 shrink-0 rounded-full bg-[#0156C5] text-white flex items-center justify-center shadow-md">
                  <Phone size={12} className="stroke-[2.5px]" />
                </div>
                <div className="flex flex-col text-left min-w-0 w-full">
                  <a href="tel:+6281387135358" className={`text-xs font-bold leading-tight ${isDark ? 'text-white hover:text-blue-400' : 'text-[#011328] hover:text-[#0156C5]'}`}>
                    +62 813-8713-5358
                  </a>
                  <a href="tel:+6281380322095" className={`text-xs font-bold leading-tight ${isDark ? 'text-white hover:text-blue-400' : 'text-[#011328] hover:text-[#0156C5]'} mt-1`}>
                    +62 813-8032-2095
                  </a>
                  <span className={`text-[10px] ${subTextMutedClass} mt-1`}>Operational Lines</span>
                </div>
              </div>

              {/* Row 2 */}
              <div className="flex items-start gap-3 min-w-0 w-full">
                <div className="w-7 h-7 shrink-0 rounded-full bg-[#0156C5] text-white flex items-center justify-center shadow-md">
                  <Mail size={12} className="stroke-[2.5px]" />
                </div>
                <div className="flex flex-col items-start w-full min-w-0 text-left">
                  <a href="mailto:engineering.design@multitechutamajaya.com" className={`text-[11px] font-bold leading-tight break-all ${isDark ? 'text-white hover:text-blue-400' : 'text-[#011328] hover:text-[#0156C5]'}`}>
                    engineering.design@multitechutamajaya.com
                  </a>
                  <a href="mailto:fernandysaiza1980@gmail.com" className={`text-[11px] font-bold leading-tight break-all ${isDark ? 'text-white hover:text-blue-400' : 'text-[#011328] hover:text-[#0156C5]'} mt-1.5`}>
                    fernandysaiza1980@gmail.com
                  </a>
                  <span className={`text-[10px] ${subTextMutedClass} mt-1`}>We'll respond within 24h</span>
                </div>
              </div>

              {/* Row 3 */}
              <div className="flex items-start gap-3 min-w-0 w-full">
                <div className="w-7 h-7 shrink-0 rounded-full bg-[#0156C5] text-white flex items-center justify-center shadow-md">
                  <MapPin size={12} className="stroke-[2.5px]" />
                </div>
                <div className="flex flex-col text-left min-w-0 w-full">
                  <span className={`text-xs font-bold leading-relaxed ${isDark ? 'text-white' : 'text-[#011328]'}`}>
                    Mediterania Regency Cikunir Blok C104-105<br />
                    Jakamulya, Bekasi Selatan<br />
                    Kota Bekasi
                  </span>
                  <span className={`text-[10px] ${subTextMutedClass} mt-1`}>Visit our office</span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 5: Working Hours */}
          <div className="flex flex-col items-start text-left lg:pl-4">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-5 h-5 rounded-sm bg-[#0156C5]/10 text-[#0156C5] flex items-center justify-center">
                <Clock size={11} className="stroke-[3px]" />
              </div>
              <h4 className={`font-display font-black text-xs uppercase tracking-widest ${isDark ? 'text-white' : 'text-[#0156C5]'}`}>
                WORKING HOURS
              </h4>
            </div>

            <div className="flex flex-col gap-3.5 w-full">
              {/* Card 1 */}
              <div className={`p-3 rounded-lg flex items-center gap-3 border text-left ${shiftCardClass}`}>
                <Calendar size={14} className="text-[#FF1E27] shrink-0 stroke-[2.5px]" />
                <div className="flex flex-col">
                  <span className={`text-[11px] font-bold ${isDark ? (isProfile ? 'text-slate-200' : 'text-gray-200') : 'text-gray-800'}`}>Monday - Friday</span>
                  <span className={`text-[10px] ${textMutedClass}`}>09:00 AM - 05:00 PM</span>
                </div>
              </div>

              {/* Card 2 */}
              <div className={`p-3 rounded-lg flex items-center gap-3 border text-left ${shiftCardClass}`}>
                <Calendar size={14} className="text-[#FF1E27] shrink-0 stroke-[2.5px]" />
                <div className="flex flex-col">
                  <span className={`text-[11px] font-bold ${isDark ? (isProfile ? 'text-slate-200' : 'text-gray-200') : 'text-gray-800'}`}>Saturday</span>
                  <span className={`text-[10px] ${textMutedClass}`}>08:00 AM - 12:00 PM</span>
                </div>
              </div>

              <span className={`text-[10px] italic ${subTextMutedClass}`}>
                We are closed on Sundays and public holidays.
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Block 2: The Geometric Accent & Dynamic Inner Banner */}
      <div className={`w-full ${block2Bg} relative`}>
        {/* Geometric Accent Line */}
        <div className="relative w-full overflow-hidden">
          <svg className="w-full h-12 min-w-[1200px] left-1/2 -translate-x-1/2 relative block" viewBox="0 0 1920 48" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            {/* Bottom block background fill */}
            <path d="M0 48 L1920 48 L1920 24 L1000 24 L960 40 L920 24 L0 24 Z" fill={chevronFillColor} />
            
            {/* Blue line trim */}
            <path d="M0 24 L920 24 L960 40 L1000 24 L1920 24" stroke="#0156C5" strokeWidth="3" />
            
            {/* Red line trim */}
            <path d="M0 20 L918 20 L960 37 L1002 20 L1920 20" stroke="#FF1E27" strokeWidth="1.5" />
          </svg>
        </div>

        {/* Inner Banner Container */}
        <div className="max-w-7xl mx-auto px-6 md:px-16 pt-8 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Inner Banner Panel */}
            <div className={`lg:col-span-8 ${innerBannerClass} p-6 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden group`}>
              {/* Visual blueprint background accents */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:16px_16px] opacity-30" />
              
              <div className="flex gap-4 items-start relative z-10 text-left">
                {/* Blueprint building outline icon */}
                <div className={`w-12 h-12 shrink-0 ${blueprintIconClass} flex items-center justify-center`}>
                  <svg className="w-8 h-8 opacity-80" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 21H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M5 21V5C5 3.89543 5.89543 3 7 3H11C12.1046 3 13 3.89543 13 5V21" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M13 21V10C13 8.89543 13.8954 8 15 8H17C18.1046 8 19 8.89543 19 10V21" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M8 7H10" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M8 11H10" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M8 15H10" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M15 12H17" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M15 16H17" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </div>
                <div className="flex flex-col gap-1">
                  <h5 className="font-display font-black text-sm md:text-base text-white uppercase tracking-wider">
                    Let's build something great together.
                  </h5>
                  <p className={`${textMutedClass} text-xs max-w-lg leading-relaxed`}>
                    Have a project in mind? Our team is ready to help you turn your vision into reality.
                  </p>
                </div>
              </div>

              {/* Action White Button */}
              <a
                href={currentPage === 'contact' ? '#' : '/contact'}
                onClick={(e) => {
                  if (currentPage === 'contact') {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  } else {
                    e.preventDefault();
                    setCurrentPage('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="footer-get-in-touch-btn bg-white hover:bg-neutral-100 text-[#011328] font-black text-[10px] md:text-xs tracking-widest uppercase px-6 py-3.5 flex items-center gap-2 shrink-0 transition-all shadow-md cursor-pointer border-none relative z-10 self-stretch md:self-auto justify-center no-underline"
              >
                <span>GET IN TOUCH</span>
                <span className="text-[#FF1E27] font-black font-mono transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
              </a>
            </div>

            {/* Right Social Panel */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-end gap-3 text-center lg:text-right">
              <span className="font-display font-black text-xs uppercase tracking-widest text-white">
                FOLLOW US
              </span>
              <div className="flex items-center gap-3">
                {[
                  { icon: <Facebook size={14} className="stroke-[2.5px]" />, href: "#" },
                  { icon: <Linkedin size={14} className="stroke-[2.5px]" />, href: "#" },
                  { icon: <Instagram size={14} className="stroke-[2.5px]" />, href: "#" },
                  { icon: <Youtube size={14} className="stroke-[2.5px]" />, href: "#" }
                ].map((soc, sIdx) => (
                  <motion.a 
                    key={sIdx} 
                    href={soc.href} 
                    whileHover={{ y: -4, borderColor: '#FF1E27', color: '#FF1E27', backgroundColor: 'rgba(255, 30, 39, 0.1)' }}
                    whileTap={{ scale: 0.95 }}
                    className="h-8 w-8 rounded-full bg-transparent border border-white/20 flex items-center justify-center text-white transition-all cursor-pointer"
                  >
                    {soc.icon}
                  </motion.a>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Block 3: The Footer Baseline Footer Bar */}
      <div className={`w-full ${block3Bg} py-6`}>
        <div className="max-w-7xl mx-auto px-6 md:px-16 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500 text-center sm:text-left">
            &copy; 2026 MUJ Construction. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span className="text-gray-700">|</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
