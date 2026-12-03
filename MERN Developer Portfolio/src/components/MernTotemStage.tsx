import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

type LayerLetter = 'M' | 'E' | 'R' | 'N';

interface LayerSpec {
  letter: LayerLetter;
  name: string;
  headline: string;
  metric: string;
  code: string;
}

const LAYERS: LayerSpec[] = [
  {
    letter: 'M',
    name: 'MongoDB',
    headline: 'Managed MongoDB data for JensnMart and the Online Book Reselling Platform.',
    metric: 'Database Operations',
    code: 'JensnMart · Online Book Reselling',
  },
  {
    letter: 'E',
    name: 'Express.js',
    headline: 'Built RESTful APIs with Node.js and Express.js for JensnMart.',
    metric: 'REST APIs',
    code: 'Node.js · Express.js',
  },
  {
    letter: 'R',
    name: 'React.js',
    headline: 'Designed dynamic, responsive user interfaces for JensnMart.',
    metric: 'Responsive UI',
    code: 'React.js · JavaScript (ES6+)',
  },
  {
    letter: 'N',
    name: 'Node.js',
    headline: 'Contributed to JensnMart during a five-month tenure at CodeSynergiX.',
    metric: '5 Months Experience',
    code: 'CodeSynergiX · Dec 2025–Apr 2026',
  },
];

export const MernTotemStage: React.FC = () => {
  const [active, setActive] = useState<LayerLetter>('M');
  const [autoCycle, setAutoCycle] = useState(true);

  useEffect(() => {
    if (!autoCycle) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const order: LayerLetter[] = ['M', 'E', 'R', 'N'];
    const timer = setInterval(() => {
      setActive((prev) => order[(order.indexOf(prev) + 1) % order.length]);
    }, 3200);
    return () => clearInterval(timer);
  }, [autoCycle]);

  const current = LAYERS.find((l) => l.letter === active) ?? LAYERS[0];

  return (
    <div className="rounded-2xl border border-[#DFDDD6] bg-white p-6 md:p-7 flex flex-col justify-between gap-6 h-full shadow-sm">
      <div className="flex items-center justify-between gap-4 border-b border-[#ECEAE2] pb-4">
        <span className="text-xs font-mono text-[#52524E]">
          MERN Kinetic Totem · {current.name}
        </span>
        <button
          type="button"
          onClick={() => setAutoCycle((c) => !c)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0"
        >
          {autoCycle ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{autoCycle ? 'Pause Cycle' : 'Auto Cycle'}</span>
        </button>
      </div>

      {/* Interactive M E R N Selector Keys */}
      <div className="grid grid-cols-4 gap-2">
        {LAYERS.map((layer) => {
          const isSelected = layer.letter === active;
          return (
            <button
              key={layer.letter}
              type="button"
              onMouseEnter={() => {
                setAutoCycle(false);
                setActive(layer.letter);
              }}
              onClick={() => {
                setAutoCycle(false);
                setActive(layer.letter);
              }}
              className={`relative py-3 rounded-xl border text-center transition-colors ${
                isSelected
                  ? 'border-[#1D4ED8] text-white'
                  : 'border-[#E6E4DC] bg-[#FAF9F5] text-[#121211] hover:border-[#1D4ED8]/50'
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="totem-active-bg"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 bg-[#1D4ED8] rounded-[11px]"
                />
              )}
              <span className="relative z-10 font-display text-2xl font-bold block leading-none">
                {layer.letter}
              </span>
              <span
                className={`relative z-10 text-[10px] font-mono block mt-1 ${
                  isSelected ? 'text-blue-100' : 'text-[#6B6B66]'
                }`}
              >
                {layer.name.split(' ')[0]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Animated Geometric Vector Illustration */}
      <div className="relative h-44 rounded-xl border border-[#ECEAE2] bg-[#FAF9F5] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 opacity-50 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(18,18,17,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(18,18,17,0.04) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />

        <AnimatePresence mode="wait">
          <motion.svg
            key={active}
            viewBox="0 0 280 140"
            className="relative z-10 w-64 h-auto"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
          >
            {active === 'M' && (
              <g>
                {[0, 1, 2].map((ring) => (
                  <motion.ellipse
                    key={ring}
                    cx="140"
                    cy={42 + ring * 26}
                    rx="74"
                    ry="16"
                    fill="#F5F3EE"
                    stroke={ring === 0 ? '#1D4ED8' : '#121211'}
                    strokeWidth={ring === 0 ? '2' : '1.2'}
                    animate={{ ry: [15, 18, 15] }}
                    transition={{ duration: 2.8, delay: ring * 0.25, repeat: Infinity }}
                  />
                ))}
                <line x1="66" y1="42" x2="66" y2="94" stroke="#121211" strokeWidth="1.2" />
                <line x1="214" y1="42" x2="214" y2="94" stroke="#121211" strokeWidth="1.2" />
              </g>
            )}

            {active === 'E' && (
              <g>
                {[34, 70, 106].map((y, idx) => (
                  <g key={y}>
                    <line
                      x1="32"
                      y1={y}
                      x2="248"
                      y2={y}
                      stroke="#D4D2CA"
                      strokeWidth="1.2"
                    />
                    <motion.rect
                      x={56 + idx * 36}
                      y={y - 10}
                      width="48"
                      height="20"
                      rx="4"
                      fill={idx === 1 ? '#1D4ED8' : '#121211'}
                      animate={{ x: [56 + idx * 24, 152 - idx * 14, 56 + idx * 24] }}
                      transition={{ duration: 3.4, ease: 'easeInOut', repeat: Infinity }}
                    />
                  </g>
                ))}
              </g>
            )}

            {active === 'R' && (
              <g>
                <motion.circle
                  cx="140"
                  cy="70"
                  r="48"
                  fill="none"
                  stroke="#1D4ED8"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 16, ease: 'linear', repeat: Infinity }}
                  style={{ transformOrigin: '140px 70px' }}
                />
                <motion.ellipse
                  cx="140"
                  cy="70"
                  rx="58"
                  ry="20"
                  fill="none"
                  stroke="#121211"
                  strokeWidth="1.3"
                  animate={{ rotate: [25, 205] }}
                  transition={{ duration: 10, ease: 'linear', repeat: Infinity }}
                  style={{ transformOrigin: '140px 70px' }}
                />
                <circle cx="140" cy="70" r="8" fill="#1D4ED8" />
              </g>
            )}

            {active === 'N' && (
              <g>
                <motion.path
                  d="M 28 70 Q 84 22, 140 70 T 252 70"
                  fill="none"
                  stroke="#1D4ED8"
                  strokeWidth="2.2"
                  strokeDasharray="8 6"
                  animate={{ strokeDashoffset: [28, 0] }}
                  transition={{ duration: 1.4, ease: 'linear', repeat: Infinity }}
                />
                <motion.path
                  d="M 28 70 Q 84 118, 140 70 T 252 70"
                  fill="none"
                  stroke="#121211"
                  strokeWidth="1.3"
                  strokeDasharray="4 6"
                  animate={{ strokeDashoffset: [0, 20] }}
                  transition={{ duration: 1.8, ease: 'linear', repeat: Infinity }}
                />
                {[28, 140, 252].map((cx) => (
                  <circle key={cx} cx={cx} cy="70" r="6" fill="#F5F3EE" stroke="#1D4ED8" strokeWidth="2" />
                ))}
              </g>
            )}
          </motion.svg>
        </AnimatePresence>
      </div>

      {/* Live Layer Readout */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.letter}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16 }}
          className="space-y-2.5"
        >
          <div className="flex items-center justify-between gap-2 text-xs font-mono">
            <span className="font-semibold text-[#121211]">{current.name}</span>
            <span className="text-[#1D4ED8] tabular-nums">{current.metric}</span>
          </div>
          <p className="text-sm text-[#4A4A46] leading-relaxed">{current.headline}</p>
          <code className="block rounded-lg bg-[#F5F3EE] border border-[#E6E4DC] px-3 py-2 text-[11px] font-mono text-[#121211] truncate">
            {current.code}
          </code>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
