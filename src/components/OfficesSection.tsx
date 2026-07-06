import { useState } from 'react';
import { OFFICES_DATA } from '../data';
import { Office } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Mail, Globe, Map } from 'lucide-react';

export default function OfficesSection() {
  const [activeRegion, setActiveRegion] = useState<'All' | 'Americas' | 'EMEA' | 'APAC'>('All');
  const [selectedOfficeId, setSelectedOfficeId] = useState<string>(OFFICES_DATA[3].id); // default to Zurich (HQ)

  const regions: ('All' | 'Americas' | 'EMEA' | 'APAC')[] = ['All', 'Americas', 'EMEA', 'APAC'];

  const filteredOffices = OFFICES_DATA.filter((office) => {
    return activeRegion === 'All' || office.region === activeRegion;
  });

  const activeOffice = OFFICES_DATA.find((o) => o.id === selectedOfficeId) || OFFICES_DATA[3];

  return (
    <section id="offices" className="py-24 lg:py-32 bg-white text-[#111111] border-b border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Heading */}
        <div className="mb-16 lg:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <span className="font-mono text-xs font-semibold tracking-[0.3em] text-[#002D72] uppercase block mb-3">
              Global Nodes
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#111111] tracking-tight">
              Our Offices
            </h2>
          </div>
          <p className="text-slate-600 text-sm md:text-base max-w-sm leading-relaxed">
            Operating from seven key capital and technological hubs to coordinate structural diagnostics and strategic interventions.
          </p>
        </div>

        {/* Global Network Layout: Interactive CSS Map + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Interactive Map & Region Tabs (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Region Filtering Tabs */}
            <div className="flex border-b border-gray-200 overflow-x-auto pb-0.5">
              {regions.map((reg) => (
                <button
                  key={reg}
                  onClick={() => {
                    setActiveRegion(reg);
                    // Automatically focus first office of region if current selection is filtered out
                    if (reg !== 'All') {
                      const regOffices = OFFICES_DATA.filter((o) => o.region === reg);
                      if (regOffices.length > 0 && !regOffices.some((o) => o.id === selectedOfficeId)) {
                        setSelectedOfficeId(regOffices[0].id);
                      }
                    }
                  }}
                  className={`text-xs font-mono uppercase px-4 py-2.5 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                    activeRegion === reg
                      ? 'border-[#002D72] text-[#002D72] font-bold'
                      : 'border-transparent text-slate-400 hover:text-[#002D72]'
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>

            {/* Pure SVG Stylized World Map Container */}
            <div className="bg-slate-50 aspect-[16/9] border border-gray-150 relative shadow-inner overflow-hidden select-none">
              
              {/* Map grid coordinates & waterlines styling */}
              <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#002D72_1px,transparent_1px)] [background-size:16px_16px]" />
              <div className="absolute inset-0 bg-slate-100/10" />

              {/* Minimal SVG representation of major landmass continents */}
              <svg viewBox="0 0 100 56" className="absolute inset-0 w-full h-full fill-slate-200/70 opacity-100">
                {/* Americas */}
                <path d="M12 8 C15 7, 20 15, 18 20 C16 25, 20 30, 26 35 C28 37, 30 45, 24 50 C20 48, 16 35, 12 30 C10 28, 8 18, 12 8 Z" />
                <path d="M18 5 C22 5, 25 10, 24 15 C23 20, 16 18, 15 15 Z" />
                {/* Europe & Africa */}
                <path d="M42 12 C45 8, 55 5, 58 10 C60 12, 55 18, 52 20 C48 22, 45 18, 42 12 Z" />
                <path d="M46 22 C52 20, 58 22, 62 26 C64 28, 62 38, 56 46 C52 48, 46 45, 45 38 C44 32, 42 25, 46 22 Z" />
                {/* Asia & Oceania */}
                <path d="M58 8 C65 5, 80 5, 88 12 C92 15, 95 25, 88 32 C85 35, 78 30, 75 35 C72 38, 70 45, 65 42 C62 38, 58 15, 58 8 Z" />
                <path d="M74 44 C80 42, 85 45, 88 48 C90 52, 82 54, 76 52 C72 50, 70 46, 74 44 Z" />
              </svg>

              {/* Render office node dots directly on map */}
              {OFFICES_DATA.map((office) => {
                const isSelected = office.id === selectedOfficeId;
                const isRegionFiltered = activeRegion === 'All' || office.region === activeRegion;

                return (
                  <button
                    key={office.id}
                    id={`map-dot-${office.id}`}
                    onClick={() => setSelectedOfficeId(office.id)}
                    className={`absolute w-7 h-7 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-all duration-300 z-10 cursor-pointer ${
                      isRegionFiltered ? 'opacity-100 scale-100' : 'opacity-20 scale-75 pointer-events-none'
                    }`}
                    style={{ left: `${office.coordinates.x}%`, top: `${office.coordinates.y}%` }}
                  >
                    {/* Ring highlight animation */}
                    {isSelected && (
                      <span className="absolute inset-0 rounded-full bg-[#002D72]/20 animate-ping" />
                    )}
                    
                    {/* Core Dot */}
                    <span
                      className={`w-3.5 h-3.5 rounded-full border transition-all ${
                        isSelected
                          ? 'bg-[#002D72] border-white scale-110 shadow-[0_0_12px_rgba(0,45,114,0.6)]'
                          : 'bg-white border-slate-300 hover:bg-[#002D72] hover:border-white'
                      }`}
                    />
                    
                    {/* Label */}
                    <span className="absolute top-5 left-1/2 -translate-x-1/2 text-[9px] font-mono font-bold tracking-wider text-slate-500 uppercase whitespace-nowrap bg-white/90 px-1 py-0.5 border border-gray-150 shadow-xs">
                      {office.city}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Office Address details & Contact actions (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick list selector */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 max-h-[220px] lg:max-h-[300px] overflow-y-auto pr-2 border-r border-gray-200">
              {filteredOffices.map((office) => {
                const isSelected = office.id === selectedOfficeId;
                return (
                  <button
                    key={office.id}
                    id={`office-row-${office.id}`}
                    onClick={() => setSelectedOfficeId(office.id)}
                    className={`p-4 text-left border transition-all cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? 'border-[#002D72] bg-slate-50 shadow-xs'
                        : 'border-gray-200 bg-white hover:bg-slate-50 hover:border-gray-300'
                    }`}
                  >
                    <div>
                      <span className="text-[10px] font-mono text-[#002D72] block uppercase">{office.region}</span>
                      <span className="font-serif font-bold text-slate-900 text-sm">{office.city}</span>
                    </div>
                    <MapPin className={`w-4 h-4 ${isSelected ? 'text-[#002D72]' : 'text-slate-400'}`} />
                  </button>
                );
              })}
            </div>

            {/* Active Card display with deep content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeOffice.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="bg-white border border-gray-150 p-8 shadow-sm space-y-6 relative"
              >
                {/* Card Title */}
                <div>
                  <span className="font-mono text-[10px] tracking-widest text-slate-400 uppercase">
                    REGIONAL HEADQUARTERS
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-slate-900 mt-1">
                    {activeOffice.city}, {activeOffice.country}
                  </h3>
                </div>

                {/* Contacts details blocks */}
                <div className="space-y-4 text-sm text-slate-600">
                  <div className="flex items-start">
                    <MapPin className="w-4.5 h-4.5 text-[#002D72] mr-3 flex-shrink-0 mt-0.5" />
                    <p className="font-sans leading-relaxed font-light">{activeOffice.address}</p>
                  </div>
                  
                  <div className="flex items-center">
                    <Phone className="w-4.5 h-4.5 text-[#002D72] mr-3 flex-shrink-0" />
                    <a href={`tel:${activeOffice.phone}`} className="font-mono text-xs text-slate-800 hover:text-[#002D72] transition-colors">
                      {activeOffice.phone}
                    </a>
                  </div>

                  <div className="flex items-center">
                    <Mail className="w-4.5 h-4.5 text-[#002D72] mr-3 flex-shrink-0" />
                    <a href={`mailto:${activeOffice.email}`} className="font-mono text-xs text-slate-800 hover:text-[#002D72] transition-colors">
                      {activeOffice.email}
                    </a>
                  </div>
                </div>

                {/* Coordinate Map Pin trigger CTA */}
                <div className="border-t border-gray-100 pt-6 mt-6">
                  <button
                    id="office-navigate-btn"
                    onClick={() => {
                      const contactSection = document.getElementById('contact');
                      if (contactSection) {
                        contactSection.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="w-full bg-[#002D72] hover:bg-[#111111] text-white text-xs font-bold tracking-widest uppercase py-3 transition-colors cursor-pointer text-center block"
                  >
                    Contact {activeOffice.city} Office
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
