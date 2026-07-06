/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ServicesSection from './components/ServicesSection';
import IndustriesSection from './components/IndustriesSection';
import PartnersSection from './components/PartnersSection';
import InsightsSection from './components/InsightsSection';
import CareersSection from './components/CareersSection';
import OfficesSection from './components/OfficesSection';
import ContactSection from './components/ContactSection';
import { Compass, Cpu, TrendingUp, Leaf, ArrowRight, ArrowDown } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');

  // Track scroll position to update header highlighting
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      const sections = ['services', 'industries', 'partners', 'insights', 'careers', 'offices', 'contact'];

      // If close to top, highlight hero
      if (window.scrollY < 200) {
        setActiveSection('hero');
        return;
      }

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('hero');
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
        setActiveSection(sectionId);
      }
    }
  };

  const trustLogos = [
    { name: 'Zurich Bank', industry: 'Financial Services' },
    { name: 'Metals Europe', industry: 'Industrial Materials' },
    { name: 'Biolabs Int', industry: 'Healthcare Systems' },
    { name: 'Transit Corp', industry: 'Global Logistics' },
    { name: 'Apex Labs', industry: 'Advanced Computing' }
  ];

  return (
    <div className="bg-slate-50 min-h-screen text-slate-900 overflow-x-hidden antialiased flex flex-col justify-between">
      {/* Sticky Header */}
      <Header activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        
        {/* Majestic Hero Section */}
        <section
          id="hero"
          className="relative min-h-screen bg-white text-[#111111] flex flex-col justify-center pt-24 pb-16 lg:py-0 overflow-hidden border-b border-gray-100"
        >
          {/* Subtle grid background */}
          <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#002D72_1px,transparent_1px),linear-gradient(to_bottom,#002D72_1px,transparent_1px)] [background-size:3rem_3rem]" />
          
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 w-full flex flex-col justify-center flex-grow">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Hero Copy (8 cols) */}
              <div className="lg:col-span-8 space-y-8 text-left mt-8 lg:mt-0">
                <span className="font-mono text-xs font-semibold tracking-[0.3em] text-[#002D72] uppercase block">
                  APEX STRATEGY GROUP &middot; EST 1998
                </span>
                
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-[#111111] leading-[1.1] tracking-tight">
                  Guiding Strategic <br className="hidden sm:inline" />
                  <span className="text-[#002D72] font-normal italic">Clarity</span> in Complexity.
                </h1>
                
                <p className="text-slate-600 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed font-sans font-light">
                  We partner with executive boards, investment networks, and sovereign institutions to solve intense macroeconomic challenges, deploy custom AI systems, and structure decarbonization pathways.
                </p>

                {/* Hero CTAs */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button
                    onClick={() => handleNavigate('services')}
                    className="flex items-center justify-center space-x-2 bg-[#002D72] hover:bg-[#111111] text-white text-xs font-bold uppercase tracking-widest px-8 py-4 transition-all cursor-pointer shadow-sm"
                  >
                    <span>Our Capabilities</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleNavigate('contact')}
                    className="flex items-center justify-center space-x-2 border border-gray-200 hover:border-[#002D72] text-[#111111] text-xs font-semibold tracking-wider uppercase px-8 py-4 transition-all cursor-pointer"
                  >
                    <span>Request Consultation</span>
                  </button>
                </div>
              </div>

              {/* Decorative side badge (4 cols) */}
              <div className="lg:col-span-4 hidden lg:flex flex-col space-y-6 border-l border-gray-100 pl-10">
                <div className="space-y-1">
                  <span className="text-slate-400 font-mono text-[9px] tracking-widest uppercase block">HQ INCOMING</span>
                  <span className="text-[#111111] text-base font-serif">Zurich, Switzerland</span>
                </div>
                <div className="space-y-1">
                  <span className="text-slate-400 font-mono text-[9px] tracking-widest uppercase block">PRACTITIONERS</span>
                  <span className="text-[#111111] text-base font-serif">180+ Partners & Analysts</span>
                </div>
                <div className="space-y-1">
                  <span className="text-slate-400 font-mono text-[9px] tracking-widest uppercase block">ADVISORY VOLUME</span>
                  <span className="text-[#111111] text-base font-serif">$12.4B Transactions Guided</span>
                </div>
              </div>

            </div>

            {/* Down Indicator */}
            <div className="mt-16 lg:absolute lg:bottom-12 lg:left-12 flex items-center space-x-3 text-slate-400 font-mono text-[10px] tracking-widest uppercase">
              <span>Scroll to navigate</span>
              <div className="w-6 h-6 rounded-full border border-gray-200 flex items-center justify-center animate-bounce">
                <ArrowDown className="w-3 h-3 text-slate-500" />
              </div>
            </div>
          </div>
        </section>

        {/* Minimal Client Logo Strip */}
        <div className="bg-white border-b border-gray-100 py-10">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <span className="text-center font-mono text-[9px] font-bold tracking-widest text-[#002D72] uppercase block mb-6">
              REPRESENTATIVE SECTOR ENGAGEMENTS
            </span>
            <div className="flex flex-wrap items-center justify-between gap-6 md:gap-12 opacity-80">
              {trustLogos.map((logo, idx) => (
                <div key={idx} className="flex flex-col items-center flex-1 min-w-[120px] text-center">
                  <span className="font-serif font-bold text-slate-800 text-base tracking-tight block">
                    {logo.name}
                  </span>
                  <span className="text-[9px] font-mono text-slate-400 tracking-wider uppercase">
                    {logo.industry}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Services capabilities bento */}
        <ServicesSection />

        {/* Industries specialization and dynamic sector overlay drawer */}
        <IndustriesSection />

        {/* Partner bios and search/filters */}
        <PartnersSection />

        {/* Thought Leadership reports grid and reading modal */}
        <InsightsSection />

        {/* Careers values pillars and apply modal */}
        <CareersSection />

        {/* Interactive office map network */}
        <OfficesSection />

        {/* Consultation secure form intake panel */}
        <ContactSection />

      </main>

      {/* Site Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
