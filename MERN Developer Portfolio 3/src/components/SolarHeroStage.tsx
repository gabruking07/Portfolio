import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, FileText } from 'lucide-react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { PortfolioProfile } from '../types/portfolio';

/* ============================================================================
 * 60fps Celestial Gravity Link Canvas (Cursor-Reactive Triangle Mesh)
 * ========================================================================== */
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  amber: boolean;
}

export const SolarFieldCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let frameId = 0;
    let particles: Particle[] = [];

    const seedParticles = () => {
      const count = width < 768 ? 28 : 54;
      particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: idx % 4 === 0 ? 2.4 : 1.5,
        amber: idx % 3 === 0,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedParticles();
    };

    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };

    const onLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const px = pointerRef.current.x;
      const py = pointerRef.current.y;

      for (const p of particles) {
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          if (pointerRef.current.active) {
            const dx = px - p.x;
            const dy = py - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 170 && dist > 18) {
              p.x += (dx / dist) * 0.35;
              p.y += (dy / dist) * 0.35;
            }
          }
        }
      }

      // Draw crisp geometric connections
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 135) {
            const alpha = (1 - dist / 135) * 0.24;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              a.amber || b.amber
                ? `rgba(245, 158, 11, ${alpha.toFixed(2)})`
                : `rgba(148, 163, 184, ${(alpha * 0.7).toFixed(2)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        if (pointerRef.current.active) {
          const pd = Math.hypot(a.x - px, a.y - py);
          if (pd < 165) {
            const alpha = (1 - pd / 165) * 0.45;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(px, py);
            ctx.strokeStyle = `rgba(245, 158, 11, ${alpha.toFixed(2)})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.amber ? 'rgba(245, 158, 11, 0.85)' : 'rgba(226, 232, 240, 0.45)';
        ctx.fill();
      }

      if (!prefersReduced) {
        frameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
};

/* ============================================================================
 * Animated Count-Up Benchmark Number
 * ========================================================================== */
export const CountUpMetric: React.FC<{ target: number; suffix?: string }> = ({
  target,
  suffix = '',
}) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    let frameId = 0;
    const start = performance.now();
    const duration = 850;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target]);

  return (
    <span className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
};

/* ============================================================================
 * 3D Mouse-Tilting Recruiter Identity Passport (Interactive HR Readiness Card)
 * ========================================================================== */
interface FresherPassportStageProps {
  profile: PortfolioProfile;
  onOpenDrawer: () => void;
}

type PassportTab = 'experience' | 'skills' | 'education';

const PASSPORT_VIEWS: Record<
  PassportTab,
  { label: string; headline: string; rows: [string, string][] }
> = {
  experience: {
    label: 'Experience',
    headline: 'CodeSynergiX · Dec 2025 – Apr 2026',
    rows: [
      ['Role & Experience', 'Full Stack Web Developer (5 Mos)'],
      ['Key Build', 'JensnMart Multi-Vendor Platform'],
      ['Core Focus', 'REST APIs, JWT Auth & React UI'],
    ],
  },
  skills: {
    label: 'Skills',
    headline: 'MERN Stack & Full-Stack Tooling',
    rows: [
      ['Frontend', 'React.js, JS (ES6+), HTML/CSS, Bootstrap'],
      ['Backend & DB', 'Node.js, Express.js, MongoDB, REST APIs'],
      ['Auth & Tools', 'JWT Auth, Axios, Postman, Git & GitHub'],
    ],
  },
  education: {
    label: 'Education',
    headline: 'Master of Computer Applications (MCA)',
    rows: [
      ['MCA (2024–2026)', 'S.S.Agrawal Institute, Navsari'],
      ['BCA (2021–2024)', 'Dolat-Usha Institute, Valsad'],
      ['Languages', 'English · Gujarati · Hindi'],
    ],
  },
};

export const FresherPassportStage: React.FC<FresherPassportStageProps> = ({
  profile,
  onOpenDrawer,
}) => {
  const [tab, setTab] = useState<PassportTab>('experience');
  const [copied, setCopied] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawY, { stiffness: 220, damping: 24 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawY.set(nx * 12);
    rawX.set(-ny * 12);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const active = PASSPORT_VIEWS[tab];

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="rounded-2xl border border-[#1E2B4D] bg-[#0E152B]/95 p-6 md:p-7 flex flex-col justify-between gap-6 h-full shadow-2xl"
      >
        {/* Top Identity Row */}
        <div className="flex items-start justify-between gap-4 border-b border-[#1E2B4D] pb-4">
          <div>
            <p className="text-xs font-mono text-[#F59E0B]">Recruiter Snapshot</p>
            <h2 className="font-display text-xl font-bold mt-1">{profile.name}</h2>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              {profile.role} · {profile.location}
            </p>
          </div>
          <span className="font-mono text-[11px] text-[#F59E0B] tabular-nums shrink-0">
            5 Months Exp
          </span>
        </div>

        {/* Segmented Tab Switcher */}
        <div className="grid grid-cols-3 gap-1 p-1 rounded-xl border border-[#1E2B4D] bg-[#070B18]">
          {(['experience', 'skills', 'education'] as PassportTab[]).map((key) => {
            const isSelected = tab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`relative py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isSelected ? 'text-[#070B18] font-semibold' : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="sapphire-passport-tab"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    className="absolute inset-0 bg-[#F59E0B] rounded-lg"
                  />
                )}
                <span className="relative z-10">{PASSPORT_VIEWS[key].label}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Passport Details */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="space-y-4 flex-1"
          >
            <p className="text-sm font-semibold text-[#F8FAFC]">{active.headline}</p>
            <div className="divide-y divide-[#1E2B4D] border-y border-[#1E2B4D] text-xs">
              {active.rows.map(([k, v]) => (
                <div key={k} className="py-3 flex items-center justify-between gap-4">
                  <span className="font-mono text-[#94A3B8]">{k}</span>
                  <span className="font-medium text-[#F8FAFC] text-right">{v}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Quick HR Actions */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={onOpenDrawer}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F59E0B] text-[#070B18] text-xs font-semibold hover:bg-[#FBBF24] transition-colors whitespace-nowrap shrink-0"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Open ATS Resume</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#1E2B4D] bg-[#070B18] text-xs font-medium text-[#F8FAFC] hover:border-[#F59E0B] transition-colors whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>Email Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
};
