import React, { useState } from 'react';
import {
  ArrowDownRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import { motion, MotionConfig, useScroll, useSpring } from 'motion/react';
import { DEFAULT_PORTFOLIO } from './data/defaultPortfolio';
import {
  CountUpMetric,
  FresherPassportStage,
  SolarFieldCanvas,
} from './components/SolarHeroStage';
import { KineticBuildsCarousel } from './components/KineticBuildsCarousel';
import { KineticPipelineFlow } from './components/KineticPipelineFlow';
import { RecruiterDossierDrawer } from './components/RecruiterDossierDrawer';

export default function App() {
  const profile = DEFAULT_PORTFOLIO;
  const [drawerOpen, setDrawerOpen] = useState(false);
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

  const ribbonPhrase =
    'raj patel · full stack mern developer · codesynergix · jensnmart · mca 2024–2026 · valsad, gujarat · ';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#070B18] text-[#F8FAFC]">
        {/* Clean 3-Zone Top Bar Contract + Scroll Hairline */}
        <header className="border-b border-[#1E2B4D] bg-[#070B18]/90 backdrop-blur-sm sticky top-0 z-30">
          <div className="max-w-[1280px] mx-auto px-6 py-4 flex items-center justify-between gap-8">
            <a
              href="#top"
              className="font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0"
            >
              {profile.name}
            </a>

            <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#94A3B8]">
              <a
                href="#builds"
                className="hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
              >
                Builds
              </a>
              <a
                href="#flow"
                className="hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
              >
                Live Flow
              </a>
              <a
                href="#impact"
                className="hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
              >
                Impact
              </a>
              <a
                href="#contact"
                className="hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
              >
                Contact
              </a>
            </nav>

            <a
              href="#contact"
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#F59E0B] text-[#070B18] hover:bg-[#FBBF24] transition-colors whitespace-nowrap shrink-0"
            >
              Hire Me
            </a>
          </div>

          <motion.div
            style={{ scaleX, transformOrigin: '0% 50%' }}
            className="h-[2px] bg-[#F59E0B] w-full"
            aria-hidden="true"
          />
        </header>

        <main id="top">
          {/* Midnight Sapphire Celestial Hero + 3D Tilting Recruiter Passport */}
          <section className="relative overflow-hidden border-b border-[#1E2B4D]">
            <SolarFieldCanvas />

            <div className="relative z-10 max-w-[1280px] mx-auto px-6 pt-12 pb-16 space-y-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
                <div className="lg:col-span-7 flex flex-col justify-between space-y-8 py-2">
                  <div className="space-y-6">
                    <motion.p
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22 }}
                      className="text-xs font-mono text-[#F59E0B]"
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
                      className="text-base md:text-lg text-[#CBD5E1] leading-relaxed max-w-2xl"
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
                      href="#builds"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F59E0B] text-[#070B18] text-sm font-semibold hover:bg-[#FBBF24] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Explore Builds</span>
                      <ArrowDownRight className="w-4 h-4" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setDrawerOpen(true)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#1E2B4D] bg-[#0E152B]/90 text-sm font-medium text-[#F8FAFC] hover:border-[#F59E0B] transition-colors whitespace-nowrap shrink-0"
                    >
                      <FileText className="w-4 h-4 text-[#F59E0B]" />
                      <span>Recruiter Brief</span>
                    </button>
                  </motion.div>
                </div>

                <div className="lg:col-span-5">
                  <FresherPassportStage
                    profile={profile}
                    onOpenDrawer={() => setDrawerOpen(true)}
                  />
                </div>
              </div>

              {/* Full-Width 4-Column Benchmark Row */}
              <div className="pt-8 border-t border-[#1E2B4D] grid grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <p className="text-xs text-[#94A3B8]">CodeSynergiX Experience</p>
                  <p className="font-display text-2xl font-bold tabular-nums mt-1">
                    <CountUpMetric target={5} suffix=" Months Exp" />
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#94A3B8]">Shipped Projects</p>
                  <p className="font-display text-2xl font-bold tabular-nums mt-1">
                    <CountUpMetric target={3} suffix=" Flagship Builds" />
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#94A3B8]">Qualification</p>
                  <p className="font-display text-2xl font-bold tabular-nums mt-1">
                    MCA · BCA
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#94A3B8]">Core Specialization</p>
                  <p className="font-display text-2xl font-bold tabular-nums text-[#F59E0B] mt-1">
                    MERN · REST · JWT
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Subtle Kinetic Marquee Divider */}
          <div
            aria-hidden="true"
            className="border-b border-[#1E2B4D] bg-[#0E152B] py-3 overflow-hidden select-none"
          >
            <div className="animate-marquee font-mono text-xs text-[#94A3B8] whitespace-nowrap">
              <span className="pr-2">{ribbonPhrase.repeat(4)}</span>
              <span className="pr-2">{ribbonPhrase.repeat(4)}</span>
            </div>
          </div>

          {/* 01. Horizontal Build Selector & Spotlight Stage */}
          <KineticBuildsCarousel projects={profile.projects} />

          {/* 02. Live Project Request Tracer & 03. CodeSynergiX Experience + Education */}
          <KineticPipelineFlow
            experience={profile.experience}
            education={profile.education ?? []}
            languages={profile.languages ?? ['English', 'Gujarati', 'Hindi']}
          />

          {/* 04. Direct Contact & Brief Dispatch */}
          <section id="contact" className="max-w-[1280px] mx-auto px-6 pt-4 pb-24">
            <div className="rounded-2xl border border-[#1E2B4D] bg-[#0E152B] p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
                <div className="space-y-3">
                  <p className="text-xs font-mono text-[#F59E0B]">04. Direct Contact</p>
                  <h2 className="font-display text-3xl font-bold tracking-tight text-balance">
                    Open to Junior MERN &amp; Full-Stack Roles
                  </h2>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">
                    {profile.availability}. Reach out directly for interviews, technical tasks, or team roles.
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-[#1E2B4D] text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex items-center gap-2.5 hover:text-[#F59E0B] transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#F59E0B]" />
                      <span>{profile.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 text-xs font-mono text-[#94A3B8] hover:text-white"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#F59E0B]" />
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
                      className="flex items-center gap-2.5 tabular-nums hover:text-[#F59E0B] transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#F59E0B]" />
                      <span>{profile.phone}</span>
                    </a>
                  )}

                  <a
                    href={`https://${profile.github}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 hover:text-[#F59E0B] transition-colors"
                  >
                    <Github className="w-4 h-4 text-[#F59E0B]" />
                    <span>{profile.github}</span>
                  </a>
                  <a
                    href={`https://${profile.linkedin}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 hover:text-[#F59E0B] transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-[#F59E0B]" />
                    <span>{profile.linkedin}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                {sent ? (
                  <div className="h-full rounded-xl border border-[#1E2B4D] bg-[#070B18] p-8 flex flex-col justify-center space-y-3">
                    <div className="w-9 h-9 rounded-lg bg-[#F59E0B] text-[#070B18] flex items-center justify-center">
                      <Check className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-xl font-bold">Note Dispatched</h3>
                    <p className="text-sm text-[#CBD5E1]">
                      Thank you, {name}. Your message has been formatted for {profile.email}.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="w-fit text-xs font-semibold text-[#F59E0B] hover:underline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="space-y-1.5 block">
                        <span className="text-xs font-medium text-[#CBD5E1]">Your Name</span>
                        <input
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Maya Lin"
                          className="w-full rounded-lg border border-[#1E2B4D] bg-[#070B18] px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                      </label>
                      <label className="space-y-1.5 block">
                        <span className="text-xs font-medium text-[#CBD5E1]">Email Address</span>
                        <input
                          required
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="maya@acme.io"
                          className="w-full rounded-lg border border-[#1E2B4D] bg-[#070B18] px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                      </label>
                    </div>
                    <label className="space-y-1.5 block">
                      <span className="text-xs font-medium text-[#CBD5E1]">Role or Interview Note</span>
                      <textarea
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share role details, team stack, or interview schedule..."
                        className="w-full rounded-lg border border-[#1E2B4D] bg-[#070B18] px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                    </label>
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-lg bg-[#F59E0B] text-[#070B18] text-sm font-semibold hover:bg-[#FBBF24] transition-colors whitespace-nowrap shrink-0"
                      >
                        Send Message
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-[#1E2B4D]">
          <div className="max-w-[1280px] mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#64748B]">
            <span>
              {profile.name} · {profile.role}
            </span>
            <div className="flex flex-wrap items-center gap-6">
              <a href="#builds" className="hover:text-[#F8FAFC]">Builds</a>
              <a href="#flow" className="hover:text-[#F8FAFC]">Live Flow</a>
              <a href="#impact" className="hover:text-[#F8FAFC]">Impact</a>
              <a href="#contact" className="hover:text-[#F8FAFC]">Contact</a>
            </div>
          </div>
        </footer>

        <RecruiterDossierDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          profile={profile}
        />
      </div>
    </MotionConfig>
  );
}
