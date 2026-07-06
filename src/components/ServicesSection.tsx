import { useState } from 'react';
import { SERVICES_DATA } from '../data';
import { Compass, Cpu, TrendingUp, Leaf, ChevronRight, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const iconMap: { [key: string]: any } = {
  Compass,
  Cpu,
  TrendingUp,
  Leaf
};

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState(SERVICES_DATA[0].id);

  const activeService = SERVICES_DATA.find((s) => s.id === activeTab) || SERVICES_DATA[0];
  const ActiveIcon = iconMap[activeService.iconName] || Compass;

  return (
    <section id="services" className="py-24 lg:py-32 bg-white text-[#111111] overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Heading */}
        <div className="mb-16 lg:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <span className="font-mono text-xs font-semibold tracking-[0.3em] text-[#002D72] uppercase block mb-3">
              Core Capabilities
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#111111] tracking-tight">
              Our Advisory Practices
            </h2>
          </div>
          <p className="text-slate-600 text-sm md:text-base max-w-sm leading-relaxed">
            We operate across four highly specialized, interconnected divisions, fusing corporate strategy with technical systems transformation.
          </p>
        </div>

        {/* Tab-like Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Navigation (4 cols) */}
          <div className="lg:col-span-4 flex flex-col space-y-2 border-l border-gray-100">
            {SERVICES_DATA.map((service) => {
              const ServiceIcon = iconMap[service.iconName] || Compass;
              const isSelected = service.id === activeTab;
              return (
                <button
                  key={service.id}
                  id={`service-tab-${service.id}`}
                  onClick={() => setActiveTab(service.id)}
                  className={`flex items-center justify-between p-6 text-left transition-all relative border-r cursor-pointer ${
                    isSelected
                      ? 'border-r-[#002D72] bg-slate-50/80 text-[#002D72] pl-8'
                      : 'border-r-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-50/30 pl-6'
                  }`}
                >
                  {/* Active selection glowing strip on left */}
                  {isSelected && (
                    <motion.div
                      layoutId="serviceHighlightStrip"
                      className="absolute left-0 top-0 bottom-0 w-[4px] bg-[#002D72]"
                    />
                  )}
                  
                  <div className="flex items-center space-x-4">
                    <ServiceIcon className={`w-5 h-5 ${isSelected ? 'text-[#002D72]' : 'text-slate-400'}`} />
                    <span className="font-serif text-lg font-bold tracking-tight">{service.title}</span>
                  </div>
                  <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? 'translate-x-1 opacity-100 text-[#002D72]' : 'opacity-0'}`} />
                </button>
              );
            })}
          </div>

          {/* Right Content Area (8 cols) */}
          <div className="lg:col-span-8 bg-slate-50/50 border border-gray-100 p-8 lg:p-12 shadow-sm relative min-h-[500px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col space-y-8"
              >
                {/* Header detail */}
                <div className="flex items-start justify-between">
                  <div className="flex-1 mr-4">
                    <h3 className="text-2xl lg:text-3xl font-serif text-[#111111] tracking-tight mb-4">
                      {activeService.title}
                    </h3>
                    <p className="text-slate-600 text-sm lg:text-base leading-relaxed max-w-2xl">
                      {activeService.longDesc}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-white border border-gray-200 flex items-center justify-center hidden sm:flex shrink-0">
                    <ActiveIcon className="w-5 h-5 text-[#002D72]" />
                  </div>
                </div>

                {/* Capabilities list */}
                <div>
                  <h4 className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase mb-4">
                    Expertise Areas
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeService.capabilities.map((cap, i) => (
                      <span
                        key={i}
                        className="bg-white border border-gray-100 text-slate-700 text-xs px-3.5 py-1.5 transition-colors hover:border-[#002D72]"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Case Study Block */}
                <div className="border-t border-gray-150 pt-8 mt-4">
                  <div className="flex items-center space-x-2.5 mb-5">
                    <span className="w-2 h-2 rounded-full bg-[#002D72]" />
                    <h4 className="text-xs font-mono font-bold tracking-widest text-[#002D72] uppercase">
                      Client Case Study
                    </h4>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <span className="text-[11px] font-mono text-slate-400 block">CLIENT SEGMENT</span>
                      <span className="text-sm font-semibold text-slate-800">{activeService.caseStudy.client}</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                      <div>
                        <span className="text-[11px] font-mono text-slate-400 block">THE CHALLENGE</span>
                        <p className="text-xs text-slate-600 leading-relaxed mt-1">
                          {activeService.caseStudy.challenge}
                        </p>
                      </div>
                      <div>
                        <span className="text-[11px] font-mono text-slate-400 block">OUR METHODOLOGY</span>
                        <p className="text-xs text-slate-600 leading-relaxed mt-1">
                          {activeService.caseStudy.approach}
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-gray-100 pt-6 mt-4">
                      <span className="text-[11px] font-mono text-slate-400 block mb-3">VERIFIED OUTCOMES</span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {activeService.caseStudy.metrics.map((metric, index) => {
                          // Try to split number vs label
                          const parts = metric.split(' ');
                          const number = parts[0];
                          const text = parts.slice(1).join(' ');
                          return (
                            <div key={index} className="bg-white border border-gray-100 p-4 shadow-xs">
                              <span className="text-xl md:text-2xl font-serif font-bold text-[#002D72] block">
                                {number}
                              </span>
                              <span className="text-[11px] text-slate-500 block mt-1 leading-snug">
                                {text}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
