import React, { useState } from 'react';
import { ArrowUp, Mail, ExternalLink } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="site-footer" className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Logo and brief summary */}
          <div className="flex flex-col space-y-6">
            <div className="flex items-center space-x-3 text-left">
              <div className="w-9 h-9 bg-white flex items-center justify-center border border-slate-800">
                <span className="font-serif font-bold text-slate-950 text-lg tracking-tight">A</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-white text-base tracking-widest uppercase">APEX</span>
                <span className="text-[10px] font-mono text-slate-500 tracking-[0.25em] uppercase -mt-1">STRATEGY GROUP</span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              We guide executive boards and government entities to unlock structural competitive advantage through deep analysis, technical systems implementation, and strategic clarity.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-white text-xs font-mono font-bold tracking-widest uppercase">Explore</h4>
            <div className="flex flex-col space-y-2 text-sm">
              <button onClick={() => onNavigate('services')} className="text-left hover:text-white transition-colors cursor-pointer">Services</button>
              <button onClick={() => onNavigate('industries')} className="text-left hover:text-white transition-colors cursor-pointer">Industries</button>
              <button onClick={() => onNavigate('partners')} className="text-left hover:text-white transition-colors cursor-pointer">Partner Profiles</button>
              <button onClick={() => onNavigate('insights')} className="text-left hover:text-white transition-colors cursor-pointer">Thought Leadership</button>
              <button onClick={() => onNavigate('careers')} className="text-left hover:text-white transition-colors cursor-pointer">Careers</button>
              <button onClick={() => onNavigate('offices')} className="text-left hover:text-white transition-colors cursor-pointer">Offices</button>
            </div>
          </div>

          {/* Core Offices */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-white text-xs font-mono font-bold tracking-widest uppercase">Key Nodes</h4>
            <div className="flex flex-col space-y-2 text-sm leading-relaxed">
              <div>
                <span className="text-slate-300 font-medium">Zurich (HQ)</span>
                <p className="text-xs text-slate-500">Prime Tower, Hardstrasse 201</p>
              </div>
              <div>
                <span className="text-slate-300 font-medium">New York</span>
                <p className="text-xs text-slate-500">One Vanderbilt Avenue, Floor 58</p>
              </div>
              <div>
                <span className="text-slate-300 font-medium">London</span>
                <p className="text-xs text-slate-500">The Shard, 32 London Bridge St</p>
              </div>
              <div>
                <span className="text-slate-300 font-medium">Singapore</span>
                <p className="text-xs text-slate-500">Marina Bay Financial Centre, Tower 3</p>
              </div>
            </div>
          </div>

          {/* Newsletter subscription */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-white text-xs font-mono font-bold tracking-widest uppercase">Insights Briefing</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Subscribe to the Apex Quarterly briefings for exclusive macro analysis and corporate strategies.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col space-y-2">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Business email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 focus:border-slate-700 text-sm py-2.5 pl-3 pr-10 outline-none text-slate-200 transition-colors"
                  required
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors cursor-pointer"
                  aria-label="Subscribe"
                >
                  <Mail className="w-4 h-4" />
                </button>
              </div>
              {subscribed && (
                <span className="text-[11px] text-emerald-500 transition-all font-medium">
                  Subscription request received. Thank you.
                </span>
              )}
            </form>
          </div>
        </div>

        {/* Bottom border and legal/copyright */}
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 text-xs text-slate-500 text-center md:text-left">
            <span>&copy; {new Date().getFullYear()} Apex Strategy Group. All rights reserved.</span>
            <div className="flex justify-center gap-4">
              <span className="hover:text-slate-400 transition-colors cursor-pointer">Terms of Use</span>
              <span>&middot;</span>
              <span className="hover:text-slate-400 transition-colors cursor-pointer">Privacy Statement</span>
              <span>&middot;</span>
              <span className="hover:text-slate-400 transition-colors cursor-pointer">ESG Reports</span>
            </div>
          </div>

          {/* Back to top */}
          <button
            onClick={handleScrollToTop}
            className="group flex items-center space-x-2 text-xs font-mono font-bold tracking-widest uppercase text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <span>Top</span>
            <div className="w-8 h-8 rounded-full border border-slate-800 flex items-center justify-center group-hover:border-slate-600 transition-colors">
              <ArrowUp className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
