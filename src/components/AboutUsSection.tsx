import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Flame, 
  Medal, 
  User, 
  Image as ImageIcon, 
  Video as VideoIcon, 
  HelpCircle, 
  MessageSquare,
  Play,
  VolumeX,
  Star,
  ChevronDown,
  ChevronUp,
  Quote,
  Compass,
  FileText,
  CheckCircle2,
  Award
} from 'lucide-react';

type TabId = 'profile' | 'process' | 'gallery' | 'video' | 'faq';

interface AboutUsSectionProps {
  activeTab?: TabId;
  onTabChange?: (tab: TabId) => void;
}

export default function AboutUsSection({ activeTab = 'profile', onTabChange }: AboutUsSectionProps) {
  const [localTab, setLocalTab] = useState<TabId>('profile');
  const currentTab = onTabChange ? activeTab : localTab;
  const setTab = onTabChange ? onTabChange : setLocalTab;

  // State for Accordion FAQ
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Profile data
  const values = [
    { 
      icon: User, 
      title: 'CUSTOMER FOCUS', 
      text: 'Always providing the best and most beneficial services for our customers and business partners by delivering high-quality services and solutions promptly, accurately, effectively, and efficiently.' 
    },
    { 
      icon: Medal, 
      title: 'PROFESSIONAL', 
      text: 'Always utilizing a highly competent and reliable workforce. Placing employees in positions that align perfectly with their respective expertise to achieve optimal results (The Right Man in the Right Place).' 
    },
    { 
      icon: ShieldCheck, 
      title: 'INTEGRITY', 
      text: 'Committed to exemplary corporate governance by upholding high ethical standards and adhering to all applicable rules and regulations across all company levels.' 
    },
    { 
      icon: Flame, 
      title: 'INNOVATIVE', 
      text: 'Possessing the courage to adapt optimally to changing environments by remaining forward-thinking and highly open to new, innovative practices.' 
    }
  ];

  const milestones = [
    { year: '2019', title: 'Founding of MUJ', desc: 'Established on November 17, 2019, as a significant entity in construction business solutions.' },
    { year: '2020', title: 'Legal & Notary Seal', desc: 'Received official Notarial Deed legalization No. 01 (Dec 03, 2020) along with NIB & NPWP registrations.' },
    { year: '2021', title: 'Multi-Sector Delivery', desc: 'Successfully completed various projects in office, banking, warehouse, and food & beverage sectors.' },
    { year: '2026', title: 'Continuous Innovation', desc: 'Continuously innovating and adapting to meet future industry challenges.' }
  ];

  // Gallery projects
  const galleryItems = [
    {
      title: "SCBD Tower B Structure",
      category: "Commercial High-Rise",
      location: "South Jakarta, ID",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop",
      stat: "45 Floors // Complete"
    },
    {
      title: "East Station Giga-Hub",
      category: "Transit Infrastructure",
      location: "Surabaya, ID",
      image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=600&auto=format&fit=crop",
      stat: "12 Platforms // Complete"
    },
    {
      title: "Automated Cleanroom Wing 4",
      category: "Industrial Giga-Factory",
      location: "Cikarang, ID",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=600&auto=format&fit=crop",
      stat: "Class 100 // Operational"
    },
    {
      title: "Sundial Crossing Span",
      category: "Heavy Civil / Bridge",
      location: "Kalimantan, ID",
      image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?q=80&w=600&auto=format&fit=crop",
      stat: "2.4 KM Length // Complete"
    }
  ];

  // Video Gallery clips
  const videoClips = [
    {
      title: "MUJ Rainy Drone Site Sweep",
      duration: "0:24",
      desc: "Live visual background captured during premium site foundations pouring in heavy rain.",
      videoUrl: "https://res.cloudinary.com/dmk3615za/video/upload/v1782375842/kling_20260625_Image_to_Video_rainy_driz_4064_0_r5mgsd.mp4",
      isPremiumSrc: true
    },
    {
      title: "SCBD Tower A Concrete Lift",
      duration: "2:15",
      desc: "Cinematic overview of high-tensile core column concrete placement and tower safety rigging.",
      isMock: true
    },
    {
      title: "LEED Platinum Steel Assembly",
      duration: "1:45",
      desc: "Timelapse detailing rapid prefabricated framing and automated carbon-tracking bolt assembly.",
      isMock: true
    }
  ];

  // FAQ list
  const faqs = [
    {
      q: "What is MUJ's typical construction delivery timeline?",
      a: "Our average project timeline is 15-20% faster than standard industry benchmarks. This is made possible through our proprietary parallel design-build pipelines and continuous, multi-shift labor coordination."
    },
    {
      q: "Is MUJ Construction certified for carbon-neutral pours?",
      a: "Yes, absolutely. We leverage eco-efficient low-heat concrete formulas and post-tension steel optimizations. We strictly comply with LEED Platinum and international green construction standards as our factory default."
    },
    {
      q: "How does the Interactive Proposal Calculator generate estimates?",
      a: "Our calculator utilizes updated material index feeds and local labor averages to provide preliminary direct materials, engineering, and structural core estimates in real time."
    },
    {
      q: "What is your safety record on heavy-civil infrastructure?",
      a: "MUJ is proud of its rigorous safety protocols, resulting in a 0.0 fatality rate and zero lost-time incidents recorded across our entire 1.2M+ square feet of industrial and high-rise pours."
    }
  ];

  // Testimonials
  const testimonials = [
    {
      quote: "MUJ Construction delivered SCBD Tower A three weeks ahead of schedule with flawless precision. Their engineering coordination is unmatched.",
      author: "Marcus Vance",
      role: "VP of Infrastructure, Capital Group",
      rating: 5
    },
    {
      quote: "Their commitment to carbon-neutral specifications allowed us to secure our LEED certification effortlessly. They are the future of general contracting.",
      author: "Dr. Sarah Lin",
      role: "Director, GreenCity Developments",
      rating: 5
    },
    {
      quote: "Outstanding transparent material reports and field compliance. MUJ is the only EPC builder we trust for our automated cleanroom expansions.",
      author: "Hadi Wijaya",
      role: "Director of Operations, Micro-Tech ID",
      rating: 5
    }
  ];

  // Tab configurations
  const tabs = [
    { id: 'profile' as TabId, label: 'Company Profile', icon: User },
    { id: 'process' as TabId, label: 'Operational Process', icon: Compass },
    { id: 'gallery' as TabId, label: 'Gallery', icon: ImageIcon },
    { id: 'video' as TabId, label: 'Video Gallery', icon: VideoIcon },
    { id: 'faq' as TabId, label: 'FAQ', icon: HelpCircle },
  ];

  return (
    <div className="space-y-6">
      {/* Tab Navigation buttons */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-neutral-900 pb-4 overflow-x-auto scrollbar-none">
        {tabs.map((tab) => {
          const IconComp = tab.icon;
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setTab(tab.id)}
              className={`flex items-center gap-2 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer rounded-sm border ${
                isActive
                  ? 'bg-[#FF1E27]/10 border-[#FF1E27]/30 text-[#FF1E27]'
                  : 'bg-neutral-950/40 border-neutral-900 text-gray-400 hover:text-white hover:border-neutral-800'
              }`}
            >
              <IconComp size={13} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      <div className="min-h-[350px]">
        <AnimatePresence mode="wait">
          {currentTab === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-8 text-left"
            >
              {/* Bio / Heading */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 space-y-4">
                  <span className="text-[10px] font-mono font-bold text-[#0156C5] uppercase block tracking-widest">
                    COMPANY PROFILE // EST. NOVEMBER 17, 2019
                  </span>
                  <h3 className="font-display font-black text-white text-xl md:text-2xl uppercase tracking-tight">
                    PT. Multitech Utama Jaya (MUJ)
                  </h3>
                  <div className="text-xs md:text-sm text-gray-400 space-y-3.5 leading-relaxed">
                    <p>
                      PT. Multitech Utama Jaya is a premier construction company established on November 17, 2019. Commonly referred to as MUJ, the company was founded with a clear vision as a vital entity in construction business solutions. MUJ is backed by highly professional and experienced experts in their fields. We always strive to deliver ongoing value by leveraging our construction expertise to achieve innovative and creative solutions.
                    </p>
                    <p>
                      MUJ is fully committed to prioritizing client satisfaction through high construction quality, punctuality, efficiency, and cost flexibility. The diverse array of construction, mechanical, electrical, and plumbing (MEP) projects successfully completed by MUJ spans residential houses, commercial offices, food & beverage outlets, healthcare facilities, factories, banking institutions, warehouses, and more.
                    </p>
                    <p>
                      With a strong focus on meticulous attention to detail, MUJ ensures absolute excellence across all undertakings. We will continue to deliver the highest standards in both current and future projects, which serves as a primary indicator of our success and earns the trust of our clients and business partners.
                    </p>
                    <p className="italic text-[#0156C5]">
                      In line with modern advancements and our corporate vision, PT. Multitech Utama Jaya will continue to innovate and evolve to become an increasingly reliable, successful firm, highly capable of meeting any challenges in the future.
                    </p>
                  </div>
                </div>
                <div className="lg:col-span-5 space-y-4">
                  {/* Premium Stats Row */}
                  <div className="grid grid-cols-2 gap-3.5">
                    <div className="bg-neutral-900 border border-neutral-850 p-4 rounded text-center">
                      <span className="font-display font-black text-2xl text-[#0156C5] block">48+</span>
                      <span className="text-[9px] font-mono text-gray-500 uppercase block mt-1">COMPLETED PROJECTS</span>
                    </div>
                    <div className="bg-neutral-900 border border-neutral-850 p-4 rounded text-center">
                      <span className="font-display font-black text-2xl text-[#FF1E27] block">100%</span>
                      <span className="text-[9px] font-mono text-gray-500 uppercase block mt-1">CLIENT SATISFACTION</span>
                    </div>
                  </div>

                  {/* Legalitas Card */}
                  <div className="bg-neutral-900/60 border border-neutral-850 p-5 rounded-lg space-y-3.5">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-[#0156C5]/10 text-[#0156C5] rounded">
                        <FileText size={15} />
                      </div>
                      <h4 className="font-display font-black text-xs text-white uppercase tracking-wider">
                        CORPORATE LEGALITY
                      </h4>
                    </div>
                    <div className="border-t border-neutral-850/60 pt-3 space-y-2.5">
                      <div className="text-[11px] leading-normal font-sans">
                        <span className="text-gray-500 block uppercase font-mono text-[9px] tracking-wider">NOTARIAL DEED</span>
                        <span className="text-gray-300 font-medium">Number 01, Dated December 03, 2020</span>
                      </div>
                      <div className="text-[11px] leading-normal font-sans">
                        <span className="text-gray-500 block uppercase font-mono text-[9px] tracking-wider">BUSINESS REGISTRATION NUMBER (NIB)</span>
                        <span className="text-gray-300 font-medium font-mono">9120211132177</span>
                      </div>
                      <div className="text-[11px] leading-normal font-sans">
                        <span className="text-gray-500 block uppercase font-mono text-[9px] tracking-wider">TAX IDENTIFICATION NUMBER (NPWP)</span>
                        <span className="text-gray-300 font-medium font-mono">75.301.634.4-447.000</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Visi & Misi */}
              <div className="border-t border-neutral-900 pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Visi Card */}
                <div className="p-5 bg-neutral-900/40 border border-neutral-850 rounded-lg space-y-3.5">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#0156C5]/10 text-[#0156C5] rounded border border-[#0156C5]/20">
                      <Star size={18} />
                    </div>
                    <div>
                      <h4 className="font-display font-black text-sm text-white uppercase tracking-wide">
                        CORPORATE VISION
                      </h4>
                      <span className="text-[9px] font-mono text-gray-500 block uppercase">Our Vision Statement</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-300 leading-relaxed font-sans font-medium pl-1.5 border-l-2 border-[#0156C5]">
                    "To be a highly trusted contracting company renowned for outstanding integrity and continuous innovation, centering our services on absolute client satisfaction."
                  </p>
                </div>

                {/* Misi Card */}
                <div className="p-5 bg-neutral-900/40 border border-neutral-850 rounded-lg space-y-3.5">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#FF1E27]/10 text-[#FF1E27] rounded border border-[#FF1E27]/20">
                      <Flame size={18} />
                    </div>
                    <div>
                      <h4 className="font-display font-black text-sm text-white uppercase tracking-wide">
                        CORPORATE MISSION
                      </h4>
                      <span className="text-[9px] font-mono text-gray-500 block uppercase">Our Mission Directives</span>
                    </div>
                  </div>
                  <ul className="text-xs text-gray-300 space-y-2 pl-1 list-none font-sans font-medium">
                    <li className="flex items-start gap-2">
                      <span className="text-[#FF1E27] mt-0.5">•</span>
                      <span>Deliver professional, reliable contracting services while consistently prioritizing quality.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#FF1E27] mt-0.5">•</span>
                      <span>Provide services that meet and exceed client expectations while offering creative solutions for building design and construction needs.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#FF1E27] mt-0.5">•</span>
                      <span>Instill trust in our clients through unmatched Quality, Precision, and highly competitive Pricing.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#FF1E27] mt-0.5">•</span>
                      <span>Manage the company effectively, efficiently, and competitively, while delivering maximum benefits and contributions to the firm, society, and the nation.</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Core Values */}
              <div className="border-t border-neutral-900 pt-6 space-y-4">
                <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 block">
                  OUR CORE VALUES
                </span>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {values.map((val, idx) => {
                    const IconComp = val.icon;
                    return (
                      <div key={idx} className="p-4 bg-neutral-900/30 border border-neutral-850 rounded space-y-3 hover:border-[#0156C5]/30 transition-all duration-300">
                        <div className="p-2 bg-neutral-900 border border-neutral-800 rounded text-[#0156C5] w-fit">
                          <IconComp size={16} />
                        </div>
                        <h4 className="font-display font-bold text-white text-xs uppercase tracking-wide">
                          {val.title}
                        </h4>
                        <p className="text-[11px] text-gray-400 leading-relaxed font-sans font-medium">
                          {val.text}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Timeline Journey */}
              <div className="border-t border-neutral-900 pt-6 space-y-4">
                <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 block">
                  HISTORIC MILESTONES
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {milestones.map((mile, idx) => (
                    <div key={idx} className="p-4 bg-neutral-950 border border-neutral-900 hover:border-[#0156C5]/30 transition-colors rounded relative text-left">
                      <span className="font-mono text-xs font-bold text-[#FF1E27] block">
                        {mile.year}
                      </span>
                      <h4 className="font-display font-bold text-white text-xs uppercase mt-1.5">
                        {mile.title}
                      </h4>
                      <p className="text-[10px] text-gray-400 mt-1 leading-normal font-sans">
                        {mile.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {currentTab === 'process' && (
            <motion.div
              key="process"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-6 text-left"
            >
              <div>
                <span className="text-[10px] font-mono font-bold text-[#0156C5] uppercase block tracking-widest mb-1">
                  OPERATIONAL PROCESS
                </span>
                <h3 className="font-display font-black text-white text-lg uppercase tracking-tight">
                  Structured &amp; Professional Workflow
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Stage 1 */}
                <div className="p-5 bg-neutral-900/40 border border-neutral-850 rounded-lg space-y-4 relative overflow-hidden group hover:border-[#0156C5]/30 transition-colors">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-[#0156C5]/5 rounded-bl-full flex items-center justify-center font-display font-black text-xl text-[#0156C5]/20">
                    01
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#0156C5]/10 text-[#0156C5] rounded">
                      <Compass size={18} />
                    </div>
                    <h4 className="font-display font-black text-sm text-white uppercase tracking-wide">
                      1. SITE SURVEY &amp; 3D DESIGN
                    </h4>
                  </div>
                  <div className="space-y-3.5 border-t border-neutral-850 pt-4 text-xs text-gray-300 leading-relaxed font-sans">
                    <div>
                      <h5 className="font-bold text-[#0156C5] uppercase text-[11px] mb-1">Site Survey</h5>
                      <p>
                        The site survey phase is the foundational step in any construction project. During this phase, we visit the project site to collect crucial physical data. This includes measuring, recording, and assessing dimensional conditions while thoroughly understanding the client's specific requirements and preferences. All survey data serves as the basis for subsequent design planning.
                      </p>
                    </div>
                    <div>
                      <h5 className="font-bold text-[#0156C5] uppercase text-[11px] mb-1">3D Design Modelling</h5>
                      <p>
                        Upon survey completion, our engineering and design team initiates the drafting process using advanced CAD software. They develop high-fidelity 3D models to visualize the proposed interior or exterior designs. These 3D models allow clients to clearly visualize how the structure will look post-completion, facilitating corrections or adjustments before physical mobilization. This optimizes design-build communication, ensuring absolute alignment on the proposed plans.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Stage 2 */}
                <div className="p-5 bg-neutral-900/40 border border-neutral-850 rounded-lg space-y-4 relative overflow-hidden group hover:border-[#FF1E27]/30 transition-colors">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-[#FF1E27]/5 rounded-bl-full flex items-center justify-center font-display font-black text-xl text-[#FF1E27]/20">
                    02
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#FF1E27]/10 text-[#FF1E27] rounded">
                      <Award size={18} />
                    </div>
                    <h4 className="font-display font-black text-sm text-white uppercase tracking-wide">
                      2. CONSTRUCTION &amp; INSTALLATION
                    </h4>
                  </div>
                  <div className="space-y-3.5 border-t border-neutral-850 pt-4 text-xs text-gray-300 leading-relaxed font-sans">
                    <div>
                      <h5 className="font-bold text-[#FF1E27] uppercase text-[11px] mb-1">Physical Construction</h5>
                      <p>
                        Once the 3D design receives formal sign-off, the construction phase commences. At this stage, our seasoned field team takes charge to transform blueprints into physical reality. This encompasses constructing partition systems, flooring replacements, precision painting, custom interior joinery, light grid rigging, and all required structural works according to approved design specifications.
                      </p>
                    </div>
                    <div>
                      <h5 className="font-bold text-[#FF1E27] uppercase text-[11px] mb-1">System Installations (MEP)</h5>
                      <p>
                        System installations involve integrating crucial components such as utilities, high-performance electrical boards, plumbing channels, and other primary MEP elements. This process demands precise physical routing, adjustments, and rigorous safety compliance to align perfectly with the engineering plans.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentTab === 'gallery' && (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              <div>
                <span className="text-[10px] font-mono font-bold text-[#0156C5] uppercase block tracking-widest mb-1">
                  PORTFOLIO SHOWCASE
                </span>
                <h3 className="font-display font-black text-white text-lg uppercase tracking-tight">
                  High-Fidelity Structure Records
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {galleryItems.map((item, idx) => (
                  <div 
                    key={idx} 
                    className="group bg-neutral-950 border border-neutral-900 hover:border-[#FF1E27]/40 overflow-hidden rounded transition-all duration-300 relative"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-neutral-900 relative">
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-85 transition-all duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-2.5 left-2.5 bg-black/80 px-2 py-0.5 text-[8.5px] font-mono text-gray-300 uppercase tracking-wider border border-white/5 rounded-xs">
                        {item.category}
                      </div>
                    </div>
                    <div className="p-3.5 space-y-1 bg-gradient-to-t from-neutral-950 to-neutral-950/90">
                      <h4 className="font-display font-bold text-white text-xs md:text-sm uppercase tracking-wide">
                        {item.title}
                      </h4>
                      <div className="flex items-center justify-between text-[10px] text-gray-500 font-mono">
                        <span>{item.location}</span>
                        <span className="text-[#0156C5] font-semibold">{item.stat}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {currentTab === 'video' && (
            <motion.div
              key="video"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              <div>
                <span className="text-[10px] font-mono font-bold text-[#FF1E27] uppercase block tracking-widest mb-1">
                  LIVE INSPECTIONS & SWEEPS
                </span>
                <h3 className="font-display font-black text-white text-lg uppercase tracking-tight">
                  Visual Engineering Feeds
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-5">
                {videoClips.map((clip, idx) => (
                  <div 
                    key={idx} 
                    className="bg-neutral-950 border border-neutral-900 p-4 rounded flex flex-col md:flex-row gap-4 items-stretch"
                  >
                    <div className="w-full md:w-2/5 aspect-video bg-neutral-900 rounded overflow-hidden relative border border-neutral-850 flex items-center justify-center">
                      {clip.isPremiumSrc ? (
                        <video
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-full h-full object-cover"
                          src={clip.videoUrl}
                        />
                      ) : (
                        <div className="w-full h-full bg-neutral-900 flex flex-col items-center justify-center p-3 text-center border-dashed border border-neutral-800">
                          <Play size={20} className="text-gray-600 mb-1.5" />
                          <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest">
                            SIMULATED FEED
                          </span>
                        </div>
                      )}
                      
                      <div className="absolute bottom-2 right-2 bg-black/80 px-1.5 py-0.5 text-[9px] font-mono text-gray-400 rounded-xs">
                        {clip.duration}
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <h4 className="font-display font-black text-xs md:text-sm text-white uppercase tracking-wider">
                            {clip.title}
                          </h4>
                          {clip.isPremiumSrc && (
                            <span className="bg-[#FF1E27]/15 text-[#FF1E27] text-[7.5px] font-mono px-1 py-0.5 uppercase tracking-widest font-black rounded border border-[#FF1E27]/25">
                              LIVE BACKGROUND
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-gray-400 leading-relaxed font-sans">
                          {clip.desc}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 pt-3 text-[10px] font-mono text-gray-500 border-t border-neutral-900">
                        <span className="flex items-center gap-1">
                          <VolumeX size={12} />
                          <span>Muted</span>
                        </span>
                        <span>•</span>
                        <span>1080p Resolution</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {currentTab === 'faq' && (
            <motion.div
              key="faq"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              <div>
                <span className="text-[10px] font-mono font-bold text-[#0156C5] uppercase block tracking-widest mb-1">
                  FAQ KNOWLEDGE DESK
                </span>
                <h3 className="font-display font-black text-white text-lg uppercase tracking-tight">
                  Frequently Answered Inquiries
                </h3>
              </div>

              <div className="space-y-3">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div 
                      key={idx} 
                      className="border border-neutral-900 rounded bg-neutral-950/40 overflow-hidden"
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between p-4 text-left hover:bg-neutral-900/30 transition-colors cursor-pointer"
                      >
                        <span className="font-display font-bold text-xs md:text-sm text-white uppercase tracking-wide">
                          {faq.q}
                        </span>
                        {isOpen ? <ChevronUp size={14} className="text-[#FF1E27]" /> : <ChevronDown size={14} className="text-gray-500" />}
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div className="p-4 pt-0 border-t border-neutral-900/40 text-xs md:text-sm text-gray-400 leading-relaxed font-sans">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
