import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Building2, 
  Layers, 
  Wrench, 
  FileText, 
  Check, 
  ArrowRight, 
  ShieldCheck,
  Zap,
  Droplet
} from 'lucide-react';
import { Service } from '../types';

interface ServicesShowcaseProps {
  onQuoteTrigger: (serviceType: string) => void;
}

export default function ServicesShowcase({ onQuoteTrigger }: ServicesShowcaseProps) {
  const [activeTab, setActiveTab] = useState<string>('serv-1');

  const services: Service[] = [
    {
      id: 'serv-1',
      title: 'CIVIL',
      description: 'Structural and space works for high-durability residential, office, and commercial construction projects.',
      features: [
        'Renovation House/Warehouse (Upgrading old structural frames & buildings)',
        'Fit Out Office (Aesthetic partitions, acoustic ceilings, and layouts)',
        'Infrastructure (Zoning prep, high-load site excavations, and utility bases)',
        'High-grade premium materials ensuring maximum structural longevity'
      ],
      iconName: 'Building2'
    },
    {
      id: 'serv-2',
      title: 'ELECTRICAL SYSTEM',
      description: 'Bespoke high-performance electrical design, panel boards, and stable grid load integrations.',
      features: [
        'HVAC System (Comfortable and highly efficient climate control installations)',
        'Panel Builder (Custom load centers, breakers, and switchgears)',
        'Power Supply Integration (Grid routing, backup systems, and stabilizers)',
        'Testing, safety audits, and certified physical panel compliance'
      ],
      iconName: 'Zap'
    },
    {
      id: 'serv-3',
      title: 'MECHANICAL ELECTRICAL',
      description: 'Operational machinery systems, layout cabling, and integrated ME designs for indoor and outdoor environments.',
      features: [
        'Special Lightning (Custom indoor, outdoor, and architectural lightning grids)',
        'Indoor & Outdoor (Integrated mechanical works for tough environments)',
        'Cabling (Heavy duty power, networking, and support tray paths)',
        'Integrated design-build coordination to avoid physical collision and delays'
      ],
      iconName: 'Wrench'
    },
    {
      id: 'serv-4',
      title: 'PLUMBING SYSTEM',
      description: 'High-quality fluid conduit networks, wastewater compliance systems, and clean water delivery.',
      features: [
        'Wastewater Treatment (Eco-friendly physical and chemical filtering units)',
        'Clean Water Pipeline (Piping systems with high durability and perfect pressure)',
        'Sustained compliance with environmental regulations and water safety codes',
        'Zero-leak testing protocols and certified quality inspections'
      ],
      iconName: 'Droplet'
    }
  ];

  const getIcon = (name: string) => {
    switch (name) {
      case 'Zap': return <Zap size={22} />;
      case 'Wrench': return <Wrench size={22} />;
      case 'Droplet': return <Droplet size={22} />;
      case 'Building2':
      default:
        return <Building2 size={22} />;
    }
  };

  const selectedService = services.find(s => s.id === activeTab) || services[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Sidebar Selector */}
      <div className="lg:col-span-5 flex flex-col gap-2.5">
        <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 mb-1.5 block">
          Our Operational Frameworks
        </span>
        {services.map((service) => {
          const isActive = service.id === activeTab;
          return (
            <button
              key={service.id}
              onClick={() => setActiveTab(service.id)}
              className={`p-4 rounded-lg border text-left transition-all flex items-center justify-between cursor-pointer ${
                isActive 
                  ? 'bg-neutral-900 border-[#0156C5] shadow-md shadow-blue-950/15' 
                  : 'bg-neutral-950 hover:bg-neutral-900 border-neutral-850 hover:border-neutral-800'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className={`p-2 rounded border transition-colors ${
                  isActive 
                    ? 'bg-[#0156C5]/10 border-[#0156C5] text-[#0156C5]' 
                    : 'bg-neutral-900 border-neutral-800 text-gray-400'
                }`}>
                  {getIcon(service.iconName)}
                </div>
                <div>
                  <h4 className="font-display font-bold text-white text-xs uppercase tracking-wide">
                    {service.title}
                  </h4>
                  <span className="text-[10px] text-gray-500 font-mono mt-0.5 block">
                    {service.id === 'serv-1' ? 'Sector 01 // Civil' : service.id === 'serv-2' ? 'Sector 02 // Electrical' : service.id === 'serv-3' ? 'Sector 03 // Mechanical' : 'Sector 04 // Plumbing'}
                  </span>
                </div>
              </div>
              <ArrowRight size={14} className={`text-gray-500 transition-transform ${
                isActive ? 'translate-x-1 text-[#0156C5]' : ''
              }`} />
            </button>
          );
        })}
      </div>

      {/* Main Feature Display */}
      <div className="lg:col-span-7 bg-neutral-900/40 border border-neutral-850 p-6 md:p-8 rounded-lg flex flex-col justify-between">
        <div className="space-y-6">
          {/* Service Title & Info */}
          <div>
            <span className="text-[10px] font-mono font-bold text-[#0156C5] uppercase block tracking-widest">
              CAPABILITY ANALYSIS
            </span>
            <h3 className="font-display font-black text-white text-xl md:text-2xl uppercase tracking-tight mt-1">
              {selectedService.title}
            </h3>
            <p className="text-xs md:text-sm text-gray-400 leading-relaxed mt-3">
              {selectedService.description}
            </p>
          </div>

          {/* Key Features/Deliverables Checklist */}
          <div className="space-y-3.5 border-t border-neutral-850 pt-5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 block">
              Core Technical Deliverables
            </span>
            <div className="grid grid-cols-1 gap-2.5">
              {selectedService.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3 text-xs text-gray-300">
                  <div className="p-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 rounded mt-0.5 flex-shrink-0">
                    <Check size={12} />
                  </div>
                  <span className="leading-tight">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action button inside service */}
        <div className="border-t border-neutral-850 pt-6 mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-[10px] font-mono text-gray-500">
            <ShieldCheck size={14} className="text-emerald-500" />
            <span>Guaranteed structural engineering compliance</span>
          </div>

          <button
            onClick={() => onQuoteTrigger(selectedService.title)}
            className="clip-chamfer bg-[#0156C5] hover:bg-[#017CFF] text-white font-bold text-xs tracking-wider uppercase px-5 py-3 flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <span>Model Estimate</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
