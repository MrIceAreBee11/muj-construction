import { useState, useEffect } from 'react';
import { scrollToTop } from '../lib/scroll';
import Logo from './Logo';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronDown,
  ChevronUp,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  Building,
  Play,
  Menu,
  X,
  Layers
} from 'lucide-react';
import { DestinationCard } from "@/components/ui/card-21";
import InteractiveHeading from "./InteractiveHeading";
import Footer from "./Footer";

interface ProjectsPageProps {
  onBackToHome: () => void;
  openModal: (type: 'quote' | 'about' | 'services' | 'projects' | 'contact' | null) => void;
  currentNav: 'home' | 'projects' | 'services' | 'contact' | 'profile' | 'gallery' | 'video' | 'faq';
  setCurrentNav: (val: 'home' | 'projects' | 'services' | 'contact' | 'profile' | 'gallery' | 'video' | 'faq') => void;
  setAboutActiveTab?: (tab: 'profile' | 'gallery' | 'video' | 'faq') => void;
}

const heroProjects = [
  {
    bgImage: "/projects/Civil, electrical, LAN cabling warehouse (Depok)/1.jpg",
    headline: "CIVIL, ELECTRICAL & LAN WAREHOUSE DEPOK",
    description: "Integrated civil structural construction, customized power distribution panels, and structured network cabling for a modern logistics facility.",
    details: [
      { h3: "DEPOK, WEST JAVA", p: "Project Location" },
      { h3: "COMPLETED", p: "Project Status" },
      { h3: "WAREHOUSE & INDUSTRIAL", p: "Project Category" }
    ],
    subProjects: [
      { imageUrl: "/projects/Civil, electrical, LAN cabling warehouse (Depok)/1.jpg", location: "Exterior View", flag: "🏢", stats: "Main Structure & Façade", themeColor: "215 90% 35%", href: "#" },
      { imageUrl: "/projects/Civil, electrical, LAN cabling warehouse (Depok)/2.jpg", location: "Electrical Systems", flag: "⚡", stats: "Custom Panel Board Panel", themeColor: "220 80% 30%", href: "#" },
      { imageUrl: "/projects/Civil, electrical, LAN cabling warehouse (Depok)/3.jpg", location: "LAN Infrastructure", flag: "🌐", stats: "Structured Cable Management", themeColor: "200 85% 30%", href: "#" }
    ]
  },
  {
    bgImage: "/projects/Co-Working space SMUN 08 (Alumni)/1.jpg",
    headline: "CO-WORKING SPACE SMUN 08 ALUMNI",
    description: "An elegant, collaborative environment designed for community gatherings and work-sharing hubs with modern interior accents.",
    details: [
      { h3: "JAKARTA", p: "Project Location" },
      { h3: "COMPLETED", p: "Project Status" },
      { h3: "RENOVATION & COMMERCIAL", p: "Project Category" }
    ],
    subProjects: [
      { imageUrl: "/projects/Co-Working space SMUN 08 (Alumni)/1.jpg", location: "Lounge Area", flag: "🛋️", stats: "Premium Collaborative Seating", themeColor: "42 75% 32%", href: "#" },
      { imageUrl: "/projects/Co-Working space SMUN 08 (Alumni)/2.jpg", location: "Meeting Rooms", flag: "🤝", stats: "Acoustic Separation & Boards", themeColor: "170 65% 28%", href: "#" },
      { imageUrl: "/projects/Co-Working space SMUN 08 (Alumni)/3.jpg", location: "Pantry & Cafeteria", flag: "☕", stats: "Custom Countertops & Cabinetry", themeColor: "215 80% 30%", href: "#" }
    ]
  },
  {
    bgImage: "/projects/Fit Out CSUL Office, TMT Building/1.jpg",
    headline: "FIT OUT CSUL OFFICE – TMT BUILDING",
    description: "Comprehensive executive office fit-out including custom acoustic partitions, decorative lighting, and ergonomic workstation setups.",
    details: [
      { h3: "TMT BUILDING, JAKARTA", p: "Project Location" },
      { h3: "COMPLETED", p: "Project Status" },
      { h3: "OFFICE FIT-OUT", p: "Project Category" }
    ],
    subProjects: [
      { imageUrl: "/projects/Fit Out CSUL Office, TMT Building/1.jpg", location: "Main Reception", flag: "🏢", stats: "Premium Brand Wall Lobby", themeColor: "215 90% 35%", href: "#" },
      { imageUrl: "/projects/Fit Out CSUL Office, TMT Building/2.jpg", location: "Workstation Zone", flag: "🖥️", stats: "Open-Plan Setup & Cabling", themeColor: "220 80% 30%", href: "#" },
      { imageUrl: "/projects/Fit Out CSUL Office, TMT Building/3.jpg", location: "Executive Lounge", flag: "💼", stats: "High-End Corporate Comfort", themeColor: "200 85% 30%", href: "#" }
    ]
  },
  {
    bgImage: "/projects/Fit Out Customer Service (Jogjakarta)/1.jpg",
    headline: "FIT OUT CUSTOMER SERVICE CENTER YOGYAKARTA",
    description: "Ergonomically optimized service center space ensuring high efficiency for customer support representatives.",
    details: [
      { h3: "YOGYAKARTA", p: "Project Location" },
      { h3: "COMPLETED", p: "Project Status" },
      { h3: "OFFICE FIT-OUT", p: "Project Category" }
    ],
    subProjects: [
      { imageUrl: "/projects/Fit Out Customer Service (Jogjakarta)/1.jpg", location: "Service Desk Lobby", flag: "🛋️", stats: "Optimized Desk Routing Layout", themeColor: "185 70% 28%", href: "#" },
      { imageUrl: "/projects/Fit Out Customer Service (Jogjakarta)/2.jpg", location: "Staff Breakout Area", flag: "☕", stats: "Restful Lounge and Pantry", themeColor: "354 75% 38%", href: "#" },
      { imageUrl: "/projects/Fit Out Customer Service (Jogjakarta)/3.jpg", location: "Backoffice Setup", flag: "🖥️", stats: "Structured Cabling & Power Points", themeColor: "42 80% 32%", href: "#" }
    ]
  },
  {
    bgImage: "/projects/Fit Out Epiroc Office (Jakarta)/1.jpg",
    headline: "FIT OUT EPIROC OFFICE JAKARTA",
    description: "Modern, sustainable corporate headquarters fit-out with customized acoustics and smart climate automation systems.",
    details: [
      { h3: "JAKARTA", p: "Project Location" },
      { h3: "COMPLETED", p: "Project Status" },
      { h3: "OFFICE FIT-OUT", p: "Project Category" }
    ],
    subProjects: [
      { imageUrl: "/projects/Fit Out Epiroc Office (Jakarta)/1.jpg", location: "Boardroom Suite", flag: "🏢", stats: "Glass Acoustic Wall Panels", themeColor: "170 70% 28%", href: "#" },
      { imageUrl: "/projects/Fit Out Epiroc Office (Jakarta)/2.jpg", location: "Collaboration Zone", flag: "🤝", stats: "Agile Workspace Workbenches", themeColor: "230 65% 32%", href: "#" },
      { imageUrl: "/projects/Fit Out Epiroc Office (Jakarta)/3.jpg", location: "Main Hallway", flag: "🎨", stats: "Corporate Branding Wall Detail", themeColor: "355 80% 38%", href: "#" }
    ]
  },
  {
    bgImage: "/projects/Fit Out Interior (Hyundai BSD)/1.jpg",
    headline: "FIT OUT INTERIOR HYUNDAI BSD SHOWROOM",
    description: "Premium automotive retail space built with clean aesthetics, high-gloss details, and modern gallery lighting systems.",
    details: [
      { h3: "BSD, TANGERANG", p: "Project Location" },
      { h3: "COMPLETED", p: "Project Status" },
      { h3: "OFFICE FIT-OUT", p: "Project Category" }
    ],
    subProjects: [
      { imageUrl: "/projects/Fit Out Interior (Hyundai BSD)/1.jpg", location: "Main Showroom", flag: "🚗", stats: "High-Gloss Floor & Spotlights", themeColor: "42 75% 32%", href: "#" },
      { imageUrl: "/projects/Fit Out Interior (Hyundai BSD)/2.jpg", location: "Consultation Area", flag: "💼", stats: "Glass Partitions & Desk Units", themeColor: "170 65% 28%", href: "#" },
      { imageUrl: "/projects/Fit Out Interior (Hyundai BSD)/3.jpg", location: "Delivery Lounge", flag: "✨", stats: "Exclusive Handover Lounge Bay", themeColor: "215 80% 30%", href: "#" }
    ]
  },
  {
    bgImage: "/projects/Fit Out Interior Restaurant (Cibubur)/1.jpg",
    headline: "FIT OUT INTERIOR RESTAURANT CIBUBUR",
    description: "Cozy and ambient dining environment integrating custom timber paneling, warm task lighting, and robust industrial kitchen zones.",
    details: [
      { h3: "CIBUBUR, EAST JAKARTA", p: "Project Location" },
      { h3: "COMPLETED", p: "Project Status" },
      { h3: "RENOVATION & COMMERCIAL", p: "Project Category" }
    ],
    subProjects: [
      { imageUrl: "/projects/Fit Out Interior Restaurant (Cibubur)/1.jpg", location: "Dining Floor", flag: "🍽️", stats: "Bespoke Booths & Timber Panels", themeColor: "215 90% 35%", href: "#" },
      { imageUrl: "/projects/Fit Out Interior Restaurant (Cibubur)/2.jpg", location: "Bar Counter", flag: "🍹", stats: "Polished Stone Countertop Top", themeColor: "220 80% 30%", href: "#" },
      { imageUrl: "/projects/Fit Out Interior Restaurant (Cibubur)/3.jpg", location: "Kitchen & HVAC", flag: "🔥", stats: "Commercial Ventilation System", themeColor: "200 85% 30%", href: "#" }
    ]
  },
  {
    bgImage: "/projects/Fit out CS Office Bukalapak (Jogjakarta)/1.jpg",
    headline: "FIT OUT CS OFFICE BUKALAPAK YOGYAKARTA",
    description: "Highly energetic customer service hub styled with Bukalapak's signature colors, modular desks, and high-speed LAN.",
    details: [
      { h3: "YOGYAKARTA", p: "Project Location" },
      { h3: "COMPLETED", p: "Project Status" },
      { h3: "OFFICE FIT-OUT", p: "Project Category" }
    ],
    subProjects: [
      { imageUrl: "/projects/Fit out CS Office Bukalapak (Jogjakarta)/1.jpg", location: "Main Working Bay", flag: "🏢", stats: "Modular Workstations & Wiring", themeColor: "185 70% 28%", href: "#" },
      { imageUrl: "/projects/Fit out CS Office Bukalapak (Jogjakarta)/2.jpg", location: "Supervisor Cabins", flag: "🖥️", stats: "Glass acoustic cabins", themeColor: "354 75% 38%", href: "#" },
      { imageUrl: "/projects/Fit out CS Office Bukalapak (Jogjakarta)/3.jpg", location: "Server & Rack Room", flag: "⚡", stats: "Structured Cabling & cooling", themeColor: "42 80% 32%", href: "#" }
    ]
  },
  {
    bgImage: "/projects/Fit out CS Office Tokopedia (Jogjakarta)/1.jpg",
    headline: "FIT OUT CS OFFICE TOKOPEDIA YOGYAKARTA",
    description: "Modern operations office showcasing vibrant design, open-ceiling design layouts, and multiple breakout lounges.",
    details: [
      { h3: "YOGYAKARTA", p: "Project Location" },
      { h3: "COMPLETED", p: "Project Status" },
      { h3: "OFFICE FIT-OUT", p: "Project Category" }
    ],
    subProjects: [
      { imageUrl: "/projects/Fit out CS Office Tokopedia (Jogjakarta)/1.jpg", location: "Creative Workspace", flag: "💼", stats: "Collaborative Bench Systems", themeColor: "170 70% 28%", href: "#" },
      { imageUrl: "/projects/Fit out CS Office Tokopedia (Jogjakarta)/2.jpg", location: "Breakout Arena", flag: "🎮", stats: "Fun Activities & Beanbags Area", themeColor: "230 65% 32%", href: "#" },
      { imageUrl: "/projects/Fit out CS Office Tokopedia (Jogjakarta)/3.jpg", location: "Conference Room", flag: "📊", stats: "Smart Display & Audio Panels", themeColor: "355 80% 38%", href: "#" }
    ]
  },
  {
    bgImage: "/projects/Instalasi AC Office (Balikpapan)/1.jpg",
    headline: "AC OFFICE SYSTEM INSTALATION BALIKPAPAN",
    description: "Professional grade central air conditioning system design, ducting installation, and testing for multi-floor facility.",
    details: [
      { h3: "BALIKPAPAN", p: "Project Location" },
      { h3: "COMPLETED", p: "Project Status" },
      { h3: "MEP & ELECTRICAL", p: "Project Category" }
    ],
    subProjects: [
      { imageUrl: "/projects/Instalasi AC Office (Balikpapan)/1.jpg", location: "Chiller / Compressor Unit", flag: "❄️", stats: "Outdoor Compressor Platform", themeColor: "42 75% 32%", href: "#" },
      { imageUrl: "/projects/Instalasi AC Office (Balikpapan)/2.jpg", location: "Main Ductwork Routing", flag: "🔧", stats: "Insulated Air Distribution Ducts", themeColor: "170 65% 28%", href: "#" },
      { imageUrl: "/projects/Instalasi AC Office (Balikpapan)/3.jpg", location: "Diffuser System Test", flag: "🌬️", stats: "Integrated Ceiling Air flow test", themeColor: "215 80% 30%", href: "#" }
    ]
  },
  {
    bgImage: "/projects/Instalasi Hydrant (Pekanbaru)/1.jpg",
    headline: "FIRE HYDRANT SYSTEM INSTALLATION PEKANBARU",
    description: "Engineered safety infrastructure featuring heavy-duty hydrant pipes, pumps, storage supply, and alarm hookups.",
    details: [
      { h3: "PEKANBARU, RIAU", p: "Project Location" },
      { h3: "COMPLETED", p: "Project Status" },
      { h3: "MEP & ELECTRICAL", p: "Project Category" }
    ],
    subProjects: [
      { imageUrl: "/projects/Instalasi Hydrant (Pekanbaru)/1.jpg", location: "Pump Station Hub", flag: "🔥", stats: "Electric & Diesel Fire Pumps", themeColor: "215 90% 35%", href: "#" },
      { imageUrl: "/projects/Instalasi Hydrant (Pekanbaru)/2.jpg", location: "Hydrant Piping Loop", flag: "🔴", stats: "High-Pressure Welded Red Pipes", themeColor: "220 80% 30%", href: "#" },
      { imageUrl: "/projects/Instalasi Hydrant (Pekanbaru)/3.jpg", location: "Outdoor Hydrant Box", flag: "🚒", stats: "Completed Pillar & Hose Station", themeColor: "200 85% 30%", href: "#" }
    ]
  },
  {
    bgImage: "/projects/Instalasi panel & genset Bukalapak Office (Jogjakarta)/1.jpg",
    headline: "PANEL & GENSET INSTALLATION YOGYAKARTA",
    description: "Backup power system integration comprising sound-insulated diesel generators and automatic transfer switches.",
    details: [
      { h3: "YOGYAKARTA", p: "Project Location" },
      { h3: "COMPLETED", p: "Project Status" },
      { h3: "MEP & ELECTRICAL", p: "Project Category" }
    ],
    subProjects: [
      { imageUrl: "/projects/Instalasi panel & genset Bukalapak Office (Jogjakarta)/1.jpg", location: "Backup Generator Bay", flag: "⚡", stats: "Soundproof Canopy Genset Unit", themeColor: "185 70% 28%", href: "#" },
      { imageUrl: "/projects/Instalasi panel & genset Bukalapak Office (Jogjakarta)/2.jpg", location: "Distribution Panels", flag: "🔌", stats: "ATS/AMF Control System Panel", themeColor: "354 75% 38%", href: "#" },
      { imageUrl: "/projects/Instalasi panel & genset Bukalapak Office (Jogjakarta)/3.jpg", location: "Earthing System Ground", flag: "🌱", stats: "Dedicated Grounding Rod Arrays", themeColor: "42 80% 32%", href: "#" }
    ]
  },
  {
    bgImage: "/projects/Panel Warehouse dan instalasi tangki solar & oil (Banjarmasin)/1.jpg",
    headline: "PANEL & SOLAR TANK SYSTEM BANJARMASIN",
    description: "Heavy mechanical installations including bulk fuel tanks, oil supply lines, and industrial electrical panels.",
    details: [
      { h3: "BANJARMASIN", p: "Project Location" },
      { h3: "COMPLETED", p: "Project Status" },
      { h3: "WAREHOUSE & INDUSTRIAL", p: "Project Category" }
    ],
    subProjects: [
      { imageUrl: "/projects/Panel Warehouse dan instalasi tangki solar & oil (Banjarmasin)/1.jpg", location: "Solar Tank Installation", flag: "⛽", stats: "Double-Wall Fuel Storage Tank", themeColor: "170 70% 28%", href: "#" },
      { imageUrl: "/projects/Panel Warehouse dan instalasi tangki solar & oil (Banjarmasin)/2.jpg", location: "Oil Pipeline Layout", flag: "🔧", stats: "Leak-Proof Steel Piping Loop", themeColor: "230 65% 32%", href: "#" },
      { imageUrl: "/projects/Panel Warehouse dan instalasi tangki solar & oil (Banjarmasin)/3.jpg", location: "Control Console Panel", flag: "⚡", stats: "Pump Control & Sensor Panel", themeColor: "355 80% 38%", href: "#" }
    ]
  },
  {
    bgImage: "/projects/Renovasi Nusantara Office HILTI/1.jpg",
    headline: "RENOVATION NUSANTARA OFFICE HILTI",
    description: "High-spec renovation for HILTI Nusantara showcasing brand colors, heavy-duty display shelving, and modern workspaces.",
    details: [
      { h3: "JAKARTA", p: "Project Location" },
      { h3: "COMPLETED", p: "Project Status" },
      { h3: "RENOVATION & COMMERCIAL", p: "Project Category" }
    ],
    subProjects: [
      { imageUrl: "/projects/Renovasi Nusantara Office HILTI/1.jpg", location: "Product Showroom", flag: "🔨", stats: "Heavy Display Rack Installations", themeColor: "42 75% 32%", href: "#" },
      { imageUrl: "/projects/Renovasi Nusantara Office HILTI/2.jpg", location: "Open Office Area", flag: "🏢", stats: "Fresh Carpeting & Linear Lights", themeColor: "170 65% 28%", href: "#" },
      { imageUrl: "/projects/Renovasi Nusantara Office HILTI/3.jpg", location: "Reception Desk Lobby", flag: "✨", stats: "Branded Entrance Lobby Signage", themeColor: "215 80% 30%", href: "#" }
    ]
  },
  {
    bgImage: "/projects/Renovasi Rumah Bahari/1.jpg",
    headline: "RESIDENTIAL RENOVATION RUMAH BAHARI",
    description: "Elegant layout transformation of Rumah Bahari private residence, updating facades and improving daylight capture.",
    details: [
      { h3: "JAKARTA", p: "Project Location" },
      { h3: "COMPLETED", p: "Project Status" },
      { h3: "RESIDENTIAL", p: "Project Category" }
    ],
    subProjects: [
      { imageUrl: "/projects/Renovasi Rumah Bahari/1.jpg", location: "Front Facade", flag: "🏡", stats: "Modern Minimalist Outer Wall", themeColor: "215 90% 35%", href: "#" },
      { imageUrl: "/projects/Renovasi Rumah Bahari/2.jpg", location: "Living Lounge", flag: "🛋️", stats: "Polished Granite Floors & Gyp", themeColor: "220 80% 30%", href: "#" },
      { imageUrl: "/projects/Renovasi Rumah Bahari/3.jpg", location: "Rear Terrace Patio", flag: "🌿", stats: "Timber Decking & Garden Wall", themeColor: "200 85% 30%", href: "#" }
    ]
  },
  {
    bgImage: "/projects/Renovasi Rumah Cibubur Country/1.jpg",
    headline: "RESIDENTIAL RENOVATION CIBUBUR COUNTRY",
    description: "Modern villa restoration featuring updated ceiling trusses, customized dry kitchen units, and spacious dining area layouts.",
    details: [
      { h3: "CIBUBUR, WEST JAVA", p: "Project Location" },
      { h3: "COMPLETED", p: "Project Status" },
      { h3: "RESIDENTIAL", p: "Project Category" }
    ],
    subProjects: [
      { imageUrl: "/projects/Renovasi Rumah Cibubur Country/1.jpg", location: "Entrance & Portico", flag: "🏡", stats: "Custom Door & Canopy Frame", themeColor: "185 70% 28%", href: "#" },
      { imageUrl: "/projects/Renovasi Rumah Cibubur Country/2.jpg", location: "Kitchen & Cabinetry", flag: "🍳", stats: "Modern Cabinetry & Appliances", themeColor: "354 75% 38%", href: "#" },
      { imageUrl: "/projects/Renovasi Rumah Cibubur Country/3.jpg", location: "Upper Floor Hallway", flag: "🪜", stats: "Steel Balustrade & Hardwood Floor", themeColor: "42 80% 32%", href: "#" }
    ]
  },
  {
    bgImage: "/projects/Renovasi Rumah Penrose Bekasi/1.jpg",
    headline: "RESIDENTIAL RENOVATION PENROSE BEKASI",
    description: "Contemporary two-story house upgrade enhancing structure stability, custom staircase, and spatial flow.",
    details: [
      { h3: "BEKASI, WEST JAVA", p: "Project Location" },
      { h3: "COMPLETED", p: "Project Status" },
      { h3: "RESIDENTIAL", p: "Project Category" }
    ],
    subProjects: [
      { imageUrl: "/projects/Renovasi Rumah Penrose Bekasi/1.jpg", location: "Outer Facade", flag: "🏡", stats: "Monochrome Textures & Lighting", themeColor: "170 70% 28%", href: "#" },
      { imageUrl: "/projects/Renovasi Rumah Penrose Bekasi/2.jpg", location: "Living Area Remodel", flag: "🛋️", stats: "Open concept layout construction", themeColor: "230 65% 32%", href: "#" },
      { imageUrl: "/projects/Renovasi Rumah Penrose Bekasi/3.jpg", location: "Bathroom Upgrades", flag: "🚿", stats: "Premium Sanitaryware & Tiling", themeColor: "355 80% 38%", href: "#" }
    ]
  },
  {
    bgImage: "/projects/Renovasi Warehouse (Bekasi)/1.jpg",
    headline: "RENOVASI WAREHOUSE INDUSTRIAL BEKASI",
    description: "Industrial warehouse upgrade project covering structural steel truss strengthening and concrete floor floor hardening.",
    details: [
      { h3: "BEKASI, WEST JAVA", p: "Project Location" },
      { h3: "COMPLETED", p: "Project Status" },
      { h3: "WAREHOUSE & INDUSTRIAL", p: "Project Category" }
    ],
    subProjects: [
      { imageUrl: "/projects/Renovasi Warehouse (Bekasi)/1.jpg", location: "Main Storage Hall", flag: "🏭", stats: "Reinforced Concrete Floor Slab", themeColor: "42 75% 32%", href: "#" },
      { imageUrl: "/projects/Renovasi Warehouse (Bekasi)/2.jpg", location: "Steel Truss Framing", flag: "🏗️", stats: "Structural Steel Welding Works", themeColor: "170 65% 28%", href: "#" },
      { imageUrl: "/projects/Renovasi Warehouse (Bekasi)/3.jpg", location: "Loading Dock Gates", flag: "🚛", stats: "Heavy Duty Roller Shutter Gate", themeColor: "215 80% 30%", href: "#" }
    ]
  },
  {
    bgImage: "/projects/Renovasi Workshop TUE (Balikpapan)/1.jpg",
    headline: "RENOVATION WORKSHOP TUE BALIKPAPAN",
    description: "Comprehensive refurbishment of workshop space including heavy equipment bays, wiring systems, and safety corridors.",
    details: [
      { h3: "BALIKPAPAN", p: "Project Location" },
      { h3: "COMPLETED", p: "Project Status" },
      { h3: "RENOVATION & COMMERCIAL", p: "Project Category" }
    ],
    subProjects: [
      { imageUrl: "/projects/Renovasi Workshop TUE (Balikpapan)/1.jpg", location: "Heavy Machine Bay", flag: "🔧", stats: "Reinforced Loading Platforms", themeColor: "215 90% 35%", href: "#" },
      { imageUrl: "/projects/Renovasi Workshop TUE (Balikpapan)/2.jpg", location: "Safety Corridors", flag: "🦺", stats: "High-Visibility Safety Floor Line", themeColor: "220 80% 30%", href: "#" },
      { imageUrl: "/projects/Renovasi Workshop TUE (Balikpapan)/3.jpg", location: "Office Mezzanine", flag: "🏢", stats: "Upper Level Control Room Unit", themeColor: "200 85% 30%", href: "#" }
    ]
  },
  {
    bgImage: "/projects/Renovasi kantor AMAR BANK (Wallpaper & Diffuser)/1.jpg",
    headline: "RENOVATION AMAR BANK HEAD OFFICE",
    description: "Premium wallpaper design integration, diffuser setups, and lighting layouts to build a professional banking office environment.",
    details: [
      { h3: "JAKARTA", p: "Project Location" },
      { h3: "COMPLETED", p: "Project Status" },
      { h3: "RENOVATION & COMMERCIAL", p: "Project Category" }
    ],
    subProjects: [
      { imageUrl: "/projects/Renovasi kantor AMAR BANK (Wallpaper & Diffuser)/1.jpg", location: "Reception Lobby", flag: "🏦", stats: "Premium Wallpaper & Lighting", themeColor: "185 70% 28%", href: "#" },
      { imageUrl: "/projects/Renovasi kantor AMAR BANK (Wallpaper & Diffuser)/2.jpg", location: "Acoustic Wall Panels", flag: "🔊", stats: "Sound Diffuser Installations", themeColor: "354 75% 38%", href: "#" },
      { imageUrl: "/projects/Renovasi kantor AMAR BANK (Wallpaper & Diffuser)/3.jpg", location: "Executive Chamber", flag: "💼", stats: "Polished Wood Wall Veneer Panels", themeColor: "42 80% 32%", href: "#" }
    ]
  }
];




export default function ProjectsPage({ 
  onBackToHome, 
  openModal, 
  currentNav,
  setCurrentNav,
  setAboutActiveTab
}: ProjectsPageProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const [isMobileAboutOpen, setIsMobileAboutOpen] = useState(false);

  const currentProject = heroProjects[activeProjectIndex];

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
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'INPUT' || (e.target as HTMLElement).tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveProjectIndex(prev => Math.max(0, prev - 1));
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveProjectIndex(prev => Math.min(heroProjects.length - 1, prev + 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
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
        scrollToTop();
        setIsMobileMenuOpen(false);
      }, 
      active: true 
    },
    { label: 'Contact', action: () => openModal('contact') },
  ];

  return (
    <div className="min-h-screen bg-black text-white relative font-sans overflow-x-hidden select-none">
      
      {/* ==================== SECTION 1 (HERO SECTION) ==================== */}
      <section className="relative min-h-screen flex flex-col justify-between z-10">
        
        {/* Background image & dark overlays */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none -z-10">
          <motion.img 
            key={activeProjectIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.35 }}
            transition={{ duration: 0.8 }}
            src={currentProject.bgImage} 
            alt="Project background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/65" />
          {/* Subtle blue/red atmosphere glows */}
          <div className="absolute top-1/4 left-10 w-[400px] h-[400px] bg-[#0156C5]/5 rounded-full blur-[150px]" />
          <div className="absolute bottom-1/4 right-10 w-[400px] h-[400px] bg-[#FF1E27]/5 rounded-full blur-[150px]" />
        </div>

        {/* Header Navbar */}
        <header 
          className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
            isScrolled 
              ? 'bg-black/90 border-b border-white/5 py-4' 
              : 'bg-transparent py-6 md:py-8'
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 md:px-16 flex items-center justify-between">
            
            {/* Logo */}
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
                                    setCurrentNav('faq');
                                    scrollToTop();
                                  } else {
                                    if (setAboutActiveTab) setAboutActiveTab(subItem.id as any);
                                    openModal('about');
                                  }
                                  setIsAboutDropdownOpen(false);
                                }}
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

            {/* CTA Button Placeholder */}
            <div className="hidden lg:block w-[142px] invisible shrink-0"></div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="block lg:hidden p-1.5 rounded bg-neutral-950 border border-neutral-900 text-gray-400 hover:text-white transition-all"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </header>

        {/* Mobile menu drawer */}
        {isMobileMenuOpen && (
          <>
            <div 
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/90 z-45 backdrop-blur-sm lg:hidden"
            />
            <div className="fixed top-0 right-0 bottom-0 w-4/5 max-w-[340px] bg-neutral-950 border-l border-neutral-900 p-6 pt-24 z-46 flex flex-col justify-between lg:hidden">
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
                                    setCurrentNav('faq');
                                    scrollToTop();
                                  } else {
                                    if (setAboutActiveTab) setAboutActiveTab(subItem.id as any);
                                    openModal('about');
                                  }
                                  setIsMobileMenuOpen(false);
                                }}
                                className="w-full text-left text-sm text-gray-400 hover:text-white transition-colors py-1 cursor-pointer font-sans font-semibold tracking-wide bg-transparent border-none"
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
              <div className="border-t border-neutral-900 pt-6">
                <button
                  onClick={() => openModal('quote')}
                  className="w-full clip-chamfer bg-[#0156C5] text-white font-bold text-xs tracking-wider uppercase py-4 flex items-center justify-center gap-2"
                >
                  <span>Request Premium Quote</span>
                  <ChevronRight size={14} className="stroke-[3px]" />
                </button>
              </div>
            </div>
          </>
        )}

        {/* Project Navigator — minimal vertical rail */}
        <div className="absolute right-4 md:right-12 top-1/2 -translate-y-1/2 z-25 flex flex-col items-center">
          <button
            onClick={() => setActiveProjectIndex(Math.max(0, activeProjectIndex - 1))}
            disabled={activeProjectIndex === 0}
            className="p-2 text-neutral-500 hover:text-white disabled:text-neutral-800 transition-colors cursor-pointer disabled:cursor-default bg-transparent border-none focus:outline-none"
            aria-label="Previous project"
          >
            <ChevronUp size={14} strokeWidth={2.5} />
          </button>

          <div className="relative w-px h-20 md:h-28 bg-neutral-800/60 my-3">
            <motion.div
              className="absolute left-1/2 -translate-x-1/2 w-[5px] h-[5px] rounded-full bg-[#FF1E27] shadow-[0_0_6px_rgba(255,30,39,0.5)]"
              animate={{
                top: heroProjects.length > 1
                  ? `calc(${(activeProjectIndex / (heroProjects.length - 1)) * 100}% - 2.5px)`
                  : '0%'
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          </div>

          <div className="flex flex-col items-center font-mono select-none my-1">
            <span className="text-white font-bold text-xs md:text-sm tracking-tight tabular-nums leading-none">
              {String(activeProjectIndex + 1).padStart(2, '0')}
            </span>
            <div className="w-2.5 h-px bg-[#FF1E27] my-1.5" />
            <span className="text-neutral-600 text-[9px] md:text-[10px] tabular-nums leading-none">
              {String(heroProjects.length).padStart(2, '0')}
            </span>
          </div>

          <button
            onClick={() => setActiveProjectIndex(Math.min(heroProjects.length - 1, activeProjectIndex + 1))}
            disabled={activeProjectIndex === heroProjects.length - 1}
            className="p-2 text-neutral-500 hover:text-white disabled:text-neutral-800 transition-colors cursor-pointer disabled:cursor-default bg-transparent border-none focus:outline-none mt-2"
            aria-label="Next project"
          >
            <ChevronDown size={14} strokeWidth={2.5} />
          </button>
        </div>

        {/* Section 1 Content (Dynamic Headline, Description, and Details cards) */}
        <div className="max-w-7xl mx-auto px-6 md:px-16 pt-36 pb-16 w-full flex-1 flex flex-col justify-end relative z-10">
          
          {/* Active Project Headline and Description */}
          <motion.div 
            key={activeProjectIndex}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-12 md:mb-16 max-w-4xl text-left"
          >
            <span className="text-[#FF1E27] font-mono text-[10px] md:text-xs font-bold uppercase tracking-[0.25em] block mb-3">
              FEATURED PORTFOLIO / PROJECT {activeProjectIndex + 1 < 10 ? `0${activeProjectIndex + 1}` : activeProjectIndex + 1}
            </span>
            <InteractiveHeading
              text={currentProject.headline}
              as="h1"
              parallaxDirection="right"
              parallaxStrength={15}
              className="font-display text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black uppercase tracking-wide text-white leading-tight mb-4"
            />
            <p className="text-neutral-400 text-xs sm:text-[13px] leading-relaxed max-w-xl font-sans font-medium">
              {currentProject.description}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-t border-neutral-900/60 pt-8">
            
            {/* Project Details block (9 cols on large screen) */}
            <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
              
              {currentProject.details.map((detail, idx) => (
                <div key={idx} className="flex flex-col gap-4 text-left group">
                  <div className="w-10 h-10 relative flex items-center justify-center">
                    {idx === 0 && (
                      <>
                        <div className="absolute inset-0 w-7 h-7 border border-[#FF1E27] rounded-sm transform -translate-x-1.5 -translate-y-1.5 transition-transform duration-500 group-hover:scale-105" />
                        <div className="absolute inset-0 w-7 h-7 border border-white rounded-sm transform translate-x-1.5 translate-y-1.5 transition-transform duration-500 group-hover:scale-105" />
                        <Layers size={14} className="text-white/85" />
                      </>
                    )}
                    {idx === 1 && (
                      <>
                        <div className="absolute inset-0 w-8 h-8 rounded-full border border-neutral-700 flex items-center justify-center">
                          <div className="w-5 h-5 rounded-full border border-[#FF1E27]/40 flex items-center justify-center" />
                        </div>
                        <ShieldCheck size={16} className="text-[#FF1E27] relative z-10" />
                      </>
                    )}
                    {idx === 2 && (
                      <>
                        <div className="absolute inset-0 w-8 h-8 border border-neutral-800 rotate-45 transform" />
                        <Building size={16} className="text-white" />
                      </>
                    )}
                  </div>
                  <div>
                    <h3 className="text-white font-display font-black text-sm uppercase tracking-wider mb-2">
                      {detail.h3}
                    </h3>
                    <p className="text-neutral-400 text-xs md:text-[13px] leading-relaxed font-sans max-w-[220px]">
                      {detail.p}
                    </p>
                  </div>
                </div>
              ))}

            </div>

            {/* Right side aligned "Built on trust" slogan */}
            <div className="lg:col-span-3 flex justify-end">
              <div className="flex items-center gap-4 text-right border-r-2 border-[#FF1E27] pr-4 py-1">
                <div className="font-mono text-[9.5px] font-black uppercase tracking-[0.2em] text-neutral-400 leading-relaxed select-none">
                  BUILT ON TRUST.<br />
                  DELIVERED WITH PRIDE.
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ==================== SECTION 2 (FEATURED PROJECTS GRID) ==================== */}
      <section className="bg-[#050505] border-y border-neutral-900 py-24 md:py-32 relative z-10">
        
        {/* Subtle grid mesh background */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        
        <div className="max-w-7xl mx-auto px-6 md:px-16 relative">
          
          {/* Header Title Section */}
          <div className="text-center mb-16 md:mb-24">
            <span className="text-[#FF1E27] font-mono text-[10px] md:text-xs font-bold uppercase tracking-[0.25em] block mb-3">
              OUR WORK
            </span>
            <InteractiveHeading
              text={"FEATURED PROJECTS"}
              as="h2"
              parallaxDirection="left"
              parallaxStrength={25}
              className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-white inline-block relative pb-4"
            />
          </div>

          {/* 3 Cards Grid - Fully responsive with dynamic photos based on selected project */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {currentProject.subProjects.map((sub, idx) => (
              <motion.div
                key={`${activeProjectIndex}-${idx}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="w-full h-auto"
              >
                <DestinationCard
                  imageUrl={sub.imageUrl}
                  location={sub.location}
                  flag={sub.flag}
                  stats={sub.stats}
                  href={sub.href}
                  themeColor={sub.themeColor}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== SECTION 3 (BOTTOM/VIDEO SECTION) ==================== */}
      <section className="relative min-h-[90vh] flex flex-col justify-center py-24 z-10">
        
        {/* Night cityscape city light background */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none -z-10">
          <img 
            src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1920&q=90" 
            alt="City Skyline Night background"
            className="w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/50" />
          <div className="absolute top-1/2 left-1/3 w-[350px] h-[350px] bg-[#0156C5]/5 rounded-full blur-[140px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-16 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side Headline & text (5 cols) */}
            <div className="lg:col-span-5 text-left">
              <span className="text-[#FF1E27] font-mono text-[10px] md:text-xs font-bold uppercase tracking-[0.25em] block mb-4">
                OUR COMMITMENT
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-black text-white leading-tight uppercase mb-6 tracking-tight relative pb-4">
                BUILD AND<br />
                INSPIRE YOUR<br />
                FUTURE
                <div className="absolute bottom-0 left-0 w-20 h-[3px] bg-[#FF1E27]" />
              </h2>
              <p className="text-neutral-400 text-sm md:text-base leading-relaxed max-w-sm">
                We don't just build structures. We build futures, communities, and a better tomorrow.
              </p>
            </div>

            {/* Right side Video/Play cards (7 cols) */}
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* COMPANY OVERVIEW CARD */}
              <div className="group bg-neutral-950/80 border border-neutral-900 hover:border-[#FF1E27]/30 transition-all duration-500 rounded-sm overflow-hidden flex flex-col justify-between h-[360px] p-6 relative">
                
                {/* Visual schematic with play button */}
                <div className="relative h-40 w-full bg-neutral-900/40 border border-neutral-850/50 rounded-sm flex items-center justify-center overflow-hidden">
                  
                  {/* Grid overlay */}
                  <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1.5px, transparent 1.5px)', backgroundSize: '12px 12px' }} />
                  
                  {/* CAD lines */}
                  <svg className="absolute inset-0 w-full h-full text-neutral-800" viewBox="0 0 100 100" fill="none">
                    <line x1="10" y1="90" x2="90" y2="10" stroke="#FF1E27" strokeWidth="0.75" strokeDasharray="1 1" opacity="0.6" />
                    <line x1="5" y1="50" x2="95" y2="50" stroke="currentColor" strokeWidth="0.25" />
                    <line x1="50" y1="5" x2="50" y2="95" stroke="currentColor" strokeWidth="0.25" />
                    <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="0.25" />
                    <circle cx="50" cy="50" r="20" stroke="currentColor" strokeWidth="0.25" />
                  </svg>

                  {/* Play Button */}
                  <div className="relative z-10 w-12 h-12 rounded-full bg-black/60 border border-white/25 flex items-center justify-center text-white cursor-pointer transition-all duration-300 group-hover:scale-110 group-hover:bg-[#FF1E27] group-hover:border-[#FF1E27] shadow-lg">
                    <Play size={16} fill="currentColor" className="ml-0.5" />
                  </div>
                </div>

                <div className="flex flex-col justify-end pt-4 flex-1">
                  <div className="w-6 h-[1.5px] bg-[#FF1E27] mb-3" />
                  <h4 className="text-white font-display font-black text-sm uppercase tracking-wider mb-2">
                    COMPANY OVERVIEW
                  </h4>
                  <p className="text-neutral-400 text-xs md:text-[13px] leading-relaxed max-w-[240px]">
                    Discover who we are and how we build with purpose.
                  </p>
                  <div className="mt-4 flex items-center justify-start text-neutral-500 group-hover:text-white transition-colors duration-300">
                    <ArrowRight size={14} className="transform group-hover:translate-x-1.5 transition-transform duration-300" />
                  </div>
                </div>
              </div>

              {/* PROJECT SHOWCASE CARD */}
              <div className="group bg-neutral-950/80 border border-neutral-900 hover:border-[#FF1E27]/30 transition-all duration-500 rounded-sm overflow-hidden flex flex-col justify-between h-[360px] p-6 relative">
                
                {/* Visual schematic with play button */}
                <div className="relative h-40 w-full bg-neutral-900/40 border border-neutral-850/50 rounded-sm flex items-center justify-center overflow-hidden">
                  
                  {/* Grid overlay */}
                  <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1.5px, transparent 1.5px)', backgroundSize: '12px 12px' }} />
                  
                  {/* CAD lines */}
                  <svg className="absolute inset-0 w-full h-full text-neutral-800" viewBox="0 0 100 100" fill="none">
                    <path d="M 10,80 L 30,50 L 50,70 L 70,40 L 90,80" stroke="#0156C5" strokeWidth="0.75" />
                    <line x1="5" y1="80" x2="95" y2="80" stroke="currentColor" strokeWidth="0.25" />
                    <line x1="30" y1="50" x2="30" y2="80" stroke="currentColor" strokeWidth="0.25" strokeDasharray="2 2" />
                    <line x1="70" y1="40" x2="70" y2="80" stroke="currentColor" strokeWidth="0.25" strokeDasharray="2 2" />
                  </svg>

                  {/* Play Button */}
                  <div className="relative z-10 w-12 h-12 rounded-full bg-black/60 border border-white/25 flex items-center justify-center text-white cursor-pointer transition-all duration-300 group-hover:scale-110 group-hover:bg-[#FF1E27] group-hover:border-[#FF1E27] shadow-lg">
                    <Play size={16} fill="currentColor" className="ml-0.5" />
                  </div>
                </div>

                <div className="flex flex-col justify-end pt-4 flex-1">
                  <div className="w-6 h-[1.5px] bg-[#FF1E27] mb-3" />
                  <h4 className="text-white font-display font-black text-sm uppercase tracking-wider mb-2">
                    PROJECT SHOWCASE
                  </h4>
                  <p className="text-neutral-400 text-xs md:text-[13px] leading-relaxed max-w-[240px]">
                    See our projects come to life through innovation and impact.
                  </p>
                  <div className="mt-4 flex items-center justify-start text-neutral-500 group-hover:text-white transition-colors duration-300">
                    <ArrowRight size={14} className="transform group-hover:translate-x-1.5 transition-transform duration-300" />
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ==================== FOOTER SECTION ==================== */}
      <Footer 
        theme="dark" 
        setCurrentPage={setCurrentNav} 
        openModal={openModal} 
        setAboutActiveTab={setAboutActiveTab} 
        currentPage="projects"
      />

    </div>
  );
}
