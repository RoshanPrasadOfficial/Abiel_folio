import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight, Download, Mail, ExternalLink, Briefcase, GraduationCap, ChevronDown, Check, ChevronRight } from 'lucide-react';
import profilePhoto from '@assets/WhatsApp_Image_2026-07-02_at_12.09.10_AM_1783173618483.jpeg';

// Reusable animated reveal component
const Reveal = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { name: 'About', id: 'about' },
    { name: 'Education', id: 'education' },
    { name: 'Experience', id: 'experience' },
    { name: 'Highlights', id: 'highlights' },
    { name: 'Skills', id: 'skills' },
    { name: 'Goals', id: 'goals' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <div className="bg-black text-white min-h-screen font-sans selection:bg-white selection:text-black overflow-x-hidden">
      
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 border-b border-white/0 ${isScrolled ? 'bg-black/90 backdrop-blur-md border-white/10 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <button
            onClick={() => scrollTo('hero')}
            className="font-serif text-xl font-semibold tracking-wider"
            aria-label="Back to top"
          >
            A.T.
          </button>
          
          <div className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.2em] text-gray-400">
            {navLinks.map((link) => (
              <button key={link.id} onClick={() => scrollTo(link.id)} className="hover:text-white transition-colors relative group">
                {link.name}
              </button>
            ))}
          </div>

          <div className="hidden md:block">
            <button onClick={() => scrollTo('contact')} className="text-xs uppercase tracking-widest border border-white/30 px-5 py-2 hover:bg-white hover:text-black transition-all">
              Inquire
            </button>
          </div>

          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(true)} aria-label="Open navigation menu">
            <Menu size={24} strokeWidth={1} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-black z-[60] flex flex-col p-6"
          >
            <div className="flex justify-end">
              <button onClick={() => setMobileMenuOpen(false)} className="text-white p-2" aria-label="Close navigation menu">
                <X size={28} strokeWidth={1} />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center flex-1 gap-8">
              {navLinks.map((link) => (
                <button 
                  key={link.id} 
                  onClick={() => scrollTo(link.id)} 
                  className="text-2xl font-serif tracking-widest uppercase hover:text-gray-400 transition-colors"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section — mobile: full-bleed photo background with overlay text */}
      <section id="hero" className="relative min-h-[100dvh] flex flex-col md:flex-row border-b border-white/10 overflow-hidden">

        {/* Mobile: full-bleed background photo */}
        <div className="absolute inset-0 md:hidden">
          <img
            src={profilePhoto}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-[center_20%] filter grayscale contrast-[1.1] brightness-[0.5]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
        </div>

        {/* Text column */}
        <div className="relative flex-1 flex flex-col justify-end md:justify-center px-6 pt-32 pb-12 md:p-16 lg:p-24 z-10">
          <Reveal>
            <div className="w-12 h-[1px] bg-white mb-6 md:mb-8"></div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="font-serif text-[clamp(3rem,14vw,9rem)] uppercase tracking-tighter leading-[0.9]">
              Abiel<br />Tamang
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-5 md:mt-8 text-lg md:text-3xl font-light tracking-wide text-gray-300 font-serif italic">
              CA Final Student
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="mt-4 md:mt-6 text-[11px] md:text-sm text-gray-400 uppercase tracking-[0.18em] max-w-sm leading-relaxed">
              Aspiring Chartered Accountant &nbsp;·&nbsp; Finance & Taxation Enthusiast
            </p>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-10 md:mt-16 flex flex-col sm:flex-row gap-3 md:gap-4">
              <button className="group flex items-center justify-center gap-3 border border-white bg-white text-black px-7 py-3.5 md:px-8 md:py-4 text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-300 w-full sm:w-auto">
                <span>Download Resume</span>
                <Download size={13} className="group-hover:animate-bounce" />
              </button>
              <button onClick={() => scrollTo('contact')} className="flex items-center justify-center gap-3 border border-white/40 px-7 py-3.5 md:px-8 md:py-4 text-xs uppercase tracking-widest hover:border-white transition-all duration-300 w-full sm:w-auto">
                <span>Contact Me</span>
              </button>
            </div>
          </Reveal>
        </div>

        {/* Desktop: side photo panel */}
        <div className="hidden md:block md:w-1/2 md:h-[100dvh] relative overflow-hidden shrink-0">
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="w-full h-full"
          >
            <img
              src={profilePhoto}
              alt="Abiel Tamang"
              className="w-full h-full object-cover object-[center_30%] filter grayscale contrast-[1.1] brightness-[0.9]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/30 to-transparent" />
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-6 md:left-16 lg:left-24 animate-pulse">
          <ChevronDown className="text-white/40" size={20} strokeWidth={1} />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 md:py-32 bg-[#0a0a0a] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-24">
            <div className="lg:col-span-4">
              <Reveal>
                <h2 className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-3 md:mb-4 flex items-center gap-4">
                  <span className="w-8 h-[1px] bg-gray-500"></span>
                  About Me
                </h2>
                <p className="font-serif text-2xl md:text-4xl leading-tight">
                  Precision <br/><span className="text-gray-500 italic">meets</span> Practice
                </p>
              </Reveal>
            </div>
            
            <div className="lg:col-span-8 text-base md:text-xl font-light leading-relaxed text-gray-300">
              <Reveal delay={0.1}>
                <p className="mb-6 md:mb-8">
                  I am a CA Final student with a strong interest in finance, taxation, auditing, and regulatory compliance. Through my articleship, I have gained practical exposure to direct and indirect taxation, statutory audits, tax audits, accounting, and corporate compliance.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p>
                  I am passionate about developing analytical and problem-solving skills while applying theoretical knowledge to real-world financial scenarios. My objective is to continuously learn, adapt, and contribute effectively as I progress toward becoming a Chartered Accountant.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-16 md:py-32 bg-black border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <Reveal>
            <h2 className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-10 md:mb-16 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-gray-500"></span>
              Academic Foundation
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16">
            <div className="space-y-10 md:space-y-16">
              <Reveal delay={0.1}>
                <div className="group">
                  <h3 className="font-serif text-xl md:text-3xl mb-5 md:mb-6 group-hover:text-gray-300 transition-colors">Chartered Accountancy (CA)</h3>
                  <div className="space-y-4 border-l border-white/10 pl-5 md:pl-6 relative">
                    <div className="absolute top-0 -left-[5px] w-2 h-2 bg-white rounded-full"></div>
                    <div className="flex items-start gap-3 md:gap-4">
                      <span className="text-xs text-gray-500 uppercase tracking-widest mt-1 min-w-[90px] md:min-w-[120px]">Final</span>
                      <span className="text-white text-sm md:text-base">Currently Pursuing</span>
                    </div>
                    <div className="flex items-start gap-3 md:gap-4">
                      <span className="text-xs text-gray-500 uppercase tracking-widest mt-1 min-w-[90px] md:min-w-[120px]">Inter.</span>
                      <span className="text-gray-300 text-sm md:text-base">Cleared <br/><span className="text-xs md:text-sm text-gray-500">Group I: May 2024 | Group II: Sep 2024</span></span>
                    </div>
                    <div className="flex items-start gap-3 md:gap-4">
                      <span className="text-xs text-gray-500 uppercase tracking-widest mt-1 min-w-[90px] md:min-w-[120px]">Found.</span>
                      <span className="text-gray-300 text-sm md:text-base">Cleared <br/><span className="text-xs md:text-sm text-gray-500">December 2022</span></span>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div>
                  <h3 className="font-serif text-xl md:text-3xl mb-2">Bachelor of Commerce</h3>
                  <p className="text-gray-400 text-xs md:text-sm uppercase tracking-widest mb-4">Indira Gandhi National Open University (IGNOU)</p>
                </div>
              </Reveal>
            </div>

            <div className="space-y-10 md:space-y-16">
              <Reveal delay={0.3}>
                <div>
                  <h3 className="font-serif text-xl md:text-3xl mb-2">Higher Secondary</h3>
                  <p className="text-gray-400 text-xs md:text-sm uppercase tracking-widest mb-4">Commerce | Kendriya Vidyalaya, Gangtok</p>
                  <div className="flex justify-between items-center border-b border-white/10 pb-4">
                    <span className="text-gray-500 text-xs md:text-sm">March 2021 – April 2022</span>
                    <span className="font-serif text-lg md:text-xl border border-white/20 px-3 py-1">92%</span>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.4}>
                <div>
                  <h3 className="font-serif text-xl md:text-3xl mb-2">Secondary Education</h3>
                  <p className="text-gray-400 text-xs md:text-sm uppercase tracking-widest mb-4">Class X | Baha'i School, Tadong, Sikkim</p>
                  <div className="flex justify-between items-center border-b border-white/10 pb-4">
                    <span className="text-gray-500 text-xs md:text-sm">April 2019 – June 2020</span>
                    <span className="font-serif text-lg md:text-xl border border-white/20 px-3 py-1">89%</span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-16 md:py-32 bg-[#111] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <Reveal>
            <h2 className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-10 md:mb-16 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-gray-500"></span>
              Articleship Experience
            </h2>
          </Reveal>

          <div className="space-y-12 md:space-y-24">
            <Reveal delay={0.1}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 lg:gap-16 items-start">
                <div className="lg:col-span-4">
                  <h3 className="font-serif text-2xl md:text-4xl mb-2">Anupam Upadhya & Co.</h3>
                  <p className="text-xs text-gray-400 uppercase tracking-[0.2em] mb-4">9 Months – Present</p>
                </div>
                <div className="lg:col-span-8">
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-gray-300 font-light mb-8">
                    <li className="flex items-start gap-3">
                      <ChevronRight size={16} className="mt-1 text-gray-500 shrink-0" />
                      <span>Direct Tax and Indirect Tax compliance</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <ChevronRight size={16} className="mt-1 text-gray-500 shrink-0" />
                      <span>GST return filing</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <ChevronRight size={16} className="mt-1 text-gray-500 shrink-0" />
                      <span>Income Tax Return (ITR) filing</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <ChevronRight size={16} className="mt-1 text-gray-500 shrink-0" />
                      <span>TDS returns and statutory compliance</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <ChevronRight size={16} className="mt-1 text-gray-500 shrink-0" />
                      <span>Tax Audits and Statutory Audits</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <ChevronRight size={16} className="mt-1 text-gray-500 shrink-0" />
                      <span>ROC compliances and corporate filings</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <ChevronRight size={16} className="mt-1 text-gray-500 shrink-0" />
                      <span>Books of accounts and financial statements</span>
                    </li>
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {["Direct Tax", "GST Compliance", "Income Tax", "TDS", "Tax Audit", "Statutory Audit", "ROC Compliance", "Financial Accounting"].map((tag) => (
                      <span key={tag} className="text-[10px] uppercase tracking-widest px-3 py-1 border border-white/20 text-gray-400">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="h-[1px] w-full bg-white/10 my-8 hidden lg:block"></div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 lg:gap-16 items-start">
                <div className="lg:col-span-4">
                  <h3 className="font-serif text-2xl md:text-4xl mb-2">S. Jaykishan</h3>
                  <p className="text-gray-500 text-sm mb-1">Kolkata</p>
                  <p className="text-xs text-gray-400 uppercase tracking-[0.2em] mb-4">10 Months</p>
                </div>
                <div className="lg:col-span-8">
                  <ul className="grid grid-cols-1 gap-4 text-gray-300 font-light mb-8">
                    <li className="flex items-start gap-3">
                      <ChevronRight size={16} className="mt-1 text-gray-500 shrink-0" />
                      <span>Bank audits exposure</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <ChevronRight size={16} className="mt-1 text-gray-500 shrink-0" />
                      <span>Audit procedures, documentation, verification</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <ChevronRight size={16} className="mt-1 text-gray-500 shrink-0" />
                      <span>Auditing standards and financial reporting</span>
                    </li>
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {["Bank Audits", "Audit Documentation", "Financial Verification"].map((tag) => (
                      <span key={tag} className="text-[10px] uppercase tracking-widest px-3 py-1 border border-white/20 text-gray-400">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section id="highlights" className="py-16 md:py-32 bg-black border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <Reveal>
            <h2 className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-10 md:mb-16 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-gray-500"></span>
              Professional Highlights
            </h2>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-white/10">
            {[
              "Articleship in Accounting, Auditing, Taxation & Corporate Compliance",
              "Hands-on Direct & Indirect Tax (GST) exposure",
              "Bank Audit experience",
              "Statutory Audits & Tax Audits",
              "ROC Compliances and corporate filings",
              "Financial Statement preparation and review",
              "GST, TDS, and Income Tax Return filings",
              "Real-world client assignments"
            ].map((highlight, i) => (
              <Reveal key={i} delay={i * 0.05} className="bg-black p-5 md:p-8 hover:bg-[#050505] transition-colors group flex flex-col justify-between h-full min-h-[150px] md:min-h-[200px]">
                <Check size={16} className="text-gray-600 mb-4 md:mb-6 group-hover:text-white transition-colors shrink-0" strokeWidth={1} />
                <p className="text-xs md:text-sm text-gray-400 group-hover:text-white transition-colors font-light leading-relaxed">
                  {highlight}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 md:py-32 bg-[#0a0a0a] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 lg:gap-24">
            <div className="lg:col-span-4">
              <Reveal>
                <h2 className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-3 md:mb-4 flex items-center gap-4">
                  <span className="w-8 h-[1px] bg-gray-500"></span>
                  Competencies
                </h2>
                <h3 className="font-serif text-3xl md:text-4xl mb-0 md:mb-8">Skills & Tools</h3>
              </Reveal>
            </div>

            <div className="lg:col-span-8 space-y-10 md:space-y-16">
              <Reveal delay={0.1}>
                <h4 className="text-xs md:text-sm uppercase tracking-[0.2em] text-gray-500 mb-4 md:mb-6 border-b border-white/10 pb-3 md:pb-4">Technical Skills</h4>
                <div className="flex flex-wrap gap-2 md:gap-3">
                  {["Financial Accounting", "Auditing", "Taxation", "GST", "Income Tax", "TDS", "Financial Statement Preparation", "ROC Compliance"].map((skill) => (
                    <span key={skill} className="px-3 md:px-5 py-1.5 md:py-2 border border-white text-xs md:text-sm hover:bg-white hover:text-black transition-colors cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <h4 className="text-xs md:text-sm uppercase tracking-[0.2em] text-gray-500 mb-4 md:mb-6 border-b border-white/10 pb-3 md:pb-4">Software Skills</h4>
                <div className="flex flex-wrap gap-2 md:gap-3">
                  {["Microsoft Office", "Microsoft Excel", "Tally Prime", "Zoho Books", "QuickBooks", "Power BI (Basic)"].map((skill) => (
                    <span key={skill} className="px-3 md:px-5 py-1.5 md:py-2 border border-gray-600 text-gray-300 text-xs md:text-sm hover:border-white transition-colors cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.3}>
                <h4 className="text-xs md:text-sm uppercase tracking-[0.2em] text-gray-500 mb-4 md:mb-6 border-b border-white/10 pb-3 md:pb-4">Soft Skills</h4>
                <div className="flex flex-wrap gap-2 md:gap-3">
                  {["Analytical Thinking", "Problem-Solving", "Attention to Detail", "Effective Communication", "Time Management", "Team Collaboration", "Adaptability", "Client Relationship Management", "Professionalism & Integrity", "Continuous Learning"].map((skill) => (
                    <span key={skill} className="px-3 md:px-4 py-1.5 bg-[#1a1a1a] text-gray-400 text-[10px] md:text-xs tracking-wide uppercase hover:text-white transition-colors cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Career Goals */}
      <section id="goals" className="py-16 md:py-32 bg-black border-b border-white/5 relative overflow-hidden">
        {/* Decorative large text — hidden on mobile to avoid overflow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-[0.025] hidden md:block">
          <span className="font-serif text-[15rem] leading-none whitespace-nowrap">VISION</span>
        </div>

        <div className="max-w-3xl mx-auto px-6 md:px-12 relative z-10 text-center">
          <Reveal>
            <h2 className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-8 md:mb-12 flex items-center justify-center gap-4">
              <span className="w-8 h-[1px] bg-gray-500"></span>
              Career Goals
              <span className="w-8 h-[1px] bg-gray-500"></span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="font-serif text-xl md:text-4xl leading-snug mb-6 md:mb-8 text-white">
              "My long-term goal is to establish my own Chartered Accountancy firm and build a practice recognized for professionalism, integrity, and client-focused financial solutions."
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-base md:text-lg text-gray-400 font-light mb-5 md:mb-6">
              As I continue my professional journey, I aim to gain extensive experience across accounting, auditing, taxation, and corporate compliance. I have a strong interest in specializing in <span className="text-white border-b border-white/30 pb-1">Tax Litigation and Business Consultancy</span>.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="text-base md:text-lg text-gray-400 font-light">
              I aspire to help individuals, startups, and businesses navigate complex tax matters, ensure regulatory compliance, and provide strategic financial guidance that supports long-term growth. I am committed to continuous learning, ethical practice, and delivering practical, value-driven solutions throughout my career.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-32 bg-[#111]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 lg:gap-24">
            <div>
              <Reveal>
                <h2 className="font-serif text-4xl md:text-7xl mb-4 md:mb-6">Get in Touch</h2>
                <p className="text-gray-400 text-base md:text-lg mb-8 md:mb-12">
                  Currently seeking new opportunities and open to discussing how my skills and experience align with your organization's needs.
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="space-y-6 md:space-y-8">
                  <div className="group">
                    <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-2">Email</p>
                    <a href="mailto:abieltmg04@gmail.com" className="font-serif text-lg md:text-3xl hover:text-gray-300 transition-colors flex items-center gap-3 break-all">
                      abieltmg04@gmail.com
                      <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                    </a>
                  </div>

                  <div className="group">
                    <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-2">Location</p>
                    <p className="font-serif text-lg md:text-3xl">
                      Kolkata, West Bengal, India
                    </p>
                  </div>

                  <div className="group">
                    <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-2">Phone</p>
                    <p className="font-serif text-lg md:text-3xl text-gray-400 italic">
                      Available on request
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div>
              <Reveal delay={0.2} className="bg-black p-6 md:p-12 border border-white/10">
                <h3 className="font-serif text-xl md:text-2xl mb-6 md:mb-8">Send a Message</h3>
                <form className="space-y-6 md:space-y-8" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label htmlFor="name" className="block text-xs uppercase tracking-[0.2em] text-gray-500 mb-3">Name</label>
                    <input
                      type="text"
                      id="name"
                      className="w-full bg-transparent border-b border-white/20 pb-3 text-white focus:outline-none focus:border-white transition-colors font-light text-sm md:text-base"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs uppercase tracking-[0.2em] text-gray-500 mb-3">Email</label>
                    <input
                      type="email"
                      id="email"
                      className="w-full bg-transparent border-b border-white/20 pb-3 text-white focus:outline-none focus:border-white transition-colors font-light text-sm md:text-base"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-xs uppercase tracking-[0.2em] text-gray-500 mb-3">Message</label>
                    <textarea
                      id="message"
                      rows={4}
                      className="w-full bg-transparent border-b border-white/20 pb-3 text-white focus:outline-none focus:border-white transition-colors font-light resize-none text-sm md:text-base"
                      placeholder="How can we work together?"
                    ></textarea>
                  </div>
                  <button type="submit" className="w-full bg-white text-black py-3.5 md:py-4 uppercase tracking-[0.2em] text-xs md:text-sm font-medium hover:bg-gray-200 transition-colors">
                    Send Inquiry
                  </button>
                </form>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12 border-t border-white/10 text-center">
        <div className="max-w-7xl mx-auto px-6">
          <p className="font-serif text-2xl mb-6">Abiel Tamang</p>
          <div className="flex justify-center gap-6 text-sm text-gray-500 uppercase tracking-widest mb-8">
            <span className="text-gray-600">LinkedIn</span>
            <a href="mailto:abieltmg04@gmail.com" className="hover:text-white transition-colors">Email</a>
            <span className="text-gray-600">Resume</span>
          </div>
          <p className="text-xs text-gray-600 uppercase tracking-widest">
            © {new Date().getFullYear()} Abiel Tamang. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
