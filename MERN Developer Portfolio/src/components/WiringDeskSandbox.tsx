import React, { useRef, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';

interface DeskNode {
  id: string;
  title: string;
  role: string;
  contract: string;
  xPct: number;
  yPct: number;
}

const INITIAL_NODES: DeskNode[] = [
  {
    id: 'react',
    title: 'React Frontend',
    role: 'Responsive React.js interface for JensnMart',
    contract: 'React.js · JavaScript (ES6+)',
    xPct: 14,
    yPct: 48,
  },
  {
    id: 'express',
    title: 'Express API',
    role: 'RESTful APIs built for JensnMart',
    contract: 'Node.js · Express.js',
    xPct: 39,
    yPct: 24,
  },
  {
    id: 'node',
    title: 'Node.js Logic',
    role: 'Full-stack application development at CodeSynergiX',
    contract: 'JensnMart · 5 Months',
    xPct: 62,
    yPct: 50,
  },
  {
    id: 'auth',
    title: 'JWT Auth Guard',
    role: 'JWT authentication and role-based access control',
    contract: 'Admin · Vendor · Manager',
    xPct: 39,
    yPct: 76,
  },
  {
    id: 'mongo',
    title: 'MongoDB Atlas',
    role: 'Product, user, and order data for JensnMart',
    contract: 'MongoDB',
    xPct: 85,
    yPct: 48,
  },
];

const EDGES: [string, string][] = [
  ['react', 'express'],
  ['express', 'node'],
  ['node', 'mongo'],
  ['react', 'auth'],
  ['auth', 'express'],
  ['auth', 'node'],
];

export const WiringDeskSandbox: React.FC = () => {
  const [nodes, setNodes] = useState<DeskNode[]>(INITIAL_NODES);
  const [selectedId, setSelectedId] = useState<string>('node');
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [pulseActive, setPulseActive] = useState<boolean>(true);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const handlePointerDown = (id: string, e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    setSelectedId(id);
    setDraggingId(id);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingId || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nextX = Math.max(9, Math.min(91, ((e.clientX - rect.left) / rect.width) * 100));
    const nextY = Math.max(14, Math.min(86, ((e.clientY - rect.top) / rect.height) * 100));

    setNodes((prev) =>
      prev.map((n) => (n.id === draggingId ? { ...n, xPct: nextX, yPct: nextY } : n))
    );
  };

  const handlePointerUp = () => {
    setDraggingId(null);
  };

  const resetPositions = () => {
    setNodes(INITIAL_NODES);
  };

  const nodeById = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const selectedNode = nodeById[selectedId] ?? nodes[0];

  return (
    <section id="desk" className="max-w-[1280px] mx-auto px-6 py-20 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono text-[#1D4ED8]">02. Interactive Wiring Desk</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-balance">
            Drag any MERN module to stretch the live system conduits
          </h2>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setPulseActive((p) => !p)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
          >
            <Play className="w-3.5 h-3.5" />
            <span>{pulseActive ? 'Pause Signal Pulse' : 'Animate Signal Pulse'}</span>
          </button>

          <button
            type="button"
            onClick={resetPositions}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#D6D4CC] bg-white text-xs font-medium hover:border-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Board</span>
          </button>
        </div>
      </div>

      {/* Interactive Drafting Canvas */}
      <div className="rounded-2xl border border-[#DFDDD6] bg-white overflow-hidden shadow-sm">
        <div
          ref={stageRef}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="relative h-[430px] bg-[#FAF9F5] select-none touch-none overflow-hidden"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(18,18,17,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(18,18,17,0.045) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        >
          {/* Live SVG Bezier Conduits */}
          <svg
            viewBox="0 0 1000 500"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            {EDGES.map(([fromId, toId], idx) => {
              const from = nodeById[fromId];
              const to = nodeById[toId];
              if (!from || !to) return null;

              const x1 = from.xPct * 10;
              const y1 = from.yPct * 5;
              const x2 = to.xPct * 10;
              const y2 = to.yPct * 5;
              const midX = (x1 + x2) / 2;
              const pathD = `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
              const highlighted = selectedId === fromId || selectedId === toId;

              return (
                <g key={`${fromId}-${toId}-${idx}`}>
                  <path
                    d={pathD}
                    fill="none"
                    stroke={highlighted ? '#1D4ED8' : '#C9C6BC'}
                    strokeWidth={highlighted ? 2.4 : 1.4}
                  />
                  {pulseActive && (
                    <motion.path
                      d={pathD}
                      fill="none"
                      stroke="#1D4ED8"
                      strokeWidth="3"
                      strokeDasharray="10 46"
                      animate={{ strokeDashoffset: [112, 0] }}
                      transition={{
                        duration: 1.6 + idx * 0.15,
                        ease: 'linear',
                        repeat: Infinity,
                      }}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* Draggable MERN Module Blocks */}
          {nodes.map((node) => {
            const isSelected = node.id === selectedId;
            const isDragging = node.id === draggingId;

            return (
              <div
                key={node.id}
                onPointerDown={(e) => handlePointerDown(node.id, e)}
                style={{
                  left: `${node.xPct}%`,
                  top: `${node.yPct}%`,
                  transform: `translate(-50%, -50%) scale(${isDragging ? 1.04 : 1})`,
                }}
                className={`absolute w-[148px] sm:w-[172px] rounded-xl border p-3.5 cursor-grab active:cursor-grabbing transition-shadow ${
                  isSelected
                    ? 'border-[#1D4ED8] bg-white shadow-lg ring-2 ring-[#1D4ED8]/15 z-20'
                    : 'border-[#D6D4CC] bg-white/95 shadow-sm hover:border-[#1D4ED8]/60 z-10'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold text-[#121211] truncate">
                    {node.title}
                  </span>
                  <span className="font-mono text-[10px] text-[#1D4ED8] tabular-nums shrink-0">
                    {Math.round(node.xPct)},{Math.round(node.yPct)}
                  </span>
                </div>
                <p className="text-[11px] text-[#52524E] mt-1 line-clamp-2 leading-snug">
                  {node.role}
                </p>
              </div>
            );
          })}
        </div>

        {/* Selected Node Drafting Readout */}
        <div className="border-t border-[#ECEAE2] bg-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-0.5">
            <p className="text-xs font-mono text-[#1D4ED8]">
              Selected Block: {selectedNode.title}
            </p>
            <p className="text-sm text-[#4A4A46]">{selectedNode.role}</p>
          </div>
          <code className="text-xs font-mono text-[#121211] bg-[#F5F3EE] border border-[#E6E4DC] px-3 py-1.5 rounded-lg whitespace-nowrap shrink-0">
            {selectedNode.contract}
          </code>
        </div>
      </div>
    </section>
  );
};
