import React, { useState } from 'react';
import { INSIGHTS_DATA } from '../data';
import { Insight } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, Calendar, Clock, ArrowRight, X, User, Share2, Bookmark } from 'lucide-react';

export default function InsightsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedInsight, setSelectedInsight] = useState<Insight | null>(null);
  const [savedArticles, setSavedArticles] = useState<string[]>([]);
  const [isShared, setIsShared] = useState<string | null>(null);

  const categories = ['All', 'Digital & Technology', 'Sustainability & ESG', 'Operations', 'Financial Services'];

  const filteredInsights = INSIGHTS_DATA.filter((insight) => {
    const matchesCategory = activeCategory === 'All' || insight.category === activeCategory;
    const matchesSearch =
      insight.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      insight.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      insight.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      insight.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  const featuredInsight = INSIGHTS_DATA.find((i) => i.featured) || INSIGHTS_DATA[0];

  const handleSaveToggle = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedArticles((prev) =>
      prev.includes(id) ? prev.filter((artId) => artId !== id) : [...prev, id]
    );
  };

  const handleShare = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setIsShared(id);
    setTimeout(() => setIsShared(null), 3000);
  };

  return (
    <section id="insights" className="py-24 lg:py-32 bg-white text-[#111111] border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Heading */}
        <div className="mb-16 lg:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <span className="font-mono text-xs font-semibold tracking-[0.3em] text-[#002D72] uppercase block mb-3">
              Thought Leadership
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#111111] tracking-tight">
              The Apex Quarterly
            </h2>
          </div>
          <p className="text-slate-600 text-sm md:text-base max-w-sm leading-relaxed">
            Rigorous analysis, research briefings, and strategic frameworks addressing tectonic shifts in commerce, technology, and carbon finance.
          </p>
        </div>

        {/* Featured Article Block */}
        {activeCategory === 'All' && searchQuery === '' && featuredInsight && (
          <div
            id="featured-insight-card"
            onClick={() => setSelectedInsight(featuredInsight)}
            className="group grid grid-cols-1 lg:grid-cols-12 bg-white border border-gray-150 shadow-sm mb-20 cursor-pointer overflow-hidden relative"
          >
            {/* Featured Image Col */}
            <div className="lg:col-span-7 h-[300px] sm:h-[400px] lg:h-auto bg-slate-50 overflow-hidden relative">
              <img
                src={featuredInsight.bgImage}
                alt={featuredInsight.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-[#002D72] text-white text-[10px] font-mono tracking-widest uppercase px-3 py-1">
                FEATURED REPORT
              </div>
            </div>

            {/* Featured Copy Col */}
            <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-between bg-slate-50/30">
              <div className="space-y-6">
                {/* Meta details */}
                <div className="flex items-center space-x-4 text-xs font-mono text-slate-500">
                  <span className="uppercase text-[#002D72] font-bold">{featuredInsight.category}</span>
                  <span>&middot;</span>
                  <span className="flex items-center">
                    <Clock className="w-3.5 h-3.5 mr-1" />
                    {featuredInsight.readingTime}
                  </span>
                </div>

                {/* Title and summary */}
                <h3 className="text-2xl lg:text-3xl font-serif text-[#111111] leading-tight group-hover:text-[#002D72] transition-colors">
                  {featuredInsight.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed font-light">
                  {featuredInsight.summary}
                </p>
              </div>

              {/* Author details and actions */}
              <div className="border-t border-gray-150 pt-8 mt-8 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-slate-600 border border-gray-200">
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-slate-900 block">{featuredInsight.author}</span>
                    <span className="text-[10px] text-slate-500 block">{featuredInsight.authorRole}</span>
                  </div>
                </div>

                {/* Icons row */}
                <div className="flex items-center space-x-3 text-slate-400">
                  <button
                    onClick={(e) => handleSaveToggle(featuredInsight.id, e)}
                    className={`hover:text-[#002D72] p-1.5 transition-colors cursor-pointer ${
                      savedArticles.includes(featuredInsight.id) ? 'text-[#002D72]' : ''
                    }`}
                    title="Bookmark"
                  >
                    <Bookmark className="w-4 h-4 fill-current text-current" />
                  </button>
                  <button
                    onClick={(e) => handleShare(featuredInsight.id, e)}
                    className="hover:text-[#002D72] p-1.5 transition-colors cursor-pointer relative"
                    title="Share"
                  >
                    <Share2 className="w-4 h-4" />
                    {isShared === featuredInsight.id && (
                      <span className="absolute bottom-full right-0 bg-[#111111] text-white text-[9px] font-mono px-2 py-1 shadow -translate-y-1 block whitespace-nowrap">
                        Link copied!
                      </span>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Categories, Search, Filters */}
        <div className="border-b border-gray-150 pb-8 mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          
          {/* Categories Horizontal Scroll */}
          <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs font-mono px-4 py-2 transition-all cursor-pointer border ${
                  activeCategory === cat
                    ? 'bg-[#002D72] text-white border-[#002D72] font-bold'
                    : 'bg-white text-slate-600 border-gray-200 hover:text-[#002D72] hover:border-[#002D72]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Real-time Search Input */}
          <div className="relative w-full lg:max-w-xs">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search reports or authors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-gray-200 focus:border-[#002D72] text-sm py-2 pl-10 pr-4 outline-none text-[#111111] placeholder-slate-400"
            />
          </div>
        </div>

        {/* Secondary Insights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredInsights.map((insight) => {
            const isSaved = savedArticles.includes(insight.id);
            return (
              <article
                key={insight.id}
                id={`insight-card-${insight.id}`}
                onClick={() => setSelectedInsight(insight)}
                className="group bg-white border border-gray-150 shadow-xs flex flex-col justify-between overflow-hidden cursor-pointer hover:shadow-sm transition-shadow"
              >
                {/* Thumbnail Image */}
                <div className="h-48 bg-slate-50 overflow-hidden relative">
                  <img
                    src={insight.bgImage}
                    alt={insight.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 bg-white border border-gray-100 text-[#002D72] text-[9px] font-mono font-bold uppercase px-2 py-0.5 shadow-sm">
                    {insight.category}
                  </span>
                </div>

                {/* Content body */}
                <div className="p-6 flex flex-col flex-1 justify-between bg-slate-50/10">
                  <div>
                    {/* Meta */}
                    <div className="flex items-center space-x-3 text-[10px] font-mono text-slate-400 mb-3">
                      <span>{insight.date}</span>
                      <span>&middot;</span>
                      <span className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {insight.readingTime}
                      </span>
                    </div>

                    <h4 className="font-serif text-lg text-[#111111] leading-snug group-hover:text-[#002D72] transition-colors line-clamp-2 mb-3">
                      {insight.title}
                    </h4>
                    <p className="text-slate-600 text-xs leading-relaxed line-clamp-3 mb-6 font-light">
                      {insight.summary}
                    </p>
                  </div>

                  {/* Card bottom border */}
                  <div className="border-t border-gray-100 pt-4 flex items-center justify-between text-xs mt-auto">
                    <span className="font-semibold text-slate-800">{insight.author}</span>
                    
                    {/* Share / Save buttons */}
                    <div className="flex items-center space-x-2 text-slate-400">
                      <button
                        onClick={(e) => handleSaveToggle(insight.id, e)}
                        className={`hover:text-[#002D72] p-1 transition-colors cursor-pointer ${
                          isSaved ? 'text-[#002D72]' : ''
                        }`}
                        title="Bookmark"
                      >
                        <Bookmark className="w-3.5 h-3.5 fill-current text-current" />
                      </button>
                      <button
                        onClick={(e) => handleShare(insight.id, e)}
                        className="hover:text-[#002D72] p-1 transition-colors cursor-pointer relative"
                        title="Share"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        {isShared === insight.id && (
                          <span className="absolute bottom-full right-0 bg-[#111111] text-white text-[9px] font-mono px-2 py-1 shadow -translate-y-1 block whitespace-nowrap z-20">
                            Copied!
                          </span>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          {filteredInsights.length === 0 && (
            <div className="col-span-full py-16 text-center border border-dashed border-gray-200">
              <p className="text-slate-500 text-sm">No analysis reports match your filter criteria.</p>
              <button
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
                className="mt-4 text-xs font-mono uppercase text-[#002D72] border-b border-[#002D72] pb-0.5 cursor-pointer font-bold"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

      </div>

      {/* Full-Text Reading Modal Overlay */}
      <AnimatePresence>
        {selectedInsight && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedInsight(null)}
              className="fixed inset-0 bg-slate-900/60 z-50 cursor-pointer backdrop-blur-xs"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              className="fixed inset-x-4 top-6 bottom-6 md:inset-x-20 lg:inset-x-32 xl:inset-x-48 md:top-12 md:bottom-12 bg-white text-[#111111] shadow-2xl z-50 overflow-hidden flex flex-col max-w-4xl mx-auto border border-gray-100"
            >
              {/* Image banner */}
              <div className="relative h-48 md:h-64 flex-shrink-0 bg-slate-50">
                <img
                  src={selectedInsight.bgImage}
                  alt={selectedInsight.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 to-transparent" />
                <button
                  id="close-reading-modal-btn"
                  onClick={() => setSelectedInsight(null)}
                  className="absolute right-6 top-6 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/40 text-white flex items-center justify-center transition-all cursor-pointer shadow-lg"
                  aria-label="Close article"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Overlaid details */}
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="font-mono text-[9px] tracking-widest uppercase bg-white/20 backdrop-blur-md px-2.5 py-1 inline-block mb-3">
                    {selectedInsight.category}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-serif text-white tracking-tight">
                    {selectedInsight.title}
                  </h3>
                </div>
              </div>

              {/* Scrollable content body */}
              <div className="flex-1 overflow-y-auto p-8 lg:p-12">
                
                {/* Author Metadata rail */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 pb-6 mb-8 gap-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-700 border border-gray-200">
                      <User className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-slate-900 block">{selectedInsight.author}</span>
                      <span className="text-[10px] text-slate-500 block">{selectedInsight.authorRole}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 text-xs text-slate-400 font-mono">
                    <span>{selectedInsight.date}</span>
                    <span>&middot;</span>
                    <span className="flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1" />
                      {selectedInsight.readingTime}
                    </span>
                  </div>
                </div>

                {/* Article body paragraphs */}
                <div className="space-y-6 text-slate-700 text-sm md:text-base leading-relaxed font-sans max-w-3xl">
                  {/* Summary Callout block */}
                  <p className="text-lg font-serif italic text-slate-800 border-l-3 border-[#002D72] pl-6 py-1 bg-slate-50 mb-8">
                    {selectedInsight.summary}
                  </p>

                  {/* Paragraphs */}
                  {selectedInsight.content.map((paragraph, index) => (
                    <p key={index} className="font-light">{paragraph}</p>
                  ))}
                </div>

                {/* Article tags */}
                <div className="mt-12 pt-8 border-t border-gray-100">
                  <div className="flex flex-wrap gap-1.5">
                    {selectedInsight.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-slate-50 border border-gray-100 text-slate-600 text-xs font-mono px-3 py-1"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action footer */}
              <div className="border-t border-gray-100 bg-slate-50/50 p-6 flex items-center justify-between flex-shrink-0">
                <button
                  id="modal-bookmark-btn"
                  onClick={(e) => handleSaveToggle(selectedInsight.id, e)}
                  className="flex items-center space-x-2 text-xs font-mono font-bold text-slate-700 hover:text-[#002D72] transition-colors cursor-pointer"
                >
                  <Bookmark className={`w-4 h-4 ${savedArticles.includes(selectedInsight.id) ? 'fill-[#002D72] text-[#002D72]' : ''}`} />
                  <span>{savedArticles.includes(selectedInsight.id) ? 'Saved' : 'Save for offline'}</span>
                </button>

                <button
                  id="close-reading-footer-btn"
                  onClick={() => setSelectedInsight(null)}
                  className="bg-[#002D72] hover:bg-[#111111] text-white text-xs font-bold uppercase tracking-widest px-5 py-2.5 transition-colors cursor-pointer"
                >
                  Finished Reading
                </button>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
