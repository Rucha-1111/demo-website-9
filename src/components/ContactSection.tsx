import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Clock, ArrowRight, CheckCircle, ShieldAlert } from 'lucide-react';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [division, setDivision] = useState('Strategy & Growth');
  const [region, setRegion] = useState('EMEA');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && message) {
      setIsSubmitting(true);
      // Simulate professional server-side API call
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
      }, 1500);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setName('');
    setEmail('');
    setCompany('');
    setMessage('');
  };

  const intakeLines = [
    { label: 'Strategic Inquiries', phone: '+41 44 200 4801', email: 'advisory@apexstrategy.com' },
    { label: 'Media & Research', phone: '+1 (212) 555-0182', email: 'press@apexstrategy.com' },
    { label: 'Talent Acquisition', phone: '+44 20 7946 0955', email: 'careers@apexstrategy.com' }
  ];

  return (
    <section id="contact" className="py-24 lg:py-32 bg-white text-[#111111] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Global Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Left Column: Core intake contacts (5 cols) */}
          <div className="lg:col-span-5 space-y-12">
            <div>
              <span className="font-mono text-xs font-semibold tracking-[0.3em] text-[#002D72] uppercase block mb-3">
                Engagement Desk
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-[#111111] tracking-tight">
                Initiate Consultation
              </h2>
              <p className="text-slate-600 text-sm mt-4 leading-relaxed font-sans max-w-sm font-light">
                Connect with our global client coordination teams to schedule a structural diagnostic or explore strategic capabilities.
              </p>
            </div>

            {/* Intake list detail card */}
            <div className="space-y-6 pt-8 border-t border-gray-200">
              <h4 className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase mb-4">
                Specialized Inbound Channels
              </h4>

              {intakeLines.map((line, idx) => (
                <div key={idx} className="space-y-1 border-l-2 border-[#002D72] pl-4 py-0.5">
                  <span className="text-xs font-mono text-[#002D72] font-semibold block">{line.label}</span>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 text-xs font-mono">
                    <a href={`tel:${line.phone}`} className="text-slate-600 hover:text-[#002D72] transition-colors">{line.phone}</a>
                    <span className="hidden sm:inline text-slate-300">|</span>
                    <a href={`mailto:${line.email}`} className="text-slate-600 hover:text-[#002D72] transition-colors">{line.email}</a>
                  </div>
                </div>
              ))}
            </div>

            {/* Privacy Compliance disclosure */}
            <div className="p-5 bg-slate-50 border border-gray-150 text-[11px] text-slate-500 leading-relaxed max-w-sm font-light">
              <span className="font-mono font-bold text-[#002D72] block mb-1 uppercase">Regulatory Notice</span>
              Information submitted via this portal is processed in alignment with SOC-2 data standards and global GDPR guidelines. Transmitted messages are handled securely within our encrypted Zurich client storage labs.
            </div>
          </div>

          {/* Right Column: Interactive Form or Success feedback (7 cols) */}
          <div className="lg:col-span-7 bg-slate-50 border border-gray-150 p-8 lg:p-12 shadow-xs relative min-h-[500px]">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <h3 className="text-xl font-serif text-[#111111] mb-6">
                    Professional Briefing Form
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="text-xs font-mono tracking-wider uppercase text-slate-500 block mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-white border border-gray-200 focus:border-[#002D72] text-sm p-3 outline-none text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-mono tracking-wider uppercase text-slate-500 block mb-2">
                        Business Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white border border-gray-200 focus:border-[#002D72] text-sm p-3 outline-none text-slate-800"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="text-xs font-mono tracking-wider uppercase text-slate-500 block mb-2">
                        Organization / Company
                      </label>
                      <input
                        type="text"
                        value={company}
                        placeholder="e.g. Acme Corporation"
                        onChange={(e) => setCompany(e.target.value)}
                        className="w-full bg-white border border-gray-200 focus:border-[#002D72] text-sm p-3 outline-none text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-mono tracking-wider uppercase text-slate-500 block mb-2">
                        Advisory Division Interest
                      </label>
                      <select
                        value={division}
                        onChange={(e) => setDivision(e.target.value)}
                        className="w-full bg-white border border-gray-200 focus:border-[#002D72] text-sm p-3 outline-none text-slate-700"
                      >
                        <option>Strategy & Growth</option>
                        <option>Digital & Artificial Intelligence</option>
                        <option>Operations & Performance</option>
                        <option>Sustainability & ESG Advisory</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-mono tracking-wider uppercase text-slate-500 block mb-2">
                      Preferred Contact Location
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['Americas (NY/SF)', 'EMEA (Zurich/London/Dubai)', 'APAC (Tokyo/Singapore)'].map((reg) => (
                        <button
                          key={reg}
                          type="button"
                          onClick={() => setRegion(reg)}
                          className={`text-xs font-mono px-3.5 py-1.5 border transition-all cursor-pointer ${
                            region === reg
                              ? 'bg-[#002D72] text-white border-[#002D72] font-bold'
                              : 'bg-white text-slate-500 border-gray-200 hover:text-[#002D72] hover:border-[#002D72]'
                          }`}
                        >
                          {reg}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-mono tracking-wider uppercase text-slate-500 block mb-2">
                      Inquiry Narrative *
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Outline your strategic objectives or operational bottleneck..."
                      className="w-full bg-white border border-gray-200 focus:border-[#002D72] text-sm p-3 outline-none text-slate-800 font-sans font-light"
                    />
                  </div>

                  <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400 italic">
                      * Required inputs
                    </span>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex items-center space-x-2 bg-[#002D72] hover:bg-[#111111] text-white text-xs font-bold tracking-widest uppercase px-6 py-3 transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Transmitting Brief...</span>
                      ) : (
                        <>
                          <span>Transmit Briefing</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="contact-success"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="flex flex-col items-center justify-center text-center py-16 space-y-6"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 animate-pulse">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-2xl font-serif text-[#111111]">
                      Transmission Confirmed
                    </h3>
                    <p className="text-slate-500 text-xs max-w-sm leading-relaxed mx-auto font-light">
                      Your strategic briefing has been received and routed securely to the <span className="text-[#002D72] font-semibold">{division}</span> engagement desk.
                    </p>
                  </div>

                  {/* Summary card printout */}
                  <div className="bg-white border border-gray-150 p-6 max-w-md w-full text-left space-y-3.5 text-xs font-mono shadow-xs">
                    <span className="text-slate-400 uppercase block border-b border-gray-100 pb-2">TRANSMITTED SUMMARY</span>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Sender:</span>
                      <span className="text-slate-800 font-sans font-semibold">{name}</span>
                    </div>
                    {company && (
                      <div className="flex justify-between">
                        <span className="text-slate-400">Corporate:</span>
                        <span className="text-slate-800 font-sans font-semibold">{company}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-slate-400">Region:</span>
                      <span className="text-slate-800 font-semibold">{region}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Desk:</span>
                      <span className="text-[#002D72] font-semibold">{division}</span>
                    </div>
                  </div>

                  <p className="text-slate-400 text-[10px] leading-relaxed max-w-sm font-sans mx-auto pt-4 font-light">
                    An confirmation token has been logged under ID <span className="font-mono text-[#002D72]">APX-{Math.floor(100000 + Math.random() * 900000)}</span>. A regional coordinating director will initiate callback within 2 hours.
                  </p>

                  <button
                    onClick={handleReset}
                    className="text-[#002D72] hover:text-[#111111] text-xs font-mono uppercase border-b border-[#002D72] pb-0.5 pt-4 cursor-pointer font-bold"
                  >
                    Transmit another brief
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
