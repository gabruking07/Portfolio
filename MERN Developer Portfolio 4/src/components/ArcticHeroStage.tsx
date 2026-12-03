import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, FileText } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PortfolioProfile } from '../types/portfolio';

/* ============================================================================
 * 60fps Arctic Isometric Grid & Expanding Pointer Ripple Canvas
 * ========================================================================== */
interface RippleWave {
  x: number;
  y: number;
  r: number;
  alpha: number;
}

export const ArcticRippleCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ripplesRef = useRef<RippleWave[]>([]);
  const lastEmitRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let frameId = 0;
    let tick = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: PointerEvent) => {
      if (prefersReduced) return;
      const now = performance.now();
      if (now - lastEmitRef.current < 90) return;
      lastEmitRef.current = now;
      const rect = canvas.getBoundingClientRect();
      ripplesRef.current.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        r: 8,
        alpha: 0.36,
      });
    };

    window.addEventListener('pointermove', onMove, { passive: true });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Clean architectural isometric grid lines
      const spacing = 52;
      ctx.strokeStyle = 'rgba(15, 118, 110, 0.065)';
      ctx.lineWidth = 1;

      for (let x = -height; x < width + height; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + height * 0.45, height);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(x, height);
        ctx.lineTo(x + height * 0.45, 0);
        ctx.stroke();
      }

      // Gentle ambient drifting wave arc
      ctx.beginPath();
      for (let x = 0; x <= width; x += 24) {
        const y =
          height * 0.68 +
          Math.sin(x * 0.008 + tick * 0.025) * 16 +
          Math.cos(x * 0.004 - tick * 0.015) * 8;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(15, 118, 110, 0.14)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Draw & expand pointer ripples
      ripplesRef.current = ripplesRef.current.filter((rip) => {
        rip.r += 2.2;
        rip.alpha -= 0.009;
        if (rip.alpha <= 0) return false;

        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(15, 118, 110, ${rip.alpha.toFixed(2)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
        return true;
      });

      tick += 1;
      if (!prefersReduced) {
        frameId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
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
 * Smooth Count-Up Metric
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
    const duration = 800;

    const step = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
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
 * Interactive Floating 4-Layer Stack Stage (Isometric Perspective Stack)
 * ========================================================================== */
interface LayerCard {
  id: string;
  name: string;
  tools: string;
  detail: string;
}

const STACK_PLANES: LayerCard[] = [
  {
    id: 'react',
    name: '01. React.js UI Layer',
    tools: 'React.js · ES6+ · Bootstrap · Axios',
    detail: 'Responsive multi-role dashboards for Admin, Vendor, Manager, Patient and Doctor views.',
  },
  {
    id: 'express',
    name: '02. Express.js REST Gateway',
    tools: 'Express.js · REST APIs · Upload Middleware',
    detail: 'Modular API routes handling authentication, CRUD operations and multipart file uploads.',
  },
  {
    id: 'node',
    name: '03. Node.js & JWT Security',
    tools: 'Node.js · JWT Auth · RBAC · Postman',
    detail: 'Role-based access control, token verification, debugging and API performance tuning.',
  },
  {
    id: 'mongo',
    name: '04. MongoDB Storage Layer',
    tools: 'MongoDB · Structured CRUD · MySQL',
    detail: 'Reliable product, order, user and book collection operations built for fast retrieval.',
  },
];

interface IsometricStackStageProps {
  profile: PortfolioProfile;
  onOpenDrawer: () => void;
}

export const IsometricStackStage: React.FC<IsometricStackStageProps> = ({
  profile,
  onOpenDrawer,
}) => {
  const [activeId, setActiveId] = useState<string>('react');
  const [copied, setCopied] = useState(false);

  const selected = STACK_PLANES.find((l) => l.id === activeId) ?? STACK_PLANES[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-2xl border border-[#D5E1E3] bg-white p-6 md:p-7 flex flex-col justify-between gap-5 h-full shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-[#E5EEEF] pb-4 text-xs font-mono">
        <span className="text-[#0F766E] font-medium">Interactive MERN Architecture</span>
        <span className="text-[#4B5E68]">{profile.location}</span>
      </div>

      {/* Sliding Layered Stack Selector */}
      <div className="space-y-2.5">
        {STACK_PLANES.map((layer) => {
          const isSelected = layer.id === activeId;
          return (
            <motion.button
              key={layer.id}
              type="button"
              onMouseEnter={() => setActiveId(layer.id)}
              onClick={() => setActiveId(layer.id)}
              animate={{ x: isSelected ? 10 : 0 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              className={`w-full text-left rounded-xl border px-4 py-3 transition-colors ${
                isSelected
                  ? 'border-[#0F766E] bg-[#EEF7F6] shadow-xs'
                  : 'border-[#E5EEEF] bg-[#F8FAFB] hover:border-[#0F766E]/50'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-sm font-bold text-[#0B131E]">
                  {layer.name}
                </span>
                <span className="text-[11px] font-mono text-[#0F766E] truncate">
                  {layer.tools.split('·')[0]}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Focused Layer Detail */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selected.id}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16 }}
          className="rounded-xl border border-[#E5EEEF] bg-[#F8FAFB] p-4 space-y-1.5"
        >
          <p className="text-[11px] font-mono text-[#0F766E]">{selected.tools}</p>
          <p className="text-xs text-[#334651] leading-relaxed">{selected.detail}</p>
        </motion.div>
      </AnimatePresence>

      {/* Quick HR Actions */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenDrawer}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0F766E] text-white text-xs font-semibold hover:bg-[#115E59] transition-colors whitespace-nowrap shrink-0"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Open HR Dossier</span>
        </button>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#D5E1E3] bg-[#F8FAFB] text-xs font-medium text-[#0B131E] hover:border-[#0F766E] transition-colors whitespace-nowrap shrink-0"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#0F766E]" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-[#0F766E]" />
              <span>Copy Email</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
