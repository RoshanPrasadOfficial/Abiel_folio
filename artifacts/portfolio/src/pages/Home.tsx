import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu, X, Download, ExternalLink, ChevronDown, ChevronRight, ArrowRight,
  BookOpen, Receipt, Landmark, Search, FileCheck, BarChart3, FileText, Users,
} from 'lucide-react';
import profilePhoto from '@assets/WhatsApp_Image_2026-07-02_at_12.09.10_AM_1783173618483.jpeg';

// ═══════════════════════════════════════════════════════════════════════════════
//  PORTFOLIO CONFIG
//  To adapt this portfolio for a different person, edit only this section.
// ═══════════════════════════════════════════════════════════════════════════════
const CONFIG = {
  /** Personal */
  name:      { first: 'Abiel', last: 'Tamang' },
  initials:  'A.T.',
  title:     'CA Final Student',
  tagline:   'Aspiring Chartered Accountant · Finance & Taxation Enthusiast',
  email:     'abieltmg04@gmail.com',
  location:  'Kolkata, West Bengal, India',
  linkedin:  '',   // ← paste LinkedIn profile URL
  resumeUrl: '/resume/Abiel_Tamang_Resume.pdf',  // ← drop PDF into public/resume/ with this exact name

  /** Stat strip shown between Career Goals and Contact */
  stats: [
    { value: '19+',  label: 'Months of Articleship' },
    { value: '2',    label: 'CA Firms' },
    { value: '3',    label: 'Exam Groups Cleared' },
    { value: '92%',  label: 'Higher Secondary Score' },
  ],

  /** About */
  about: [
    'I am a CA Final student with a strong interest in finance, taxation, auditing, and regulatory compliance. Through my articleship, I have gained practical exposure to direct and indirect taxation, statutory audits, tax audits, accounting, and corporate compliance.',
    'I am passionate about developing analytical and problem-solving skills while applying theoretical knowledge to real-world financial scenarios. My objective is to continuously learn, adapt, and contribute effectively as I progress toward becoming a Chartered Accountant.',
  ],

  /** Education — two columns: primary (left) and secondary (right) */
  education: {
    primary: [
      {
        degree: 'Chartered Accountancy (CA)',
        institution: '',
        levels: [
          { label: 'Final',  status: 'Currently Pursuing', detail: '' },
          { label: 'Inter.', status: 'Cleared',             detail: 'Group I: May 2024 | Group II: Sep 2024' },
          { label: 'Found.', status: 'Cleared',             detail: 'December 2022' },
        ],
      },
      {
        degree: 'Bachelor of Commerce',
        institution: 'Indira Gandhi National Open University (IGNOU)',
        levels: [],
      },
    ],
    secondary: [
      {
        degree: 'Higher Secondary',
        institution: 'Commerce | Kendriya Vidyalaya, Gangtok',
        period: 'March 2021 – April 2022',
        score: '92%',
      },
      {
        degree: 'Secondary Education',
        institution: "Class X | Baha'i School, Tadong, Sikkim",
        period: 'April 2019 – June 2020',
        score: '89%',
      },
    ],
  },

  /** Articleship experience */
  experience: [
    {
      firm: 'Anupam Upadhya & Co.',
      location: '',
      duration: '9 Months – Present',
      responsibilities: [
        'Direct Tax and Indirect Tax compliance',
        'GST return filing',
        'Income Tax Return (ITR) filing',
        'TDS returns and statutory compliance',
        'Tax Audits and Statutory Audits',
        'ROC compliances and corporate filings',
        'Books of accounts and financial statements',
      ],
      tags: ['Direct Tax', 'GST Compliance', 'Income Tax', 'TDS', 'Tax Audit', 'Statutory Audit', 'ROC Compliance', 'Financial Accounting'],
    },
    {
      firm: 'S. Jaykishan',
      location: 'Kolkata',
      duration: '10 Months',
      responsibilities: [
        'Bank audits exposure',
        'Audit procedures, documentation, verification',
        'Auditing standards and financial reporting',
      ],
      tags: ['Bank Audits', 'Audit Documentation', 'Financial Verification'],
    },
  ],

  /** Professional highlights grid — use any Lucide icon */
  highlights: [
    { Icon: BookOpen,  text: 'Articleship in Accounting, Auditing, Taxation & Corporate Compliance' },
    { Icon: Receipt,   text: 'Hands-on Direct & Indirect Tax (GST) exposure' },
    { Icon: Landmark,  text: 'Bank Audit experience' },
    { Icon: Search,    text: 'Statutory Audits & Tax Audits' },
    { Icon: FileCheck, text: 'ROC Compliances and corporate filings' },
    { Icon: BarChart3, text: 'Financial Statement preparation and review' },
    { Icon: FileText,  text: 'GST, TDS, and Income Tax Return filings' },
    { Icon: Users,     text: 'Real-world client assignments' },
  ],

  /** Skills */
  skills: {
    technical: ['Financial Accounting', 'Auditing', 'Taxation', 'GST', 'Income Tax', 'TDS', 'Financial Statement Preparation', 'ROC Compliance'],
    software:  ['Microsoft Office', 'Microsoft Excel', 'Tally Prime', 'Zoho Books', 'QuickBooks', 'Power BI (Basic)'],
    soft:      ['Analytical Thinking', 'Problem-Solving', 'Attention to Detail', 'Effective Communication', 'Time Management', 'Team Collaboration', 'Adaptability', 'Client Relationship Management', 'Professionalism & Integrity', 'Continuous Learning'],
  },

  /** Career goals */
  goals: {
    quote: 'My long-term goal is to establish my own Chartered Accountancy firm and build a practice recognized for professionalism, integrity, and client-focused financial solutions.',
    body: [
      'As I continue my professional journey, I aim to gain extensive experience across accounting, auditing, taxation, and corporate compliance. I have a strong interest in specializing in Tax Litigation and Business Consultancy.',
      'I aspire to help individuals, startups, and businesses navigate complex tax matters, ensure regulatory compliance, and provide strategic financial guidance that supports long-term growth. I am committed to continuous learning, ethical practice, and delivering practical, value-driven solutions throughout my career.',
    ],
    // The phrase below gets an underline accent inside body[0]
    accentPhrase: 'Tax Litigation and Business Consultancy',
  },
} as const;

// ═══════════════════════════════════════════════════════════════════════════════

/** Scroll-triggered fade-up animation wrapper */
const Reveal = ({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

const NAV_LINKS = [
  { name: 'About',      id: 'about' },
  { name: 'Education',  id: 'education' },
  { name: 'Experience', id: 'experience' },
  { name: 'Highlights', id: 'highlights' },
  { name: 'Skills',     id: 'skills' },
  { name: 'Goals',      id: 'goals' },
  { name: 'Contact',    id: 'contact' },
] as const;

/** Render body[0] with the accent phrase underlined */
function GoalBodyFirst() {
  const { body, accentPhrase } = CONFIG.goals;
  const parts = body[0].split(accentPhrase);
  if (parts.length < 2) return <>{body[0]}</>;
  return (
    <>
      {parts[0]}
      <span className="text-white border-b border-white/40 pb-px">{accentPhrase}</span>
      {parts[1]}
    </>
  );
}

export default function Home() {
  const [isScrolled,     setIsScrolled]     = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection,  setActiveSection]  = useState<string>('hero');
  const [pastHero,       setPastHero]       = useState(false);

  /* Navbar scroll state */
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setPastHero(window.scrollY > window.innerHeight * 0.7);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Active section tracker for nav underline */
  useEffect(() => {
    const ids = ['hero', ...NAV_LINKS.map(l => l.id)];
    const els = ids.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.25, rootMargin: '-10% 0px -60% 0px' },
    );
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <div className="bg-black text-white min-h-screen font-sans selection:bg-white selection:text-black overflow-x-hidden">

      {/* ── Navigation ─────────────────────────────────────────────────────── */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${isScrolled ? 'bg-black/90 backdrop-blur-md border-white/10 py-4' : 'bg-transparent border-white/0 py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between gap-6">

          {/* Logo */}
          <button
            onClick={() => scrollTo('hero')}
            className="font-serif text-xl font-semibold tracking-wider shrink-0"
            aria-label="Back to top"
          >
            {CONFIG.initials}
          </button>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-5 lg:gap-7 text-xs uppercase tracking-[0.2em] text-gray-400 flex-1 justify-center">
            {NAV_LINKS.map(link => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`hover:text-white transition-colors relative pb-1 ${activeSection === link.id ? 'text-white' : ''}`}
              >
                {link.name}
                {activeSection === link.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-white"
                    transition={{ type: 'spring', bounce: 0.15, duration: 0.45 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            {/* Sticky Resume button — fades in after scrolling past hero */}
            <motion.div
              animate={{ opacity: pastHero ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              className={pastHero ? 'pointer-events-auto' : 'pointer-events-none'}
            >
              {CONFIG.resumeUrl ? (
                <a
                  href={CONFIG.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs uppercase tracking-widest border border-white bg-white text-black px-4 py-2 hover:bg-transparent hover:text-white transition-all duration-300"
                >
                  <Download size={12} />
                  Resume
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  title="Resume link coming soon"
                  className="flex items-center gap-2 text-xs uppercase tracking-widest border border-white/30 text-white/30 px-4 py-2 cursor-not-allowed select-none"
                >
                  <Download size={12} />
                  Resume
                </span>
              )}
            </motion.div>
            <button
              onClick={() => scrollTo('contact')}
              className="text-xs uppercase tracking-widest border border-white/30 px-4 py-2 hover:bg-white hover:text-black transition-all"
            >
              Inquire
            </button>
          </div>

          {/* Hamburger */}
          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(true)} aria-label="Open navigation menu">
            <Menu size={24} strokeWidth={1} />
          </button>
        </div>
      </nav>

      {/* ── Mobile Menu ────────────────────────────────────────────────────── */}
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
              {NAV_LINKS.map(link => (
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

      {/* ── Hero ───────────────────────────────────────────────────────────── */}
      <section id="hero" className="relative min-h-[100dvh] flex flex-col md:flex-row border-b border-white/10 overflow-hidden">

        {/* Mobile: full-bleed background photo */}
        <div className="absolute inset-0 md:hidden">
          <img
            src={profilePhoto}
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            className="w-full h-full object-cover object-[center_20%] filter grayscale contrast-[1.1] brightness-[0.5]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
        </div>

        {/* Text column */}
        <div className="relative flex-1 flex flex-col justify-end md:justify-center px-6 pt-32 pb-12 md:p-16 lg:p-24 z-10">
          <Reveal>
            <div className="w-12 h-[1px] bg-white mb-6 md:mb-8" />
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-serif text-[clamp(3rem,14vw,9rem)] uppercase tracking-tighter leading-[0.9]">
              {CONFIG.name.first}<br />{CONFIG.name.last}
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 md:mt-8 text-lg md:text-3xl font-light tracking-wide text-gray-300 font-serif italic">
              {CONFIG.title}
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="mt-4 md:mt-6 text-[11px] md:text-sm text-gray-400 uppercase tracking-[0.18em] max-w-sm leading-relaxed">
              {CONFIG.tagline}
            </p>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="mt-10 md:mt-16 flex flex-col sm:flex-row gap-3 md:gap-4">
              {CONFIG.resumeUrl ? (
                <a
                  href={CONFIG.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center gap-3 border border-white bg-white text-black px-7 py-3.5 md:px-8 md:py-4 text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-300 w-full sm:w-auto"
                >
                  <span>Download Resume</span>
                  <Download size={13} className="group-hover:animate-bounce" />
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  title="Resume link coming soon"
                  className="flex items-center justify-center gap-3 border border-white/30 text-white/30 px-7 py-3.5 md:px-8 md:py-4 text-xs uppercase tracking-widest cursor-not-allowed select-none w-full sm:w-auto"
                >
                  <span>Download Resume</span>
                  <Download size={13} />
                </span>
              )}
              <button
                onClick={() => scrollTo('contact')}
                className="flex items-center justify-center gap-3 border border-white/40 px-7 py-3.5 md:px-8 md:py-4 text-xs uppercase tracking-widest hover:border-white transition-all duration-300 w-full sm:w-auto"
              >
                Contact Me
              </button>
            </div>
          </Reveal>
        </div>

        {/* Desktop: side photo panel */}
        <div className="hidden md:block md:w-1/2 md:h-[100dvh] relative overflow-hidden shrink-0">
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="w-full h-full"
          >
            <img
              src={profilePhoto}
              alt={`${CONFIG.name.first} ${CONFIG.name.last}`}
              fetchPriority="high"
              className="w-full h-full object-cover object-[center_30%] filter grayscale contrast-[1.1] brightness-[0.9]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/30 to-transparent" />
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-6 md:left-16 lg:left-24 animate-pulse">
          <ChevronDown className="text-white/40" size={20} strokeWidth={1} />
        </div>
      </section>

      {/* ── About ──────────────────────────────────────────────────────────── */}
      <section id="about" className="py-16 md:py-28 bg-[#0a0a0a] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-24">
            <div className="lg:col-span-4">
              <Reveal>
                <h2 className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-3 md:mb-4 flex items-center gap-4">
                  <span className="w-8 h-[1px] bg-gray-500" />
                  About Me
                </h2>
                <p className="font-serif text-2xl md:text-4xl leading-tight">
                  Precision <br /><span className="text-gray-500 italic">meets</span> Practice
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-8 text-base md:text-xl font-light leading-relaxed text-[#C4C4C4]">
              {CONFIG.about.map((para, i) => (
                <Reveal key={i} delay={0.1 + i * 0.1}>
                  <p className={i < CONFIG.about.length - 1 ? 'mb-6 md:mb-8' : ''}>{para}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Education ──────────────────────────────────────────────────────── */}
      <section id="education" className="py-16 md:py-28 bg-black border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <Reveal>
            <h2 className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-10 md:mb-16 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-gray-500" />
              Academic Foundation
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16">
            {/* Left column */}
            <div className="space-y-10 md:space-y-16">
              {CONFIG.education.primary.map((edu, i) => (
                <Reveal key={i} delay={0.1 + i * 0.1}>
                  <div className="group">
                    <h3 className="font-serif text-xl md:text-3xl mb-4 group-hover:text-gray-300 transition-colors">{edu.degree}</h3>
                    {edu.institution && (
                      <p className="text-gray-400 text-xs md:text-sm uppercase tracking-widest mb-4">{edu.institution}</p>
                    )}
                    {edu.levels.length > 0 && (
                      <div className="space-y-4 border-l border-white/10 pl-5 md:pl-6 relative">
                        <div className="absolute top-0 -left-[5px] w-2 h-2 bg-white rounded-full" />
                        {edu.levels.map((level, j) => (
                          <div key={j} className="flex items-start gap-3 md:gap-4">
                            <span className="text-xs text-gray-500 uppercase tracking-widest mt-1 min-w-[55px] md:min-w-[65px]">{level.label}</span>
                            <span className="text-[#C4C4C4] text-sm md:text-base">
                              {level.status}
                              {level.detail && (
                                <><br /><span className="text-xs md:text-sm text-gray-500">{level.detail}</span></>
                              )}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
            {/* Right column */}
            <div className="space-y-10 md:space-y-16">
              {CONFIG.education.secondary.map((edu, i) => (
                <Reveal key={i} delay={0.3 + i * 0.1}>
                  <div>
                    <h3 className="font-serif text-xl md:text-3xl mb-2">{edu.degree}</h3>
                    <p className="text-gray-400 text-xs md:text-sm uppercase tracking-widest mb-4">{edu.institution}</p>
                    <div className="flex justify-between items-center border-b border-white/10 pb-4">
                      <span className="text-gray-500 text-xs md:text-sm">{edu.period}</span>
                      <span className="font-serif text-lg md:text-xl border border-white/20 px-3 py-1">{edu.score}</span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Experience ─────────────────────────────────────────────────────── */}
      <section id="experience" className="py-16 md:py-28 bg-[#111] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <Reveal>
            <h2 className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-10 md:mb-16 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-gray-500" />
              Articleship Experience
            </h2>
          </Reveal>
          <div className="space-y-12 md:space-y-20">
            {CONFIG.experience.map((exp, i) => (
              <React.Fragment key={i}>
                <Reveal delay={0.1 + i * 0.15}>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 lg:gap-16 items-start">
                    <div className="lg:col-span-4">
                      <h3 className="font-serif text-2xl md:text-4xl mb-2">{exp.firm}</h3>
                      {exp.location && <p className="text-gray-500 text-sm mb-1">{exp.location}</p>}
                      <p className="text-xs text-gray-400 uppercase tracking-[0.2em] mb-4">{exp.duration}</p>
                    </div>
                    <div className="lg:col-span-8">
                      <ul className={`grid gap-x-8 gap-y-4 text-[#C4C4C4] font-light mb-8 ${exp.responsibilities.length > 4 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
                        {exp.responsibilities.map((r, j) => (
                          <li key={j} className="flex items-start gap-3">
                            <ChevronRight size={16} className="mt-1 text-gray-500 shrink-0" />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2">
                        {exp.tags.map(tag => (
                          <span key={tag} className="text-[10px] uppercase tracking-widest px-3 py-1 border border-white/20 text-gray-400">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
                {i < CONFIG.experience.length - 1 && (
                  <div className="h-[1px] w-full bg-white/10 hidden lg:block" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ── Highlights ─────────────────────────────────────────────────────── */}
      <section id="highlights" className="py-16 md:py-28 bg-black border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <Reveal>
            <h2 className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-10 md:mb-16 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-gray-500" />
              Professional Highlights
            </h2>
          </Reveal>

          {/*
            Grid layout (4-col desktop):
              Row 1 — [card 0: span-2] [card 1] [card 2]
              Row 2 — [card 3] [card 4] [card 5] [card 6]
              Row 3 — [card 7: span-4, full-width]
            Mobile (2-col): card 0 and card 7 each fill the full row.
          */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-[1px] bg-white/10">
            {CONFIG.highlights.map(({ Icon, text }, i) => {
              const isFeatured = i === 0; // first card: 2-col span
              const isWide     = i === 7; // last card: full-width span
              const colClass   = isFeatured
                ? 'col-span-2 lg:col-span-2'
                : isWide
                ? 'col-span-2 lg:col-span-4'
                : '';

              return (
                <motion.div
                  key={i}
                  whileHover={{
                    y: -4,
                    zIndex: 10,
                    boxShadow: '0 16px 48px rgba(201, 169, 110, 0.10), 0 4px 16px rgba(0,0,0,0.55)',
                    transition: { duration: 0.3, ease: 'easeOut' },
                  }}
                  className={`${colClass} relative bg-black overflow-hidden cursor-default group
                    ${isFeatured ? 'min-h-[180px] md:min-h-[240px] p-6 md:p-10' : ''}
                    ${isWide     ? 'min-h-[140px] md:min-h-[160px] p-6 md:p-10' : ''}
                    ${!isFeatured && !isWide ? 'min-h-[160px] md:min-h-[210px] p-5 md:p-8' : ''}
                  `}
                >
                  {/* Accent top border — slides in from left on hover */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#C9A96E] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />

                  {/* Decorative index number — low-opacity, behind content */}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2 right-3 font-serif leading-none select-none pointer-events-none text-white"
                    style={{ fontSize: isWide ? '3.5rem' : '5rem', opacity: 0.07 }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  {/* Card content */}
                  <div className={`relative z-10 flex h-full ${isWide ? 'flex-row items-center gap-6' : 'flex-col justify-between'}`}>
                    <Icon
                      size={isFeatured ? 32 : 28}
                      strokeWidth={1.6}
                      className={`text-gray-600 group-hover:text-[#C9A96E] transition-colors duration-300 shrink-0
                        ${isWide ? '' : 'mb-4 md:mb-6'}
                      `}
                    />
                    <p className={`text-gray-400 group-hover:text-[#C4C4C4] transition-colors duration-300 font-light leading-relaxed
                      ${isFeatured ? 'text-sm md:text-base' : 'text-xs md:text-sm'}
                    `}>
                      {text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Skills ─────────────────────────────────────────────────────────── */}
      <section id="skills" className="py-16 md:py-28 bg-[#0a0a0a] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 lg:gap-24">
            <div className="lg:col-span-4">
              <Reveal>
                <h2 className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-3 md:mb-4 flex items-center gap-4">
                  <span className="w-8 h-[1px] bg-gray-500" />
                  Competencies
                </h2>
                <h3 className="font-serif text-3xl md:text-4xl">Skills &amp; Tools</h3>
              </Reveal>
            </div>
            <div className="lg:col-span-8 space-y-10 md:space-y-14">
              <Reveal delay={0.1}>
                <h4 className="text-xs md:text-sm uppercase tracking-[0.2em] text-gray-500 mb-4 md:mb-6 border-b border-white/10 pb-3 md:pb-4">Technical Skills</h4>
                <div className="flex flex-wrap gap-2 md:gap-3">
                  {CONFIG.skills.technical.map(skill => (
                    <span key={skill} className="px-3 md:px-5 py-1.5 md:py-2 border border-white text-xs md:text-sm hover:bg-white hover:text-black transition-colors cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <h4 className="text-xs md:text-sm uppercase tracking-[0.2em] text-gray-500 mb-4 md:mb-6 border-b border-white/10 pb-3 md:pb-4">Software</h4>
                <div className="flex flex-wrap gap-2 md:gap-3">
                  {CONFIG.skills.software.map(skill => (
                    <span key={skill} className="px-3 md:px-5 py-1.5 md:py-2 border border-gray-600 text-gray-300 text-xs md:text-sm hover:border-white hover:text-white transition-colors cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={0.3}>
                <h4 className="text-xs md:text-sm uppercase tracking-[0.2em] text-gray-500 mb-4 md:mb-6 border-b border-white/10 pb-3 md:pb-4">Soft Skills</h4>
                <div className="flex flex-wrap gap-2 md:gap-3">
                  {CONFIG.skills.soft.map(skill => (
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

      {/* ── Career Goals ───────────────────────────────────────────────────── */}
      <section id="goals" className="py-16 md:py-28 bg-black border-b border-white/5 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-[0.025] hidden md:block">
          <span className="font-serif text-[15rem] leading-none whitespace-nowrap">VISION</span>
        </div>
        <div className="max-w-3xl mx-auto px-6 md:px-12 relative z-10 text-center">
          <Reveal>
            <h2 className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-8 md:mb-12 flex items-center justify-center gap-4">
              <span className="w-8 h-[1px] bg-gray-500" />
              Career Goals
              <span className="w-8 h-[1px] bg-gray-500" />
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-serif text-xl md:text-4xl leading-snug mb-6 md:mb-8 text-white">
              "{CONFIG.goals.quote}"
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-base md:text-lg text-[#B8B8B8] font-light mb-5 md:mb-6">
              <GoalBodyFirst />
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="text-base md:text-lg text-[#B8B8B8] font-light">
              {CONFIG.goals.body[1]}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Stats Strip (bridges gap between Goals and Contact) ────────────── */}
      <div className="bg-[#0a0a0a] border-b border-white/5 py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            {CONFIG.stats.map((stat, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="text-center">
                  <p className="font-serif text-3xl md:text-5xl mb-2">{stat.value}</p>
                  <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-gray-500">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* ── Contact ────────────────────────────────────────────────────────── */}
      <section id="contact" className="bg-[#0d0d0d] border-b border-white/5">

        {/* CTA block */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 pt-16 md:pt-24 pb-12 md:pb-16">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.35em] text-gray-500 text-center mb-6 md:mb-8">
              The ball is in your court
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 md:gap-0">
              <h2 className="font-sans font-black uppercase text-[clamp(2.6rem,8vw,7rem)] leading-[0.9] tracking-tight text-white">
                Interested?<br />Let's Talk!
              </h2>
              {/* Arrow icon — gold accent to match highlights */}
              <a
                href={`mailto:${CONFIG.email}`}
                aria-label="Send email"
                className="group shrink-0 w-20 h-20 md:w-28 md:h-28 rounded-full border-2 border-[#C9A96E] flex items-center justify-center hover:bg-[#C9A96E] transition-all duration-300 self-start md:self-auto"
              >
                <ArrowRight
                  size={32}
                  strokeWidth={2}
                  className="text-[#C9A96E] group-hover:text-black transition-colors duration-300 group-hover:translate-x-1 transition-transform"
                />
              </a>
            </div>
          </Reveal>
        </div>

        {/* Contact cards row */}
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 divide-white/10 sm:divide-x sm:divide-white/10">

              {/* Card: Email */}
              <Reveal delay={0.05}>
                <a
                  href={`mailto:${CONFIG.email}`}
                  className="group flex flex-col justify-between gap-4 px-0 sm:px-6 lg:px-8 py-7 hover:bg-white/[0.03] transition-colors"
                >
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500">Contact</p>
                  <p className="text-sm md:text-base font-light text-white group-hover:text-[#C9A96E] transition-colors flex items-center gap-2 break-all">
                    {CONFIG.email}
                    <ArrowRight size={14} className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity -rotate-45" />
                  </p>
                </a>
              </Reveal>

              {/* Card: LinkedIn */}
              <Reveal delay={0.1}>
                {CONFIG.linkedin ? (
                  <a
                    href={CONFIG.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between gap-4 px-0 sm:px-6 lg:px-8 py-7 hover:bg-white/[0.03] transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500">LN</p>
                      <span className="text-[10px] text-gray-600">01</span>
                    </div>
                    <p className="text-sm md:text-base font-light text-white group-hover:text-[#C9A96E] transition-colors flex items-center gap-2">
                      LinkedIn
                      <ArrowRight size={14} className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity -rotate-45" />
                    </p>
                  </a>
                ) : (
                  <div className="flex flex-col justify-between gap-4 px-0 sm:px-6 lg:px-8 py-7">
                    <div className="flex items-center justify-between">
                      <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500">LN</p>
                      <span className="text-[10px] text-gray-600">01</span>
                    </div>
                    <p className="text-sm md:text-base font-light text-gray-600 italic">Coming soon</p>
                  </div>
                )}
              </Reveal>

              {/* Card: Location */}
              <Reveal delay={0.15}>
                <div className="flex flex-col justify-between gap-4 px-0 sm:px-6 lg:px-8 py-7">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500">LOC</p>
                    <span className="text-[10px] text-gray-600">02</span>
                  </div>
                  <p className="text-sm md:text-base font-light text-white">{CONFIG.location}</p>
                </div>
              </Reveal>

              {/* Card: Resume */}
              <Reveal delay={0.2}>
                {CONFIG.resumeUrl ? (
                  <a
                    href={CONFIG.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between gap-4 px-0 sm:px-6 lg:px-8 py-7 hover:bg-white/[0.03] transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500">CV</p>
                      <span className="text-[10px] text-gray-600">03</span>
                    </div>
                    <p className="text-sm md:text-base font-light text-white group-hover:text-[#C9A96E] transition-colors flex items-center gap-2">
                      Download Resume
                      <ArrowRight size={14} className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity -rotate-45" />
                    </p>
                  </a>
                ) : (
                  <div className="flex flex-col justify-between gap-4 px-0 sm:px-6 lg:px-8 py-7">
                    <div className="flex items-center justify-between">
                      <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500">CV</p>
                      <span className="text-[10px] text-gray-600">03</span>
                    </div>
                    <p className="text-sm md:text-base font-light text-gray-600 italic">Coming soon</p>
                  </div>
                )}
              </Reveal>

            </div>
          </div>
        </div>

      </section>

      {/* ── Footer ─────────────────────────────────────────────────────────── */}
      <footer className="bg-black py-12 border-t border-white/10 text-center">
        <div className="max-w-7xl mx-auto px-6">
          <p className="font-serif text-2xl mb-6">{CONFIG.name.first} {CONFIG.name.last}</p>
          <div className="flex justify-center gap-6 text-sm text-gray-500 uppercase tracking-widest mb-8">
            {CONFIG.linkedin ? (
              <a href={CONFIG.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
            ) : (
              <span className="text-gray-700 cursor-not-allowed">LinkedIn</span>
            )}
            <a href={`mailto:${CONFIG.email}`} className="hover:text-white transition-colors">Email</a>
            {CONFIG.resumeUrl ? (
              <a href={CONFIG.resumeUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Resume</a>
            ) : (
              <span className="text-gray-700 cursor-not-allowed">Resume</span>
            )}
          </div>
          <p className="text-xs text-gray-600 uppercase tracking-widest">
            © {new Date().getFullYear()} {CONFIG.name.first} {CONFIG.name.last}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
