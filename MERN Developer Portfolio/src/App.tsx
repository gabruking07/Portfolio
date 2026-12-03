import React, { useState } from 'react';
import { ArrowDownRight, Check, Copy, FileText, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { AnimatePresence, motion, MotionConfig, useScroll, useSpring } from 'motion/react';
import { DEFAULT_PORTFOLIO } from './data/defaultPortfolio';
import { MernTotemStage } from './components/MernTotemStage';
import { BroadsheetWorks } from './components/BroadsheetWorks';
import { WiringDeskSandbox } from './components/WiringDeskSandbox';

export default function App() {
  const profile = DEFAULT_PORTFOLIO;
  const [selectedExpId, setSelectedExpId] = useState(profile.experience[0]?.id ?? '');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  const activeExpIndex = Math.max(
    0,
    profile.experience.findIndex((item) => item.id === selectedExpId)
  );
  const activeExp = profile.experience[activeExpIndex] ?? profile.experience[0];

  const ribbonPhrase =
    'raj patel · full stack developer · codesynergix · 5 months experience · jensnmart · mca 2024–2026 · ';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F5F3EE] text-[#121211]">
        {/* Clean 3-Zone Top Bar Contract + Scroll Hairline */}
        <header className="border-b border-[#DFDDD6] bg-[#F5F3EE]/90 backdrop-blur-sm sticky top-0 z-30">
          <div className="max-w-[1280px] mx-auto px-6 py-4 flex items-center justify-between gap-8">
            <a
              href="#top"
              className="font-display text-xl font-bold tracking-tight whitespace-nowrap shrink-0"
            >
              {profile.name}
            </a>

            <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52524E]">
              <a
                href="#works"
                className="hover:text-[#121211] transition-colors whitespace-nowrap shrink-0"
              >
                Works
              </a>
              <a
                href="#desk"
                className="hover:text-[#121211] transition-colors whitespace-nowrap shrink-0"
              >
                Wiring Desk
              </a>
              <a
                href="#timeline"
                className="hover:text-[#121211] transition-colors whitespace-nowrap shrink-0"
              >
                Timeline
              </a>
              <a
                href="#education"
                className="hover:text-[#121211] transition-colors whitespace-nowrap shrink-0"
              >
                Education
              </a>
              <a
                href="#contact"
                className="hover:text-[#121211] transition-colors whitespace-nowrap shrink-0"
              >
                Contact
              </a>
            </nav>

            <a
              href="#contact"
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
            >
              Start Project
            </a>
          </div>

          <motion.div
            style={{ scaleX, transformOrigin: '0% 50%' }}
            className="h-[2px] bg-[#1D4ED8] w-full"
            aria-hidden="true"
          />
        </header>

        <main id="top">
          {/* Daylight Architectural Split Hero + Kinetic M-E-R-N Totem */}
          <section className="max-w-[1280px] mx-auto px-6 pt-12 pb-16 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between space-y-8 py-2">
                <div className="space-y-6">
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-xs font-mono text-[#1D4ED8]"
                  >
                    {profile.role} · {profile.location} · {profile.availability}
                  </motion.p>

                  <div className="overflow-hidden">
                    <motion.h1
                      initial={{ y: '100%' }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="font-display text-[clamp(2.5rem,5vw,4.35rem)] font-bold tracking-tight leading-[1.04] text-balance"
                    >
                      {profile.headline}
                    </motion.h1>
                  </div>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.26, delay: 0.08 }}
                    className="text-base md:text-lg text-[#4A4A46] leading-relaxed max-w-2xl"
                  >
                    {profile.bio}
                  </motion.p>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.26, delay: 0.14 }}
                  className="flex flex-wrap items-center gap-4 pt-2"
                >
                  <a
                    href="#works"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#121211] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Explore Broadsheet</span>
                    <ArrowDownRight className="w-4 h-4" />
                  </a>

                  <a
                    href="#desk"
                    className="px-6 py-3 rounded-xl border border-[#D6D4CC] bg-white text-sm font-medium text-[#121211] hover:border-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
                  >
                    Open Wiring Desk
                  </a>
                  {profile.resumePdfUrl && (
                    <a
                      href={profile.resumePdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#D6D4CC] bg-white text-sm font-medium text-[#121211] hover:border-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
                    >
                      <FileText className="w-4 h-4" />
                      Download Resume
                    </a>
                  )}
                </motion.div>
              </div>

              <div className="lg:col-span-5">
                <MernTotemStage />
              </div>
            </div>

            {/* Full-Width 4-Column Benchmark Row Below Split */}
            <div className="pt-8 border-t border-[#DFDDD6] grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="text-xs text-[#6B6B66]">Hands-On Tenure</p>
                <p className="font-display text-2xl font-bold tabular-nums mt-1">
                  {profile.yearsExperience}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#6B6B66]">Full-Stack Builds</p>
                <p className="font-display text-2xl font-bold tabular-nums mt-1">
                  {profile.projectsShipped}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#6B6B66]">Primary Stack</p>
                <p className="font-display text-2xl font-bold tabular-nums mt-1">
                  Mongo · Express · React · Node
                </p>
              </div>
              <div>
                <p className="text-xs text-[#6B6B66]">Education</p>
                <p className="font-display text-2xl font-bold tabular-nums text-[#1D4ED8] mt-1">
                  {profile.uptimeMetric}
                </p>
              </div>
            </div>
          </section>

          {/* Subtle Editorial Marquee Divider */}
          <div
            aria-hidden="true"
            className="border-y border-[#DFDDD6] bg-white py-3 overflow-hidden select-none"
          >
            <div className="animate-marquee font-mono text-xs text-[#6B6B66] whitespace-nowrap">
              <span className="pr-2">{ribbonPhrase.repeat(4)}</span>
              <span className="pr-2">{ribbonPhrase.repeat(4)}</span>
            </div>
          </div>

          {/* 01. Elastic Broadsheet Works + Floating Cursor Preview */}
          <BroadsheetWorks projects={profile.projects} />

          {/* 02. Draggable Spring-Physics Wiring Desk */}
          <WiringDeskSandbox />

          {/* 03. Interactive Career Scrubber Timeline */}
          <section id="timeline" className="max-w-[1280px] mx-auto px-6 py-20 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#121211] pb-6">
              <div className="space-y-2">
                <p className="text-xs font-mono text-[#1D4ED8]">03. Engineering Timeline</p>
                <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
                  Career Progression &amp; Scale Milestones
                </h2>
              </div>

              <div className="flex items-center gap-1 p-1 rounded-xl border border-[#DFDDD6] bg-white w-fit">
                {profile.experience.map((exp, idx) => {
                  const active = exp.id === activeExp.id;
                  return (
                    <button
                      key={exp.id}
                      type="button"
                      onClick={() => setSelectedExpId(exp.id)}
                      className={`relative px-3.5 py-2 rounded-lg text-xs font-mono tabular-nums transition-colors whitespace-nowrap shrink-0 ${
                        active ? 'text-white' : 'text-[#52524E] hover:text-[#121211]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="timeline-active-tab"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 bg-[#1D4ED8] rounded-lg"
                        />
                      )}
                      <span className="relative z-10">0{idx + 1} · {exp.period}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-[#DFDDD6] bg-white p-8 md:p-10 space-y-8 shadow-sm">
              {/* Animated SVG Timeline Progress Rail */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-[#6B6B66]">
                  <span>Milestone 0{activeExpIndex + 1} of 0{profile.experience.length}</span>
                  <span className="tabular-nums text-[#1D4ED8]">{activeExp.period}</span>
                </div>
                <div className="h-1.5 rounded-full bg-[#ECEAE2] overflow-hidden">
                  <motion.div
                    className="h-full bg-[#1D4ED8]"
                    animate={{
                      width: `${((activeExpIndex + 1) / profile.experience.length) * 100}%`,
                    }}
                    transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  />
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeExp.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  <div className="lg:col-span-5 space-y-2">
                    <p className="text-sm font-medium text-[#1D4ED8]">{activeExp.company}</p>
                    <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
                      {activeExp.role}
                    </h3>
                  </div>
                  <p className="lg:col-span-7 text-base text-[#4A4A46] leading-relaxed">
                    {activeExp.summary}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </section>

          {profile.education && profile.education.length > 0 && (
            <section id="education" className="max-w-[1280px] mx-auto px-6 pb-20 space-y-6">
              <div className="border-b border-[#121211] pb-4">
                <p className="text-xs font-mono text-[#1D4ED8]">04. Education</p>
                <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
                  Academic Background
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {profile.education.map((item) => (
                  <article key={item.id} className="rounded-xl border border-[#DFDDD6] bg-white p-6 space-y-2">
                    <p className="text-xs font-mono text-[#1D4ED8]">
                      {item.period} · {item.location}
                    </p>
                    <h3 className="font-display text-lg font-bold">{item.degree}</h3>
                    <p className="text-sm text-[#52524E]">{item.institution}</p>
                  </article>
                ))}
              </div>
              {profile.languages && (
                <p className="text-sm text-[#52524E]">Languages: {profile.languages.join(' · ')}</p>
              )}
            </section>
          )}

          {/* 05. Direct Contact & Brief Dispatch */}
          <section id="contact" className="max-w-[1280px] mx-auto px-6 pt-4 pb-24">
            <div className="rounded-2xl border border-[#DFDDD6] bg-white p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 shadow-sm">
              <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
                <div className="space-y-3">
                  <p className="text-xs font-mono text-[#1D4ED8]">05. Direct Contact</p>
                  <h2 className="font-display text-3xl font-bold tracking-tight text-balance">
                    Get in Touch
                  </h2>
                  <p className="text-sm text-[#52524E] leading-relaxed">
                    Contact me using the details below.
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-[#ECEAE2] text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex items-center gap-2.5 hover:text-[#1D4ED8] transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#1D4ED8]" />
                      <span>{profile.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 text-xs font-mono text-[#52524E] hover:text-[#121211]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#1D4ED8]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {profile.phone && (
                    <a
                      href={`tel:${profile.phone}`}
                      className="flex items-center gap-2.5 tabular-nums hover:text-[#1D4ED8] transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#1D4ED8]" />
                      <span>{profile.phone}</span>
                    </a>
                  )}

                  <a
                    href={`https://${profile.github}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 hover:text-[#1D4ED8] transition-colors"
                  >
                    <Github className="w-4 h-4 text-[#1D4ED8]" />
                    <span>{profile.github}</span>
                  </a>
                  <a
                    href={`https://${profile.linkedin}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 hover:text-[#1D4ED8] transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-[#1D4ED8]" />
                    <span>{profile.linkedin}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                {sent ? (
                  <div className="h-full rounded-xl border border-[#DFDDD6] bg-[#FAF9F5] p-8 flex flex-col justify-center space-y-3">
                    <div className="w-9 h-9 rounded-lg bg-[#1D4ED8] text-white flex items-center justify-center">
                      <Check className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-xl font-bold">Brief Dispatched</h3>
                    <p className="text-sm text-[#52524E]">
                      Thank you, {name}. Your inquiry has been formatted for {profile.email}.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="w-fit text-xs font-semibold text-[#1D4ED8] hover:underline"
                    >
                      Send another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="space-y-1.5 block">
                        <span className="text-xs font-medium text-[#52524E]">Your Name</span>
                        <input
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Maya Lin"
                          className="w-full rounded-lg border border-[#D6D4CC] bg-[#FAF9F5] px-3.5 py-2.5 text-sm text-[#121211] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                        />
                      </label>
                      <label className="space-y-1.5 block">
                        <span className="text-xs font-medium text-[#52524E]">Email Address</span>
                        <input
                          required
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="maya@acme.io"
                          className="w-full rounded-lg border border-[#D6D4CC] bg-[#FAF9F5] px-3.5 py-2.5 text-sm text-[#121211] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                        />
                      </label>
                    </div>
                    <label className="space-y-1.5 block">
                      <span className="text-xs font-medium text-[#52524E]">Project Scope</span>
                      <textarea
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Describe your product architecture, API throughput, or timeline..."
                        className="w-full rounded-lg border border-[#D6D4CC] bg-[#FAF9F5] px-3.5 py-2.5 text-sm text-[#121211] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                      />
                    </label>
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-lg bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
                      >
                        Send Brief
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-[#DFDDD6] bg-white">
          <div className="max-w-[1280px] mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6B6B66]">
            <span>
              {profile.name} · {profile.role}
            </span>
            <div className="flex flex-wrap items-center gap-6">
              <a href="#works" className="hover:text-[#121211]">Works</a>
              <a href="#desk" className="hover:text-[#121211]">Wiring Desk</a>
              <a href="#timeline" className="hover:text-[#121211]">Timeline</a>
              <a href="#education" className="hover:text-[#121211]">Education</a>
              <a href="#contact" className="hover:text-[#121211]">Contact</a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
