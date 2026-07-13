import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Building, 
  Home, 
  Warehouse, 
  Compass, 
  Check, 
  ArrowRight, 
  ArrowLeft, 
  DollarSign, 
  Calendar, 
  ShieldCheck 
} from 'lucide-react';
import { QuoteRequest } from '../types';

export default function QuoteCalculator() {
  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState<QuoteRequest>({
    projectType: 'Commercial',
    size: 2500,
    quality: 'premium',
    timeline: 'standard',
    location: '',
    name: '',
    email: '',
    phone: '',
    notes: ''
  });
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  // Estimate formulas
  const getBaseCostPerSqFt = (type: string) => {
    switch (type) {
      case 'Residential': return 180;
      case 'Industrial': return 120;
      case 'Infrastructure': return 300;
      case 'Commercial':
      default:
        return 220;
    }
  };

  const getQualityMultiplier = (quality: string) => {
    switch (quality) {
      case 'luxury': return 1.6;
      case 'premium': return 1.25;
      case 'standard':
      default:
        return 1.0;
    }
  };

  const getTimelineMultiplier = (timeline: string) => {
    return timeline === 'expedited' ? 1.15 : 1.0;
  };

  const baseCost = getBaseCostPerSqFt(formData.projectType) * formData.size;
  const qualityMultiplier = getQualityMultiplier(formData.quality);
  const timelineMultiplier = getTimelineMultiplier(formData.timeline);
  const totalEstimate = Math.round(baseCost * qualityMultiplier * timelineMultiplier);

  const getEstimatedDurationMonths = () => {
    const baseMonths = Math.max(3, Math.round(formData.size / 1500));
    const finalMonths = formData.timeline === 'expedited' ? Math.round(baseMonths * 0.75) : baseMonths;
    return Math.max(2, finalMonths);
  };

  const handleNextStep = () => {
    if (step < 3) setStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    if (step > 1) setStep(prev => prev - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      alert('Please fill out all required fields.');
      return;
    }
    setIsSubmitted(true);
  };

  const projectTypes = [
    { id: 'Commercial', title: 'Commercial', desc: 'Offices, retail, developments', icon: Building, color: 'text-blue-500', borderColor: 'hover:border-blue-500/50' },
    { id: 'Residential', title: 'Residential', desc: 'Luxury homes, estates, villas', icon: Home, color: 'text-red-500', borderColor: 'hover:border-red-500/50' },
    { id: 'Industrial', title: 'Industrial', desc: 'Warehouses, hubs, plants', icon: Warehouse, color: 'text-emerald-500', borderColor: 'hover:border-emerald-500/50' },
    { id: 'Infrastructure', title: 'Infrastructure', desc: 'Civil engineering, bridges, roads', icon: Compass, color: 'text-amber-500', borderColor: 'hover:border-amber-500/50' },
  ];

  if (isSubmitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-12 text-center"
      >
        <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500 text-emerald-500 rounded-full flex items-center justify-center mb-6">
          <ShieldCheck size={32} />
        </div>
        <h3 className="font-display text-2xl md:text-3xl font-bold text-white uppercase tracking-tight mb-3">
          Proposal Submitted Successfully!
        </h3>
        <p className="text-gray-400 max-w-md mx-auto mb-8 text-sm md:text-base">
          Thank you, <span className="text-white font-medium">{formData.name}</span>. An estimator from MUJ Construction will review your parameters and follow up within 24 business hours.
        </p>

        {/* Recap Box */}
        <div className="w-full max-w-lg bg-neutral-900 border border-neutral-800 p-6 rounded-lg text-left mb-8">
          <h4 className="font-display font-bold text-white uppercase tracking-wider text-xs border-b border-neutral-800 pb-3 mb-4">
            Configuration Details
          </h4>
          <div className="grid grid-cols-2 gap-4 text-xs font-mono mb-4">
            <div>
              <span className="text-gray-500 block">PROJECT TYPE</span>
              <span className="text-white font-medium text-sm">{formData.projectType}</span>
            </div>
            <div>
              <span className="text-gray-500 block">TOTAL AREA</span>
              <span className="text-white font-medium text-sm">{formData.size.toLocaleString()} SQ FT</span>
            </div>
            <div>
              <span className="text-gray-500 block">QUALITY TIER</span>
              <span className="text-white font-medium text-sm capitalize">{formData.quality}</span>
            </div>
            <div>
              <span className="text-gray-500 block">TIMELINE SPEED</span>
              <span className="text-white font-medium text-sm capitalize">{formData.timeline}</span>
            </div>
          </div>
          <div className="border-t border-neutral-800 pt-4 flex justify-between items-center">
            <div>
              <span className="text-gray-500 text-xs block">PRELIMINARY ESTIMATE</span>
              <span className="text-emerald-400 font-display font-extrabold text-xl md:text-2xl">
                ${totalEstimate.toLocaleString()}
              </span>
            </div>
            <div className="text-right">
              <span className="text-gray-500 text-xs block">EST. TIMELINE</span>
              <span className="text-white font-medium">{getEstimatedDurationMonths()} Months</span>
            </div>
          </div>
        </div>

        <button
          onClick={() => {
            setIsSubmitted(false);
            setStep(1);
            setFormData(prev => ({ ...prev, name: '', email: '', phone: '', notes: '' }));
          }}
          className="clip-chamfer bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white font-semibold text-xs tracking-wider uppercase px-6 py-3 transition-colors cursor-pointer"
        >
          Calculate Another Estimate
        </button>
      </motion.div>
    );
  }

  return (
    <div>
      {/* Progress indicators */}
      <div className="flex items-center justify-between mb-8 max-w-md mx-auto">
        {[1, 2, 3].map(num => (
          <div key={num} className="flex items-center flex-1 last:flex-initial">
            <div className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 ${
                step === num 
                  ? 'border-[#0156C5] bg-[#0156C5] text-white shadow-lg shadow-blue-900/20'
                  : step > num
                    ? 'border-emerald-500 bg-emerald-500/10 text-emerald-500'
                    : 'border-neutral-800 bg-neutral-900 text-neutral-500'
              }`}>
                {step > num ? <Check size={14} /> : num}
              </div>
              <span className={`text-[10px] tracking-wider uppercase font-semibold mt-2 ${
                step === num ? 'text-[#0156C5]' : step > num ? 'text-emerald-500' : 'text-neutral-500'
              }`}>
                {num === 1 ? 'Project' : num === 2 ? 'Scope' : 'Contact'}
              </span>
            </div>
            {num < 3 && (
              <div className={`h-[1px] flex-1 mx-4 transition-colors duration-300 ${
                step > num ? 'bg-emerald-500' : 'bg-neutral-800'
              }`} />
            )}
          </div>
        ))}
      </div>

      {/* Step Contents */}
      <div className="min-h-[320px]">
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center max-w-md mx-auto mb-6">
              <h3 className="font-display text-lg font-bold text-white uppercase tracking-tight">
                Select Your Project Category
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                Every sector demands different engineering paradigms. Choose the one that matches your venture.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projectTypes.map((type) => {
                const IconComp = type.icon;
                const isSelected = formData.projectType === type.id;
                return (
                  <button
                    key={type.id}
                    onClick={() => {
                      setFormData(prev => ({ ...prev, projectType: type.id }));
                      setTimeout(handleNextStep, 250); // Small delay to show selection effect
                    }}
                    className={`flex items-start p-5 rounded-lg border text-left transition-all cursor-pointer ${
                      isSelected 
                        ? 'bg-neutral-900 border-[#0156C5] shadow-lg shadow-blue-950/20' 
                        : 'bg-neutral-950 hover:bg-neutral-900 border-neutral-850 ' + type.borderColor
                    }`}
                  >
                    <div className={`p-3 bg-neutral-900 rounded-lg mr-4 border border-neutral-800 ${type.color}`}>
                      <IconComp size={24} />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-white uppercase text-sm tracking-wide flex items-center">
                        {type.title}
                        {isSelected && <Check size={14} className="text-[#0156C5] ml-2" />}
                      </h4>
                      <p className="text-xs text-gray-400 mt-1">{type.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center max-w-md mx-auto mb-4">
              <h3 className="font-display text-lg font-bold text-white uppercase tracking-tight">
                Configure Project Scale & Finishes
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                Customize size and material specifications to approximate core construction deliverables.
              </p>
            </div>

            {/* Slider */}
            <div className="bg-neutral-900 border border-neutral-850 p-6 rounded-lg space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-xs uppercase font-bold tracking-wider text-gray-400">
                  ESTIMATED FOOTPRINT
                </label>
                <span className="font-mono text-sm font-semibold text-white bg-neutral-950 px-3 py-1 border border-neutral-800 rounded">
                  {formData.size.toLocaleString()} SQ FT
                </span>
              </div>
              <input
                type="range"
                min="500"
                max="50000"
                step="500"
                value={formData.size}
                onChange={(e) => setFormData(prev => ({ ...prev, size: parseInt(e.target.value) }))}
                className="w-full h-1 bg-neutral-850 rounded-lg appearance-none cursor-pointer accent-[#0156C5]"
              />
              <div className="flex justify-between text-[10px] font-mono text-gray-500">
                <span>500 SQ FT</span>
                <span>25,000 SQ FT</span>
                <span>50,000 SQ FT</span>
              </div>
            </div>

            {/* Quality Specs */}
            <div className="space-y-3">
              <label className="text-xs uppercase font-bold tracking-wider text-gray-400 block mb-1">
                MATERIAL & FINISH QUALITY
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {[
                  { id: 'standard', name: 'Standard Code', spec: 'Standard grades, high-reliability commercial fixtures', cost: '$' },
                  { id: 'premium', name: 'Premium Grade', spec: 'Acoustic treatment, high-efficiency mechanicals, bespoke design elements', cost: '$$' },
                  { id: 'luxury', name: 'Ultra-Luxury', spec: 'Bespoke architectural detailing, advanced smart building automation, imported stone/woods', cost: '$$$' }
                ].map((tier) => (
                  <button
                    key={tier.id}
                    onClick={() => setFormData(prev => ({ ...prev, quality: tier.id as any }))}
                    className={`p-4 border rounded-lg text-left transition-all flex flex-col justify-between h-full cursor-pointer ${
                      formData.quality === tier.id 
                        ? 'bg-neutral-900 border-[#0156C5] shadow-md shadow-blue-950/10' 
                        : 'bg-neutral-950 hover:bg-neutral-900 border-neutral-850 hover:border-neutral-700'
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-display font-bold text-white text-xs uppercase tracking-wide">
                          {tier.name}
                        </span>
                        <span className="text-[10px] font-mono font-bold text-[#0156C5]">
                          {tier.cost}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-400 leading-normal">{tier.spec}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Timeline Speed */}
            <div className="bg-neutral-900/40 border border-neutral-850 p-4 rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-gray-400 block">
                  TIMELINE STRATEGY
                </span>
                <span className="text-[11px] text-gray-400">
                  Accelerated scheduling deploys parallel field shifts to condense construction timelines.
                </span>
              </div>
              <div className="flex gap-2">
                {[
                  { id: 'standard', label: 'Standard Schedule' },
                  { id: 'expedited', label: 'Expedited Priority' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setFormData(prev => ({ ...prev, timeline: item.id as any }))}
                    className={`px-4 py-2 text-xs font-bold uppercase transition-all clip-chamfer-sm border cursor-pointer ${
                      formData.timeline === item.id
                        ? 'bg-[#0156C5] border-[#0156C5] text-white'
                        : 'bg-neutral-950 hover:bg-neutral-900 border-neutral-800 text-gray-400 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            {/* Left side: Estimate Board */}
            <div className="lg:col-span-5 bg-neutral-900 border border-neutral-850 p-5 rounded-lg flex flex-col justify-between">
              <div>
                <h4 className="font-display font-bold text-white uppercase text-xs tracking-wider border-b border-neutral-800 pb-3 mb-4">
                  Preliminary Assessment
                </h4>
                <div className="space-y-3 font-mono text-[11px] text-gray-400">
                  <div className="flex justify-between">
                    <span>BASE VALUATION:</span>
                    <span className="text-white">${baseCost.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>SPECIFICATION SPEC:</span>
                    <span className="text-white">
                      {formData.quality === 'luxury' ? 'Ultra-Luxury (+60%)' : formData.quality === 'premium' ? 'Premium (+25%)' : 'Standard Baseline (1.0x)'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>LOGISTICS SCHED:</span>
                    <span className="text-white">
                      {formData.timeline === 'expedited' ? 'Expedited priority (+15%)' : 'Standard strategy (1.0x)'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-neutral-800 pt-5 mt-6">
                <span className="text-gray-500 font-mono text-[10px] tracking-wider block">
                  APPROXIMATE RANGE
                </span>
                <span className="font-display font-black text-3xl md:text-4xl text-emerald-400 block mt-1">
                  ${totalEstimate.toLocaleString()}
                </span>
                <p className="text-[10px] text-gray-500 mt-2 leading-normal">
                  *This range models basic direct materials and site installation ratios and is subject to structural engineering scope.
                </p>

                <div className="flex items-center gap-3 mt-4 text-xs font-semibold text-white bg-neutral-950 p-2.5 rounded border border-neutral-800">
                  <Calendar size={16} className="text-[#0156C5]" />
                  <span>PROJECTED DURATION: <span className="text-[#0156C5]">{getEstimatedDurationMonths()} MONTHS</span></span>
                </div>
              </div>
            </div>

            {/* Right side: Lead Capture Form */}
            <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
              <h3 className="font-display text-base font-bold text-white uppercase tracking-tight">
                Secure Proposal Consultation
              </h3>
              <p className="text-xs text-gray-400">
                To validate this model, connect with our estimating engineering office.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="E.g., Michael Scott"
                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-[#0156C5] rounded px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#0156C5] placeholder-gray-600 transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="E.g., (555) 019-2831"
                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-[#0156C5] rounded px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#0156C5] placeholder-gray-600 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="E.g., m.scott@dundermifflin.com"
                  className="w-full bg-neutral-950 border border-neutral-800 focus:border-[#0156C5] rounded px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#0156C5] placeholder-gray-600 transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block">
                  Project Notes (Optional)
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                  placeholder="Describe building site specifications, custom logistics schedules, or specific structural materials requirements..."
                  rows={3}
                  className="w-full bg-neutral-950 border border-neutral-800 focus:border-[#0156C5] rounded px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#0156C5] placeholder-gray-600 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full clip-chamfer bg-[#0156C5] hover:bg-[#017CFF] text-white font-bold text-xs tracking-wider uppercase py-3.5 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                <span>Request Premium Valuation Proposal</span>
                <ArrowRight size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </div>

      {/* Footer Navigation Buttons */}
      <div className="border-t border-neutral-850 pt-6 mt-8 flex justify-between items-center">
        {step > 1 ? (
          <button
            onClick={handlePrevStep}
            className="flex items-center gap-2 text-xs font-bold uppercase text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Back</span>
          </button>
        ) : (
          <div />
        )}

        {step < 3 && (
          <button
            onClick={handleNextStep}
            className="clip-chamfer-sm bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-white font-bold text-xs tracking-wider uppercase px-5 py-2.5 flex items-center gap-2 transition-all cursor-pointer"
          >
            <span>Proceed</span>
            <ArrowRight size={14} />
          </button>
        )}
      </div>
    </div>
  );
}
