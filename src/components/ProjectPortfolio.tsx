import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building, 
  MapPin, 
  Calendar, 
  Maximize2, 
  ChevronRight, 
  ShieldCheck, 
  Hammer 
} from 'lucide-react';
import { Project } from '../types';

export default function ProjectPortfolio() {
  const [filter, setFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 'proj-1',
      title: 'SKYLINE METROPOLIS PLAZA',
      category: 'Commercial',
      location: 'Downtown Core, Sector 4',
      size: '185,000 SQ FT',
      year: '2025',
      description: 'A structural landmark featuring a 42-story high-performance steel framework, custom structural double-skin curtain walls, and state-of-the-art seismic dampeners built for severe weather resiliency.',
      image: 'commercial',
      stats: [
        { label: 'CONTRACT VALUE', value: '$84.5M' },
        { label: 'STEEL TONNAGE', value: '4,200 Tons' },
        { label: 'LEED STATUS', value: 'Platinum Certified' },
        { label: 'CONSTRUCTION PERIOD', value: '22 Months' }
      ]
    },
    {
      id: 'proj-2',
      title: 'THE MERIDIAN COVE ESTATES',
      category: 'Residential',
      location: 'Prestige Cliffs, Coastline Drive',
      size: '34,000 SQ FT',
      year: '2026',
      description: 'A luxury multi-tier private residential compound integrated seamlessly into vertical coastal cliffs. Deployed advanced post-tensioned concrete slabs, deep micro-piling, and bespoke architectural elements.',
      image: 'residential',
      stats: [
        { label: 'COMPLEX UNITS', value: '12 Luxury Villas' },
        { label: 'CONCRETE VOLUME', value: '6,400 CU YD' },
        { label: 'AWARDS', value: 'Global Luxury Design Award' },
        { label: 'CONSTRUCTION PERIOD', value: '16 Months' }
      ]
    },
    {
      id: 'proj-3',
      title: 'NEXUS AUTOMATED LOGISTICS HUB',
      category: 'Industrial',
      location: 'Westside Logistics Park, Gate 9',
      size: '420,000 SQ FT',
      year: '2024',
      description: 'A highly advanced distribution warehouse featuring dynamic 40-foot clear heights, precision-leveled high-tolerance concrete slabs, automated overhead sortation support lines, and self-sustaining thermal grids.',
      image: 'industrial',
      stats: [
        { label: 'CONTRACT VALUE', value: '$41.2M' },
        { label: 'CLEAR HEIGHT', value: '40 Feet' },
        { label: 'SOLAR PANEL FIELD', value: '12,000 Units' },
        { label: 'CONSTRUCTION PERIOD', value: '11 Months' }
      ]
    },
    {
      id: 'proj-4',
      title: 'TRANSLINK OVERPASS SUSPENSION BRIDGE',
      category: 'Infrastructure',
      location: 'Canyon Gorge Expressway',
      size: '2,400 LF spans',
      year: '2025',
      description: 'A multi-highway civil suspension bridge featuring double-helix high-tension steel stay cables, precision slip-formed concrete columns, and comprehensive smart sensor arrays for structural fatigue tracking.',
      image: 'infrastructure',
      stats: [
        { label: 'SUSPENSION SPAN', value: '2,400 Linear Ft' },
        { label: 'STAY CABLES', value: '144 High-Strength' },
        { label: 'DAILY VEHICLE CAPACITY', value: '95,000 units' },
        { label: 'CONSTRUCTION PERIOD', value: '28 Months' }
      ]
    }
  ];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  // Return custom schematic/blueprint visual relative to category
  const renderProjectBlueprint = (type: string) => {
    switch (type) {
      case 'Commercial':
        return (
          <div className="absolute inset-0 bg-[#001B3A] overflow-hidden flex items-center justify-center border border-blue-900/40">
            {/* Grid */}
            <div className="absolute inset-0 opacity-15" style={{ backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
            {/* CAD Schematic */}
            <svg className="w-4/5 h-4/5 text-blue-400/40 font-mono" viewBox="0 0 100 100" fill="none">
              <line x1="10" y1="90" x2="90" y2="90" stroke="currentColor" strokeWidth="0.5" />
              <line x1="50" y1="10" x2="50" y2="90" stroke="currentColor" strokeWidth="0.25" strokeDasharray="2 2" />
              <rect x="30" y="20" width="40" height="70" stroke="currentColor" strokeWidth="0.75" />
              <line x1="30" y1="35" x2="70" y2="35" stroke="currentColor" strokeWidth="0.5" />
              <line x1="30" y1="50" x2="70" y2="50" stroke="currentColor" strokeWidth="0.5" />
              <line x1="30" y1="65" x2="70" y2="65" stroke="currentColor" strokeWidth="0.5" />
              <line x1="30" y1="80" x2="70" y2="80" stroke="currentColor" strokeWidth="0.5" />
              <line x1="40" y1="20" x2="40" y2="90" stroke="currentColor" strokeWidth="0.25" />
              <line x1="60" y1="20" x2="60" y2="90" stroke="currentColor" strokeWidth="0.25" />
              <text x="12" y="25" className="text-[4px]" fill="currentColor">H: 42 STORIES</text>
              <text x="12" y="32" className="text-[4px]" fill="currentColor">W: 185,000 SQFT</text>
              <circle cx="50" cy="5" r="2" stroke="currentColor" strokeWidth="0.5" />
            </svg>
          </div>
        );
      case 'Residential':
        return (
          <div className="absolute inset-0 bg-[#2C0B0E] overflow-hidden flex items-center justify-center border border-red-900/40">
            {/* Grid */}
            <div className="absolute inset-0 opacity-15" style={{ backgroundImage: 'radial-gradient(#ef4444 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
            {/* CAD Schematic */}
            <svg className="w-4/5 h-4/5 text-red-400/40 font-mono" viewBox="0 0 100 100" fill="none">
              <line x1="10" y1="80" x2="90" y2="80" stroke="currentColor" strokeWidth="0.5" />
              <path d="M20 80 L20 50 L50 30 L80 50 L80 80 Z" stroke="currentColor" strokeWidth="0.75" />
              <rect x="35" y="55" width="12" height="25" stroke="currentColor" strokeWidth="0.5" />
              <rect x="55" y="55" width="15" height="15" stroke="currentColor" strokeWidth="0.5" />
              <line x1="20" y1="50" x2="80" y2="50" stroke="currentColor" strokeWidth="0.5" />
              <text x="12" y="25" className="text-[4px]" fill="currentColor">RESIDENTIAL STRUCT</text>
              <text x="12" y="32" className="text-[4px]" fill="currentColor">SPAN: 34,000 SQFT</text>
            </svg>
          </div>
        );
      case 'Industrial':
        return (
          <div className="absolute inset-0 bg-[#062615] overflow-hidden flex items-center justify-center border border-emerald-900/40">
            {/* Grid */}
            <div className="absolute inset-0 opacity-15" style={{ backgroundImage: 'radial-gradient(#10b981 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
            {/* CAD Schematic */}
            <svg className="w-4/5 h-4/5 text-emerald-400/40 font-mono" viewBox="0 0 100 100" fill="none">
              <line x1="10" y1="80" x2="90" y2="80" stroke="currentColor" strokeWidth="0.5" />
              <path d="M15 80 L15 50 L35 40 L55 50 L75 40 L85 45 L85 80 Z" stroke="currentColor" strokeWidth="0.75" />
              <rect x="25" y="60" width="15" height="20" stroke="currentColor" strokeWidth="0.5" />
              <rect x="45" y="60" width="15" height="20" stroke="currentColor" strokeWidth="0.5" />
              <circle cx="75" cy="65" r="4" stroke="currentColor" strokeWidth="0.5" />
              <text x="12" y="25" className="text-[4px]" fill="currentColor">IND_HUB // AUTO</text>
              <text x="12" y="32" className="text-[4px]" fill="currentColor">HEIGHT: 40FT CLEAR</text>
            </svg>
          </div>
        );
      case 'Infrastructure':
      default:
        return (
          <div className="absolute inset-0 bg-[#2E1E00] overflow-hidden flex items-center justify-center border border-amber-900/40">
            {/* Grid */}
            <div className="absolute inset-0 opacity-15" style={{ backgroundImage: 'radial-gradient(#f59e0b 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
            {/* CAD Schematic */}
            <svg className="w-4/5 h-4/5 text-amber-400/40 font-mono" viewBox="0 0 100 100" fill="none">
              <line x1="10" y1="75" x2="90" y2="75" stroke="currentColor" strokeWidth="0.5" />
              <path d="M15 75 Q 50 35 85 75" stroke="currentColor" strokeWidth="0.75" />
              <line x1="15" y1="75" x2="15" y2="50" stroke="currentColor" strokeWidth="0.5" />
              <line x1="85" y1="75" x2="85" y2="50" stroke="currentColor" strokeWidth="0.5" />
              <line x1="30" y1="75" x2="30" y2="52" stroke="currentColor" strokeWidth="0.25" strokeDasharray="1 1" />
              <line x1="50" y1="75" x2="50" y2="45" stroke="currentColor" strokeWidth="0.25" strokeDasharray="1 1" />
              <line x1="70" y1="75" x2="70" y2="52" stroke="currentColor" strokeWidth="0.25" strokeDasharray="1 1" />
              <text x="12" y="25" className="text-[4px]" fill="currentColor">CIVIL_STRUCT_SPAN</text>
              <text x="12" y="32" className="text-[4px]" fill="currentColor">L: 2,400 LIN FT</text>
            </svg>
          </div>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Filters Toolbar */}
      <div className="flex flex-wrap items-center justify-center gap-2 border-b border-neutral-900 pb-5">
        {['All', 'Commercial', 'Residential', 'Industrial', 'Infrastructure'].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 text-xs font-bold uppercase transition-all clip-chamfer-sm border cursor-pointer ${
              filter === cat
                ? 'bg-[#0156C5] border-[#0156C5] text-white shadow-lg shadow-blue-900/15'
                : 'bg-neutral-950 border-neutral-850 text-gray-400 hover:text-white hover:border-neutral-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="group relative bg-neutral-950 border border-neutral-850 hover:border-neutral-700 transition-all cursor-pointer rounded-lg overflow-hidden flex flex-col justify-between h-[340px]"
          >
            {/* Visual Header / Blueprint background */}
            <div className="relative h-[200px] w-full overflow-hidden">
              {renderProjectBlueprint(project.category)}
              
              {/* Overlay details */}
              <div className="absolute top-4 left-4 bg-black/75 backdrop-blur-md px-2.5 py-1 text-[9px] font-mono font-bold tracking-wider uppercase text-[#0156C5] border border-neutral-800">
                {project.category}
              </div>

              <div className="absolute top-4 right-4 bg-black/75 backdrop-blur-md px-2 py-1 text-[9px] font-mono text-gray-400 border border-neutral-800">
                FY-{project.year}
              </div>

              {/* Action indicator */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="flex items-center gap-2 bg-[#0156C5] text-white text-xs font-bold uppercase px-4 py-2.5 clip-chamfer shadow-lg">
                  <span>View Structural Blueprint</span>
                  <Maximize2 size={12} />
                </div>
              </div>
            </div>

            {/* Bottom Content Area */}
            <div className="p-5 flex-1 flex flex-col justify-between bg-neutral-950 border-t border-neutral-900">
              <div>
                <h4 className="font-display font-extrabold text-white text-sm md:text-base uppercase tracking-tight group-hover:text-[#017CFF] transition-colors line-clamp-1">
                  {project.title}
                </h4>
                <div className="flex items-center text-xs text-gray-400 mt-1.5 gap-1">
                  <MapPin size={12} className="text-gray-500" />
                  <span className="line-clamp-1">{project.location}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between border-t border-neutral-900 pt-3 mt-3 text-xs">
                <span className="text-gray-500 font-mono">SCALE: <span className="text-white font-medium">{project.size}</span></span>
                <span className="text-[#0156C5] font-bold uppercase tracking-wider text-[10px] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Specifications <ChevronRight size={12} />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Slide-out details drawer / modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-neutral-950 border border-[#0156C5]/30 text-white rounded-lg overflow-hidden flex flex-col shadow-2xl z-10"
            >
              {/* TOP ACCENT LINE */}
              <div className="h-1 w-full bg-[#0156C5]" />

              {/* BLUEPRINT MINI HEADER */}
              <div className="relative h-[220px] w-full border-b border-neutral-900">
                {renderProjectBlueprint(selectedProject.category)}
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end bg-black/80 backdrop-blur-md p-4 rounded border border-neutral-800">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#0156C5] uppercase block">{selectedProject.category} DEVELOPMENT</span>
                    <h3 className="font-display font-black text-white text-base md:text-lg uppercase tracking-tight mt-1">
                      {selectedProject.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="clip-chamfer-sm bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white font-bold text-[10px] uppercase tracking-wider px-3 py-1.5 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>

              {/* SPECIFICATION DETAILS */}
              <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 block">Project Brief & Deliverables</span>
                  <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="border-t border-neutral-900 pt-5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 block mb-3">Core Engineering KPIs</span>
                  <div className="grid grid-cols-2 gap-4">
                    {selectedProject.stats.map((stat, idx) => (
                      <div key={idx} className="bg-neutral-900 border border-neutral-850 p-3 rounded flex flex-col justify-between">
                        <span className="text-[9px] font-mono text-gray-500 uppercase">{stat.label}</span>
                        <span className="text-white font-display font-extrabold text-sm md:text-base mt-1">{stat.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Engineering Stamp / Certification Footer */}
                <div className="bg-[#0156C5]/5 border border-[#0156C5]/20 p-4 rounded-lg flex items-start gap-3">
                  <div className="p-1.5 bg-[#0156C5]/15 border border-[#0156C5]/30 text-[#0156C5] rounded">
                    <ShieldCheck size={18} />
                  </div>
                  <div className="text-xs">
                    <span className="font-bold text-white uppercase block">MUJ Structural Certification</span>
                    <span className="text-gray-400 mt-0.5 block leading-normal">
                      Full-scale compliance achieved on state seismic dampeners, fire wall systems, and local load bearing ratings. Sealed and verified by Chief Project Engineer.
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
