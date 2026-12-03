import React, { useEffect, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PortfolioProfile } from '../types/portfolio';

interface RecruiterDossierDrawerProps {
  open: boolean;
  onClose: () => void;
  profile: PortfolioProfile;
}

export const RecruiterDossierDrawer: React.FC<RecruiterDossierDrawerProps> = ({
  open,
  onClose,
  profile,
}) => {
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const hrSummaryText = `${profile.name} — ${profile.role} (${profile.location})
Phone: ${profile.phone ?? ''} | Email: ${profile.email}
Experience: CodeSynergiX (Dec 2025 – Apr 2026 · 5 Months) — MERN Web Development
College Projects: JensnMart (MERN), Online Book Reselling (Node/MongoDB), DentCare (PHP/MySQL)
Education: MCA (2024–2026, S.S.Agrawal Institute) · BCA (2021–2024, Dolat-Usha Institute)
Skills: JavaScript (ES6+), React.js, Node.js, Express.js, MongoDB, REST APIs, JWT Auth, Axios, Postman, Bootstrap, Git & GitHub
Languages: ${(profile.languages ?? ['English', 'Gujarati', 'Hindi']).join(', ')}
Links: https://${profile.linkedin} · https://${profile.github}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(hrSummaryText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 1800);
    } catch {
      setCopiedSummary(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0B131E]/50 backdrop-blur-sm"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Recruiter Quick Summary"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 w-full max-w-lg h-full bg-white border-l border-[#D5E1E3] p-6 md:p-8 flex flex-col justify-between overflow-y-auto shadow-2xl text-[#0B131E]"
          >
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4 border-b border-[#E5EEEF] pb-5">
                <div>
                  <p className="text-xs font-mono text-[#0F766E]">Recruiter Fast-Scan Dossier</p>
                  <h3 className="font-display text-2xl font-bold mt-1">{profile.name}</h3>
                  <p className="text-xs text-[#4B5E68] mt-0.5">
                    {profile.role} · {profile.location}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close recruiter dossier"
                  className="w-9 h-9 rounded-lg border border-[#D5E1E3] bg-[#F8FAFB] flex items-center justify-center text-[#4B5E68] hover:text-[#0B131E] hover:border-[#0F766E] transition-colors shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 rounded-xl border border-[#D5E1E3] bg-[#F8FAFB] p-4">
                <div>
                  <p className="text-[11px] font-mono text-[#4B5E68]">Experience</p>
                  <p className="text-sm font-semibold text-[#0F766E] mt-0.5">
                    CodeSynergiX (5 Mos)
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-mono text-[#4B5E68]">Education</p>
                  <p className="text-sm font-semibold text-[#0B131E] mt-0.5">MCA (2024 – 2026)</p>
                </div>
                <div>
                  <p className="text-[11px] font-mono text-[#4B5E68]">Phone</p>
                  <p className="text-sm font-semibold text-[#0B131E] tabular-nums mt-0.5">
                    {profile.phone}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-mono text-[#4B5E68]">Languages</p>
                  <p className="text-sm font-semibold text-[#0B131E] mt-0.5">
                    {(profile.languages ?? []).join(' · ')}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-mono text-[#4B5E68]">College Projects &amp; Core Stack</p>
                <div className="divide-y divide-[#E5EEEF] border-y border-[#E5EEEF] text-sm">
                  <div className="py-3 flex items-baseline justify-between gap-4">
                    <span className="font-medium text-[#0B131E]">JensnMart E-Commerce</span>
                    <span className="text-xs font-mono text-[#0F766E]">College · MERN · RBAC</span>
                  </div>
                  <div className="py-3 flex items-baseline justify-between gap-4">
                    <span className="font-medium text-[#0B131E]">Online Book Reselling</span>
                    <span className="text-xs font-mono text-[#0F766E]">College · Node · MongoDB</span>
                  </div>
                  <div className="py-3 flex items-baseline justify-between gap-4">
                    <span className="font-medium text-[#0B131E]">DentCare System</span>
                    <span className="text-xs font-mono text-[#0F766E]">College · PHP · MySQL</span>
                  </div>
                  <div className="py-3 flex items-baseline justify-between gap-4">
                    <span className="font-medium text-[#0B131E]">API &amp; Security</span>
                    <span className="text-xs font-mono text-[#0F766E]">JWT · Axios · Postman</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-mono text-[#4B5E68]">ATS / Slack Copyable Pitch</p>
                <pre className="rounded-xl border border-[#D5E1E3] bg-[#F8FAFB] p-4 text-[11px] font-mono text-[#1E293B] whitespace-pre-wrap leading-relaxed">
                  {hrSummaryText}
                </pre>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-[#E5EEEF] flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopySummary}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#D5E1E3] bg-[#F8FAFB] text-xs font-semibold text-[#0B131E] hover:border-[#0F766E] transition-colors whitespace-nowrap shrink-0"
              >
                {copiedSummary ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#0F766E]" />
                    <span>Copied HR Summary</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#0F766E]" />
                    <span>Copy HR Summary</span>
                  </>
                )}
              </button>

              <a
                href={profile.resumePdfUrl ?? '/assets/resume/Raj_Patel_Resume.pdf'}
                download="Raj_Patel_Resume.pdf"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F766E] text-white text-xs font-semibold hover:bg-[#115E59] transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF Resume</span>
              </a>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
