import { useState } from 'react';
import { INDUSTRIES_DATA } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, X } from 'lucide-react';

export default function IndustriesSection() {
  const [selectedIndustryId, setSelectedIndustryId] = useState<string | null>(null);

  const activeIndustry = INDUSTRIES_DATA.find((ind) => ind.id === selectedIndustryId);

  return (
    <section id="industries" className="py-24 lg:py-32 bg-slate-50 text-[#111111] relative border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Heading */}
        <div className="mb-16 lg:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <span className="font-mono text-xs font-semibold tracking-[0.3em] text-[#002D72] uppercase block mb-3">
              Sector Specialization
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#111111] tracking-tight">
              Industries We Serve
            </h2>
          </div>
          <p className="text-slate-600 text-sm md:text-base max-w-sm leading-relaxed">
            We support leading global corporations in complex sectors requiring intensive capital deployment and high digital integration.
          </p>
        </div>

        {/* Editorial Grids */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {INDUSTRIES_DATA.map((industry) => (
            <div
              key={industry.id}
              id={`industry-card-${industry.id}`}
              onClick={() => setSelectedIndustryId(industry.id)}
              className="group relative h-[380px] lg:h-[420px] bg-[#111111] overflow-hidden shadow-md cursor-pointer"
            >
              {/* Background Image with dark overlay */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 scale-100 group-hover:scale-105"
                style={{ backgroundImage: `url(${industry.bgImage})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/50 to-transparent transition-opacity duration-300" />

              {/* Card Content (Stretched) */}
              <div className="absolute inset-0 p-8 lg:p-10 flex flex-col justify-end text-white z-10">
                <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-slate-300 mb-2 block font-semibold">
                  APEX INDUSTRIAL PRACTICE
                </span>
                <h3 className="text-2xl lg:text-3xl font-serif tracking-tight text-white mb-3">
                  {industry.title}
                </h3>
                <p className="text-slate-200 text-xs lg:text-sm leading-relaxed max-w-md line-clamp-2 mb-6 opacity-90 group-hover:opacity-100 transition-opacity font-light">
                  {industry.description}
                </p>
                
                {/* Dynamic arrow link */}
                <div className="flex items-center space-x-2 text-xs font-mono font-bold tracking-wider uppercase text-white group-hover:text-slate-200 transition-colors">
                  <span>Explore Key Insights</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
                </div>
              </div>

              {/* Sophisticated border highlight */}
              <div className="absolute inset-0 border border-white/0 group-hover:border-[#002D72]/30 transition-all duration-300" />
            </div>
          ))}
        </div>

      </div>

      {/* Modern Side-Drawer Modal for Industry Insights */}
      <AnimatePresence>
        {selectedIndustryId && activeIndustry && (
          <>
            {/* Overlay backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedIndustryId(null)}
              className="fixed inset-0 bg-slate-900/60 z-50 cursor-pointer backdrop-blur-xs"
            />

            {/* Sidebar drawer panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-white shadow-2xl z-50 p-8 lg:p-12 overflow-y-auto border-l border-gray-150 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-gray-100 pb-6 mb-8">
                <div className="flex flex-col">
                  <span className="font-mono text-[10px] tracking-[0.25em] text-[#002D72] uppercase font-bold">
                    SECTOR INTELLIGENCE
                  </span>
                  <h3 className="text-xl lg:text-2xl font-serif text-[#111111] mt-1">
                    {activeIndustry.title}
                  </h3>
                </div>
                <button
                  id="close-industry-drawer-btn"
                  onClick={() => setSelectedIndustryId(null)}
                  className="w-10 h-10 rounded-full bg-slate-50 hover:bg-[#002D72] hover:text-white text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close panel"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 space-y-8">
                <div>
                  <h4 className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase mb-3">
                    Overview
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed font-sans font-light">
                    {activeIndustry.description}
                  </p>
                </div>

                <div className="space-y-6">
                  <h4 className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase">
                    Core Operational Pillars & Trends
                  </h4>
                  
                  <div className="space-y-6 text-sm">
                    {activeIndustry.keyInsights.map((insight, index) => {
                      const splitIdx = insight.indexOf(':');
                      const title = splitIdx !== -1 ? insight.substring(0, splitIdx) : `Trend ${index + 1}`;
                      const text = splitIdx !== -1 ? insight.substring(splitIdx + 1) : insight;
                      return (
                        <div key={index} className="border-l-2 border-[#002D72] pl-4 py-1">
                          <h5 className="font-serif text-[#111111] text-base mb-1">
                            {title}
                          </h5>
                          <p className="text-slate-600 text-xs leading-relaxed font-light">
                            {text}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Footer action */}
              <div className="border-t border-gray-100 pt-8 mt-12">
                <button
                  id="drawer-contact-redirect"
                  onClick={() => {
                    setSelectedIndustryId(null);
                    const element = document.getElementById('contact');
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full bg-[#002D72] hover:bg-[#111111] text-white text-xs font-bold tracking-widest uppercase py-4 transition-colors cursor-pointer text-center block"
                >
                  Request Sector Audit
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
