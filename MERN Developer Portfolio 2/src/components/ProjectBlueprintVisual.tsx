import React from 'react';
import { motion } from 'motion/react';
import { ProjectVisualKind } from '../types/portfolio';

interface ProjectBlueprintVisualProps {
  kind?: ProjectVisualKind;
  title: string;
  metrics?: string;
  darkSurface?: boolean;
  accentHex?: string;
  className?: string;
}

export const ProjectBlueprintVisual: React.FC<ProjectBlueprintVisualProps> = ({
  kind = 'generic',
  title,
  metrics,
  darkSurface = false,
  accentHex = '#F59E0B',
  className = '',
}) => {
  const strokeMain = darkSurface ? '#E4E4E7' : '#18181B';
  const strokeMuted = darkSurface ? '#2E313B' : '#DCDCD6';
  const bgSurface = darkSurface ? 'bg-[#090B11] text-[#F3F2EE]' : 'bg-[#F5F5F2] text-[#111214]';

  return (
    <div
      className={`relative w-full h-full overflow-hidden flex flex-col justify-between p-5 ${bgSurface} ${className}`}
    >
      {/* Precision Architectural Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage: `linear-gradient(to right, ${
            darkSurface ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.045)'
          } 1px, transparent 1px), linear-gradient(to bottom, ${
            darkSurface ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.045)'
          } 1px, transparent 1px)`,
          backgroundSize: '22px 22px',
        }}
      />

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono opacity-80">
        <span className="truncate pr-2">{title}</span>
        {metrics && (
          <span style={{ color: accentHex }} className="tabular-nums shrink-0">
            {metrics.split('·')[0]}
          </span>
        )}
      </div>

      <div className="relative z-10 flex-1 flex items-center justify-center py-2">
        {kind === 'canvas' && (
          <svg viewBox="0 0 320 150" className="w-full max-w-[300px] h-auto" aria-hidden="true">
            <rect x="26" y="24" width="110" height="68" rx="8" fill="none" stroke={strokeMuted} strokeWidth="1.25" />
            <rect x="184" y="54" width="110" height="68" rx="8" fill="none" stroke={strokeMain} strokeWidth="1.25" />
            <motion.path
              d="M 136 58 C 165 58, 155 88, 184 88"
              fill="none"
              stroke={accentHex}
              strokeWidth="1.75"
              strokeDasharray="6 4"
              animate={{ strokeDashoffset: [20, 0] }}
              transition={{ duration: 1.8, ease: 'linear', repeat: Infinity }}
            />
            <motion.g
              animate={{ x: [0, 26, 8, 0], y: [0, -10, 14, 0] }}
              transition={{ duration: 5.5, ease: 'easeInOut', repeat: Infinity }}
            >
              <polygon points="74,48 86,54 79,57 77,64" fill={accentHex} />
              <text x="90" y="58" fill={accentHex} fontSize="9" fontFamily="monospace">
                User A
              </text>
            </motion.g>
            <motion.g
              animate={{ x: [0, -24, 12, 0], y: [0, 12, -8, 0] }}
              transition={{ duration: 6.2, ease: 'easeInOut', repeat: Infinity }}
            >
              <polygon points="236,84 248,90 241,93 239,100" fill={strokeMain} />
              <text x="252" y="94" fill={strokeMain} fontSize="9" fontFamily="monospace">
                User B
              </text>
            </motion.g>
          </svg>
        )}

        {kind === 'ledger' && (
          <svg viewBox="0 0 320 150" className="w-full max-w-[300px] h-auto" aria-hidden="true">
            {[0, 1, 2, 3].map((row) => {
              const y = 26 + row * 28;
              const width = [210, 155, 240, 185][row];
              return (
                <g key={row}>
                  <line x1="24" y1={y + 18} x2="296" y2={y + 18} stroke={strokeMuted} strokeWidth="1" />
                  <rect x="24" y={y} width="32" height="10" rx="2" fill={strokeMuted} />
                  <motion.rect
                    x="68"
                    y={y}
                    height="10"
                    rx="2"
                    fill={row === 1 ? accentHex : strokeMain}
                    initial={{ width: width * 0.65 }}
                    animate={{ width: [width * 0.72, width, width * 0.72] }}
                    transition={{
                      duration: 4.2,
                      delay: row * 0.35,
                      ease: 'easeInOut',
                      repeat: Infinity,
                    }}
                  />
                </g>
              );
            })}
          </svg>
        )}

        {kind === 'telemetry' && (
          <svg viewBox="0 0 320 150" className="w-full max-w-[300px] h-auto" aria-hidden="true">
            <line x1="20" y1="120" x2="300" y2="120" stroke={strokeMuted} strokeWidth="1.2" />
            <line x1="20" y1="75" x2="300" y2="75" stroke={strokeMuted} strokeWidth="1" strokeDasharray="3 3" />
            <line x1="20" y1="35" x2="300" y2="35" stroke={strokeMuted} strokeWidth="1" strokeDasharray="3 3" />
            <motion.path
              d="M 20 105 Q 58 45, 92 84 T 164 56 T 236 74 T 300 42"
              fill="none"
              stroke={accentHex}
              strokeWidth="2.2"
              strokeLinecap="round"
              initial={{ pathLength: 0.25, opacity: 0.7 }}
              animate={{ pathLength: [0.35, 1, 0.35], opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 4.5, ease: 'easeInOut', repeat: Infinity }}
            />
            <motion.circle
              r="4"
              fill={accentHex}
              cx="236"
              cy="74"
              animate={{ scale: [1, 1.45, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 2.2, repeat: Infinity }}
              style={{ transformOrigin: '236px 74px' }}
            />
          </svg>
        )}

        {kind === 'auth' && (
          <svg viewBox="0 0 320 150" className="w-full max-w-[300px] h-auto" aria-hidden="true">
            <motion.circle
              cx="160"
              cy="75"
              r="52"
              fill="none"
              stroke={strokeMuted}
              strokeWidth="1.25"
              strokeDasharray="8 6"
              animate={{ rotate: 360 }}
              transition={{ duration: 22, ease: 'linear', repeat: Infinity }}
              style={{ transformOrigin: '160px 75px' }}
            />
            <motion.circle
              cx="160"
              cy="75"
              r="34"
              fill="none"
              stroke={accentHex}
              strokeWidth="1.75"
              strokeDasharray="44 18"
              animate={{ rotate: -360 }}
              transition={{ duration: 14, ease: 'linear', repeat: Infinity }}
              style={{ transformOrigin: '160px 75px' }}
            />
            <rect
              x="146"
              y="62"
              width="28"
              height="26"
              rx="4"
              fill="none"
              stroke={strokeMain}
              strokeWidth="1.5"
            />
            <circle cx="160" cy="75" r="3" fill={accentHex} />
          </svg>
        )}

        {kind === 'generic' && (
          <svg viewBox="0 0 320 150" className="w-full max-w-[300px] h-auto" aria-hidden="true">
            {[
              { x: 40, label: 'M' },
              { x: 112, label: 'E' },
              { x: 184, label: 'R' },
              { x: 256, label: 'N' },
            ].map((node, idx) => (
              <g key={node.label}>
                {idx < 3 && (
                  <motion.line
                    x1={node.x + 28}
                    y1="75"
                    x2={node.x + 72}
                    y2="75"
                    stroke={accentHex}
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    animate={{ strokeDashoffset: [16, 0] }}
                    transition={{ duration: 1.6, ease: 'linear', repeat: Infinity }}
                  />
                )}
                <motion.rect
                  x={node.x - 16}
                  y="51"
                  width="48"
                  height="48"
                  rx="10"
                  fill="none"
                  stroke={idx === 2 ? accentHex : strokeMain}
                  strokeWidth="1.4"
                  animate={{ y: [51, 47, 51] }}
                  transition={{
                    duration: 3,
                    delay: idx * 0.25,
                    ease: 'easeInOut',
                    repeat: Infinity,
                  }}
                />
                <text
                  x={node.x + 8}
                  y="80"
                  textAnchor="middle"
                  fill={idx === 2 ? accentHex : strokeMain}
                  fontSize="14"
                  fontFamily="monospace"
                  fontWeight="600"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </svg>
        )}
      </div>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono opacity-65">
        <span>MongoDB · Express · React · Node</span>
        <span>Vector Spec</span>
      </div>
    </div>
  );
};

interface DeveloperMonogramVisualProps {
  name: string;
  role: string;
  location: string;
  experience: string;
}

export const DeveloperMonogramVisual: React.FC<DeveloperMonogramVisualProps> = ({
  name,
  role,
  location,
  experience,
}) => {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('') || 'MD';

  return (
    <div className="relative w-full h-full min-h-[300px] bg-[#16171A] text-[#F6F5F0] p-6 flex flex-col justify-between overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#A1A1AA]">
        <span>ARCHITECT DOSSIER</span>
        <span className="tabular-nums">{experience}</span>
      </div>

      <div className="relative z-10 flex items-center justify-center py-6">
        <div className="relative w-36 h-36 flex items-center justify-center">
          <motion.svg
            viewBox="0 0 160 160"
            className="absolute inset-0 w-full h-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 36, ease: 'linear', repeat: Infinity }}
          >
            <circle
              cx="80"
              cy="80"
              r="74"
              fill="none"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <circle
              cx="80"
              cy="80"
              r="60"
              fill="none"
              stroke="#2563EB"
              strokeWidth="1.5"
              strokeDasharray="48 160"
            />
          </motion.svg>
          <span className="font-display text-4xl font-bold tracking-tight">{initials}</span>
        </div>
      </div>

      <div className="relative z-10 space-y-1 border-t border-white/10 pt-3">
        <p className="font-display text-base font-bold truncate">{name}</p>
        <p className="text-xs text-[#A1A1AA] truncate">
          {role} · {location}
        </p>
      </div>
    </div>
  );
};
