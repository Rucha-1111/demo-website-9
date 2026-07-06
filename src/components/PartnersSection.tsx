import { useState } from 'react';
import { PARTNERS_DATA } from '../data';
import { Partner } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Mail, MapPin, X, GraduationCap, Briefcase, Plus, Filter } from 'lucide-react';

export default function PartnersSection() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedExpertise, setSelectedExpertise] = useState<string>('All');
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);

  // Derive unique expertise list for filtering
  const allExpertiseSet = new Set<string>();
  PARTNERS_DATA.forEach((partner) => {
    partner.expertise.forEach((exp) => allExpertiseSet.add(exp));
  });
  const allExpertise = ['All', ...Array.from(allExpertiseSet)];

  // Filter partners
  const filteredPartners = PARTNERS_DATA.filter((partner) => {
    const matchesSearch =
      partner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      partner.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      partner.officeLocation.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesExpertise =
      selectedExpertise === 'All' || partner.expertise.includes(selectedExpertise);

    return matchesSearch && matchesExpertise;
  });

  return (
    <section id="partners" className="py-24 lg:py-32 bg-white text-[#111111] border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Heading */}
        <div className="mb-16 lg:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <span className="font-mono text-xs font-semibold tracking-[0.3em] text-[#002D72] uppercase block mb-3">
              Leadership Team
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#111111] tracking-tight">
              Senior Partners
            </h2>
          </div>
          <p className="text-slate-600 text-sm md:text-base max-w-sm leading-relaxed">
            Meet the senior advisors and industry practitioners orchestrating complex restructurings and AI integrations globally.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="bg-slate-50 border border-gray-100 p-6 mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs">
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search partner, role, or office..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-gray-200 focus:border-[#002D72] text-sm py-2.5 pl-10 pr-4 outline-none text-slate-800 placeholder-slate-400"
            />
          </div>

          {/* Custom Tag Filter Row */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center text-slate-400 text-xs font-mono uppercase tracking-wider mr-2">
              <Filter className="w-3.5 h-3.5 mr-1 text-[#002D72]" />
              <span>Filter:</span>
            </div>
            {allExpertise.slice(0, 5).map((exp) => (
              <button
                key={exp}
                onClick={() => setSelectedExpertise(exp)}
                className={`text-xs font-mono px-3.5 py-1.5 transition-colors cursor-pointer border ${
                  selectedExpertise === exp
                    ? 'bg-[#002D72] text-white border-[#002D72]'
                    : 'bg-white text-slate-500 border-gray-200 hover:text-[#002D72] hover:border-[#002D72]'
                }`}
              >
                {exp}
              </button>
            ))}
          </div>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredPartners.map((partner) => (
            <div
              key={partner.id}
              id={`partner-card-${partner.id}`}
              onClick={() => setSelectedPartner(partner)}
              className="group bg-white border border-gray-100 hover:border-[#002D72]/40 transition-all duration-300 flex flex-col overflow-hidden cursor-pointer shadow-xs"
            >
              {/* Image Container with precise aspect ratio */}
              <div className="relative aspect-[3/4] bg-slate-50 overflow-hidden">
                <img
                  src={partner.photoUrl}
                  alt={partner.name}
                  className="w-full h-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-102"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                
                {/* Visual plus button */}
                <div className="absolute right-4 bottom-4 w-9 h-9 bg-[#002D72] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Plus className="w-4 h-4" />
                </div>
              </div>

              {/* Text content */}
              <div className="p-6 flex flex-col flex-1">
                <span className="font-mono text-[9px] tracking-wider text-slate-400 uppercase block mb-1">
                  {partner.officeLocation}
                </span>
                <h3 className="font-serif text-lg font-bold text-[#111111] tracking-tight group-hover:text-[#002D72] transition-colors">
                  {partner.name}
                </h3>
                <p className="text-slate-500 text-xs mt-1 mb-4 flex-1">
                  {partner.role}
                </p>

                {/* Primary expertise list */}
                <div className="flex flex-wrap gap-1 pt-3 border-t border-gray-100">
                  {partner.expertise.slice(0, 2).map((exp, i) => (
                    <span
                      key={i}
                      className="bg-slate-50 border border-gray-100 text-slate-500 text-[10px] font-mono px-2 py-0.5"
                    >
                      {exp}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Empty State */}
          {filteredPartners.length === 0 && (
            <div className="col-span-full py-16 text-center border border-dashed border-gray-200">
              <p className="text-slate-500 text-sm">No partners match the selected filters.</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedExpertise('All');
                }}
                className="mt-4 text-xs font-mono uppercase text-[#002D72] border-b border-[#002D72] pb-0.5 cursor-pointer font-bold"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

      </div>

      {/* Partner Bio Modal overlay */}
      <AnimatePresence>
        {selectedPartner && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPartner(null)}
              className="fixed inset-0 bg-slate-900/60 z-50 cursor-pointer backdrop-blur-xs"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="fixed inset-x-4 top-10 bottom-10 md:inset-x-20 lg:inset-x-32 xl:inset-x-48 md:top-20 md:bottom-20 bg-white text-[#111111] shadow-2xl z-50 overflow-hidden flex flex-col md:flex-row max-w-5xl mx-auto border border-gray-100"
            >
              {/* Left Side: Photo (on mobile, top, on desktop, left column) */}
              <div className="relative w-full md:w-2/5 h-48 md:h-auto bg-slate-50 flex-shrink-0">
                <img
                  src={selectedPartner.photoUrl}
                  alt={selectedPartner.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:hidden" />
                
                {/* Floating Office & name overlay for mobile */}
                <div className="absolute bottom-4 left-4 text-white md:hidden">
                  <span className="text-[10px] font-mono tracking-widest uppercase opacity-80 block">
                    {selectedPartner.role}
                  </span>
                  <h3 className="text-xl font-serif font-bold">
                    {selectedPartner.name}
                  </h3>
                </div>
              </div>

              {/* Right Side: Bio text */}
              <div className="flex-1 p-8 lg:p-12 overflow-y-auto flex flex-col relative">
                {/* Close Button */}
                <button
                  id="close-partner-modal-btn"
                  onClick={() => setSelectedPartner(null)}
                  className="absolute right-6 top-6 w-9 h-9 rounded-full bg-slate-50 hover:bg-[#002D72] hover:text-white text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Desktop Header */}
                <div className="hidden md:block border-b border-gray-150 pb-6 mb-6">
                  <span className="font-mono text-[10px] tracking-widest text-[#002D72] uppercase font-bold">
                    {selectedPartner.role}
                  </span>
                  <h3 className="text-3xl font-serif text-[#111111] mt-1">
                    {selectedPartner.name}
                  </h3>
                  <div className="flex items-center space-x-4 text-xs text-slate-500 mt-2">
                    <span className="flex items-center">
                      <MapPin className="w-3.5 h-3.5 mr-1 text-[#002D72]" />
                      {selectedPartner.officeLocation}
                    </span>
                    <span>&middot;</span>
                    <a
                      href={`mailto:${selectedPartner.email}`}
                      className="flex items-center hover:text-[#002D72] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 mr-1 text-[#002D72]" />
                      {selectedPartner.email}
                    </a>
                  </div>
                </div>

                {/* Bio text */}
                <div className="space-y-6 flex-1 text-sm text-slate-600 leading-relaxed">
                  <div>
                    <h4 className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase mb-2">
                      Professional Biography
                    </h4>
                    <p className="font-sans font-light">
                      {selectedPartner.bio}
                    </p>
                  </div>

                  {/* Expertise Tags */}
                  <div>
                    <h4 className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase mb-3">
                      Expertise & Advisories
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedPartner.expertise.map((exp, i) => (
                        <span
                          key={i}
                          className="bg-slate-50 text-slate-700 text-xs px-3 py-1 border border-gray-100"
                        >
                          {exp}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Experience timeline */}
                  <div>
                    <h4 className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase mb-3 flex items-center">
                      <Briefcase className="w-3.5 h-3.5 mr-1 text-[#002D72]" />
                      Prior Engagements
                    </h4>
                    <ul className="space-y-2 text-xs">
                      {selectedPartner.previousExperience.map((exp, i) => (
                        <li key={i} className="flex items-start text-slate-600 font-light">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#002D72] mt-1.5 mr-2.5 flex-shrink-0" />
                          <span>{exp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Education */}
                  <div>
                    <h4 className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase mb-2 flex items-center">
                      <GraduationCap className="w-3.5 h-3.5 mr-1 text-[#002D72]" />
                      Credentials & Education
                    </h4>
                    <p className="text-xs text-slate-500 font-sans pl-4.5 italic">
                      {selectedPartner.education}
                    </p>
                  </div>
                </div>

                {/* Mobile contact footer */}
                <div className="border-t border-gray-100 pt-6 mt-8 md:hidden flex flex-col gap-3">
                  <div className="flex items-center text-xs text-slate-500 gap-4">
                    <span className="flex items-center">
                      <MapPin className="w-3.5 h-3.5 mr-1" />
                      {selectedPartner.officeLocation}
                    </span>
                    <a href={`mailto:${selectedPartner.email}`} className="flex items-center hover:text-[#002D72]">
                      <Mail className="w-3.5 h-3.5 mr-1" />
                      {selectedPartner.email}
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
