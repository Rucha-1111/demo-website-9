import React, { useState } from 'react';
import { CAREERS_DATA } from '../data';
import { CareerJob } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, MapPin, X, FileText, CheckCircle, Upload, ArrowRight, BookOpen, Star } from 'lucide-react';

export default function CareersSection() {
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [selectedJob, setSelectedJob] = useState<CareerJob | null>(null);
  const [showApplyModal, setShowApplyModal] = useState(false);

  // Application form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [fileName, setFileName] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Departments for filtering
  const departments = ['All', 'Strategy', 'Digital & Tech', 'Operations', 'Sustainability'];

  const filteredJobs = CAREERS_DATA.filter((job) => {
    return selectedDept === 'All' || job.department === selectedDept;
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email) {
      setIsSubmitted(true);
      // clear form after timeout
      setTimeout(() => {
        setIsSubmitted(false);
        setShowApplyModal(false);
        setSelectedJob(null);
        setName('');
        setEmail('');
        setResumeText('');
        setCoverLetter('');
        setFileName(null);
      }, 4000);
    }
  };

  const values = [
    {
      title: 'Meritocracy of Ideas',
      desc: 'We strip away traditional corporate titles and hierarchy during problem-solving sessions. The best, most robust, data-backed idea wins—regardless of whether it originates from a Junior Analyst or a Senior Managing Partner.'
    },
    {
      title: 'Intellectual Rigor',
      desc: 'We do not trade in vague templates or standardized consulting jargon. We construct custom, empirical diagnostics, write high-performance analytics engines, and build credible strategy pathways grounded in mathematics.'
    },
    {
      title: 'Absolute Client Candor',
      desc: 'We serve as trusted, neutral counselors. This means having the professional courage to deliver difficult assessments and point out structural flaws in existing operations, rather than simply validating safe consensus.'
    }
  ];

  return (
    <section id="careers" className="py-24 lg:py-32 bg-slate-50 text-[#111111] border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Heading */}
        <div className="mb-16 lg:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <span className="font-mono text-xs font-semibold tracking-[0.3em] text-[#002D72] uppercase block mb-3">
              Join Our Network
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#111111] tracking-tight">
              Build Elite Expertise
            </h2>
          </div>
          <p className="text-slate-600 text-sm md:text-base max-w-sm leading-relaxed">
            We actively recruit outstanding problem-solvers, software systems developers, and sustainability analysts who seek high autonomy and complex strategic challenges.
          </p>
        </div>

        {/* Culture & Values Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {values.map((val, idx) => (
            <div key={idx} className="bg-white border border-gray-150 p-8 flex flex-col justify-between shadow-xs hover:border-[#002D72]/40 transition-colors">
              <div className="space-y-4">
                <div className="w-8 h-8 rounded-full bg-slate-50 border border-gray-100 flex items-center justify-center text-[#002D72]">
                  <Star className="w-4 h-4 fill-current text-current" />
                </div>
                <h3 className="text-xl font-serif font-bold tracking-tight text-[#111111]">
                  {val.title}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed font-light">
                  {val.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Career Opportunities Subtitle */}
        <div className="border-t border-gray-200 pt-16 mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-serif text-[#111111] tracking-tight">
                Current Opportunities
              </h3>
              <p className="text-slate-400 text-xs mt-1">
                Explore open practices across our regional advisory hubs.
              </p>
            </div>

            {/* Department filters */}
            <div className="flex flex-wrap gap-1.5">
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setSelectedDept(dept)}
                  className={`text-[10px] font-mono uppercase px-3.5 py-1.5 transition-all border cursor-pointer ${
                    selectedDept === dept
                      ? 'bg-[#002D72] text-white border-[#002D72] font-bold'
                      : 'bg-white text-slate-500 border-gray-200 hover:text-[#002D72] hover:border-[#002D72]'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Open Roles list */}
        <div className="space-y-4">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              id={`job-card-${job.id}`}
              onClick={() => setSelectedJob(job)}
              className="group bg-white border border-gray-150 hover:border-[#002D72]/40 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 cursor-pointer transition-all shadow-xs"
            >
              <div className="space-y-2">
                <div className="flex items-center space-x-3 text-xs text-slate-400 font-mono">
                  <span className="uppercase text-[#002D72] font-semibold">{job.department}</span>
                  <span>&middot;</span>
                  <span className="flex items-center">
                    <MapPin className="w-3.5 h-3.5 mr-1 text-[#002D72]" />
                    {job.location}
                  </span>
                </div>
                <h4 className="text-xl font-serif text-[#111111] group-hover:text-[#002D72] transition-colors">
                  {job.title}
                </h4>
                <p className="text-slate-500 text-xs max-w-2xl line-clamp-1 leading-relaxed font-light">
                  {job.description}
                </p>
              </div>

              <div className="flex items-center space-x-2 text-xs font-mono font-bold tracking-wider uppercase text-[#002D72] group-hover:text-[#111111] transition-colors">
                <span>View Requirements</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          ))}

          {filteredJobs.length === 0 && (
            <div className="py-12 text-center border border-dashed border-gray-200">
              <p className="text-slate-500 text-sm">No positions available in this division at the moment.</p>
            </div>
          )}
        </div>

      </div>

      {/* Dynamic Job Details Modal overlay */}
      <AnimatePresence>
        {selectedJob && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                if (!showApplyModal) setSelectedJob(null);
              }}
              className="fixed inset-0 bg-slate-900/60 z-50 cursor-pointer backdrop-blur-xs"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 15 }}
              className="fixed inset-x-4 top-10 bottom-10 md:inset-x-20 lg:inset-x-32 xl:inset-x-48 md:top-20 md:bottom-20 bg-white text-[#111111] shadow-2xl z-50 overflow-hidden flex flex-col max-w-4xl mx-auto border border-gray-100"
            >
              {/* Modal Header */}
              <div className="bg-[#002D72] text-white p-8 lg:p-10 flex-shrink-0 relative">
                <button
                  id="close-job-modal-btn"
                  onClick={() => {
                    setSelectedJob(null);
                    setShowApplyModal(false);
                  }}
                  className="absolute right-6 top-6 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center space-x-3 text-xs text-slate-300 font-mono mb-2">
                  <span className="uppercase text-white font-semibold">{selectedJob.department}</span>
                  <span>&middot;</span>
                  <span className="flex items-center">
                    <MapPin className="w-3.5 h-3.5 mr-1 text-white/80" />
                    {selectedJob.location}
                  </span>
                </div>
                <h3 className="text-2xl md:text-3xl font-serif text-white tracking-tight">
                  {selectedJob.title}
                </h3>
              </div>

              {/* Scrollable details view or submit application form overlay */}
              <div className="flex-1 overflow-y-auto p-8 lg:p-10">
                <AnimatePresence mode="wait">
                  {!showApplyModal ? (
                    <motion.div
                      key="details"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-8"
                    >
                      <div>
                        <h4 className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase mb-2">
                          Role Objective
                        </h4>
                        <p className="text-slate-600 text-sm leading-relaxed font-light">
                          {selectedJob.description}
                        </p>
                      </div>

                      {/* Responsibilities */}
                      <div>
                        <h4 className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase mb-4">
                          Core Responsibilities
                        </h4>
                        <ul className="space-y-3.5 text-sm">
                          {selectedJob.responsibilities.map((resp, i) => (
                            <li key={i} className="flex items-start text-slate-600 font-light">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#002D72] mt-2 mr-3 flex-shrink-0" />
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Requirements */}
                      <div>
                        <h4 className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase mb-4">
                          Candidate Requirements
                        </h4>
                        <ul className="space-y-3.5 text-sm">
                          {selectedJob.requirements.map((req, i) => (
                            <li key={i} className="flex items-start text-slate-600 font-light">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#002D72] mt-2 mr-3 flex-shrink-0" />
                              <span className="font-sans font-medium text-slate-800">{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="apply-form"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      {isSubmitted ? (
                        <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
                          <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
                            <CheckCircle className="w-8 h-8" />
                          </div>
                          <h4 className="text-xl font-serif font-bold text-slate-900">
                            Application Transmitted Successfully
                          </h4>
                          <p className="text-slate-500 text-xs max-w-sm leading-relaxed">
                            Thank you for submitting your profile, <span className="font-semibold text-slate-800">{name}</span>. Our Talent Acquisition panel will review your credentials and follow up within 5 business days.
                          </p>
                        </div>
                      ) : (
                        <form onSubmit={handleFormSubmit} className="space-y-6 max-w-2xl mx-auto">
                          <h4 className="text-lg font-serif font-bold text-slate-900 mb-6 border-b border-gray-100 pb-2">
                            Submit Credentials for {selectedJob.title}
                          </h4>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                              <label className="text-xs font-mono tracking-wider uppercase text-slate-500 block mb-2">
                                Full Name *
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
                                Email Address *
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

                          {/* Interactive File Drag & Drop Simulation */}
                          <div>
                            <label className="text-xs font-mono tracking-wider uppercase text-slate-500 block mb-2">
                              CV / Resume * (PDF/DOCX)
                            </label>
                            <div className="border border-dashed border-gray-300 hover:border-[#002D72] transition-colors p-6 text-center bg-slate-50/50 flex flex-col items-center justify-center relative cursor-pointer group">
                              <input
                                type="file"
                                accept=".pdf,.doc,.docx"
                                required
                                onChange={handleFileUpload}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                              />
                              <Upload className="w-7 h-7 text-slate-400 group-hover:text-[#002D72] transition-colors mb-2" />
                              <p className="text-xs text-slate-500 font-semibold mb-1">
                                {fileName ? fileName : 'Drag & drop file, or browse files'}
                              </p>
                              <p className="text-[10px] text-slate-400">
                                Max file size: 10MB
                              </p>
                            </div>
                          </div>

                          <div>
                            <label className="text-xs font-mono tracking-wider uppercase text-slate-500 block mb-2">
                              Professional Summary / Cover Letter
                            </label>
                            <textarea
                              rows={4}
                              value={coverLetter}
                              onChange={(e) => setCoverLetter(e.target.value)}
                              placeholder="Describe your motivation and core values..."
                              className="w-full bg-white border border-gray-200 focus:border-[#002D72] text-sm p-3 outline-none text-slate-800 font-sans font-light"
                            />
                          </div>

                          <div className="flex items-center justify-between border-t border-gray-100 pt-6 mt-8">
                            <button
                              type="button"
                              onClick={() => setShowApplyModal(false)}
                              className="text-slate-500 hover:text-slate-800 text-xs font-mono uppercase cursor-pointer"
                            >
                              Back to criteria
                            </button>
                            <button
                              type="submit"
                              className="bg-[#002D72] hover:bg-[#111111] text-white text-xs font-bold tracking-widest uppercase px-6 py-3 transition-colors cursor-pointer"
                            >
                              Submit Application
                            </button>
                          </div>
                        </form>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Modal Footer (only visible when not active submission screen) */}
              {!showApplyModal && (
                <div className="border-t border-gray-100 p-6 flex items-center justify-between bg-slate-50/50">
                  <span className="text-xs text-slate-400 italic font-light">
                    Referral networks or internal candidates prioritize standard channels.
                  </span>
                  <button
                    id="trigger-application-form-btn"
                    onClick={() => setShowApplyModal(true)}
                    className="bg-[#002D72] hover:bg-[#111111] text-white text-xs font-bold tracking-widest uppercase px-6 py-3 transition-colors cursor-pointer"
                  >
                    Apply for role
                  </button>
                </div>
              )}

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
