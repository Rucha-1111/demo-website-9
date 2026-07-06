import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Header({ activeSection, onNavigate }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'services', label: 'Services' },
    { id: 'industries', label: 'Industries' },
    { id: 'partners', label: 'Partners' },
    { id: 'insights', label: 'Thought Leadership' },
    { id: 'careers', label: 'Careers' },
    { id: 'offices', label: 'Offices' }
  ];

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      id="site-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-md border-b border-gray-100 ${
        isScrolled ? 'py-4 shadow-sm' : 'py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          id="brand-logo-btn"
          onClick={() => handleNavClick('hero')}
          className="flex items-center space-x-3 group cursor-pointer text-left"
        >
          <div className="w-8 h-8 bg-[#002D72] flex items-center justify-center transition-transform group-hover:scale-105">
            <div className="w-4 h-4 border-2 border-white"></div>
          </div>
          <div className="flex flex-col">
            <span className="font-sans font-black text-[#111111] text-base tracking-tighter uppercase leading-none">APEX</span>
            <span className="text-[9px] font-mono text-slate-500 tracking-[0.2em] uppercase -mt-0.5">STRATEGY</span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden lg:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              onClick={() => handleNavClick(item.id)}
              className={`text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer relative py-2 ${
                activeSection === item.id ? 'text-[#002D72]' : 'text-slate-600 hover:text-[#002D72]'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeNavLine"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#002D72]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Contact CTA Button */}
        <div className="hidden lg:flex items-center">
          <button
            id="contact-cta-btn"
            onClick={() => handleNavClick('contact')}
            className="px-6 py-2.5 bg-[#002D72] text-white text-xs font-bold uppercase tracking-widest transition-all hover:bg-[#111111] hover:scale-102 active:scale-98 cursor-pointer"
          >
            Enquire Now
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          id="mobile-menu-toggle-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-[#111111] p-1 hover:text-slate-600 transition-colors cursor-pointer"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-b border-gray-100"
          >
            <div className="px-6 py-6 flex flex-col space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  id={`mobile-nav-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left text-xs font-semibold uppercase tracking-wider py-2 border-b border-slate-50 ${
                    activeSection === item.id ? 'text-[#002D72] pl-2 border-l-2 border-l-[#002D72]' : 'text-slate-600'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                id="mobile-nav-contact"
                onClick={() => handleNavClick('contact')}
                className="w-full text-center bg-[#002D72] text-white text-xs font-bold uppercase tracking-widest py-3 mt-2"
              >
                Enquire Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
