import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink, Play } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { MernProject } from '../types/portfolio';
import { ProjectBlueprintVisual } from './ProjectBlueprintVisual';

interface ArcticProjectVaultProps {
  projects: MernProject[];
}

export const ArcticProjectVault: React.FC<ArcticProjectVaultProps> = ({ projects }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [inspectTab, setInspectTab] = useState<'architecture' | 'schema' | 'api'>('architecture');
  const [simLoading, setSimLoading] = useState(false);
  const [simData, setSimData] = useState<Record<string, string>>({});

  const current = projects[activeIdx] ?? projects[0];

  const handleTestRoute = () => {
    setSimLoading(true);
    setTimeout(() => {
      setSimLoading(false);
      setSimData((prev) => ({
        ...prev,
        [current.id]: JSON.stringify(
          {
            status: 200,
            project: current.id,
            endpoint: current.endpointSample.split('->')[0].trim(),
            verified: true,
          },
          null,
          2
        ),
      }));
    }, 300);
  };

  return (
    <section id="projects" className="max-w-[1280px] mx-auto px-6 py-20 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono text-[#0F766E]">01. College Projects</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-balance">
            Three college projects built across MERN and full-stack web technologies
          </h2>
        </div>

        {/* Project Switcher Tabs */}
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl border border-[#D5E1E3] bg-white w-fit">
          {projects.map((proj, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => {
                  setActiveIdx(idx);
                  setInspectTab('architecture');
                }}
                className={`relative px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active ? 'text-white font-semibold' : 'text-[#4B5E68] hover:text-[#0B131E]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="arctic-project-tab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[#0F766E] rounded-lg"
                  />
                )}
                <span className="relative z-10">
                  0{idx + 1}. {proj.title.split('–')[0].trim()}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-[#D5E1E3] bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-sm"
        >
          {/* Left Animated Vector Blueprint */}
          <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-[#E5EEEF] min-h-[300px]">
            <ProjectBlueprintVisual
              kind={current.visualKind ?? 'generic'}
              title={current.title}
              metrics={current.metrics}
              darkSurface={false}
              accentHex="#0F766E"
              className="!bg-[#F8FAFB]"
            />
          </div>

          {/* Right Inspector Panel */}
          <div className="lg:col-span-6 p-6 md:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#4B5E68]">
                <span>
                  {current.category} · {current.year}
                </span>
                <span className="text-[#0F766E] font-medium">{current.metrics}</span>
              </div>

              <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
                {current.title}
              </h3>

              {/* Inspector Mode Switch */}
              <div className="flex items-center gap-1 p-1 rounded-lg border border-[#D5E1E3] bg-[#F3F7F8] w-fit">
                {(
                  [
                    { id: 'architecture', label: 'Architecture' },
                    { id: 'schema', label: 'Data Model' },
                    { id: 'api', label: 'Test Route' },
                  ] as const
                ).map((item) => {
                  const selected = inspectTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setInspectTab(item.id)}
                      className={`relative px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        selected ? 'text-white font-semibold' : 'text-[#4B5E68] hover:text-[#0B131E]'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="arctic-inspect-tab"
                          transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                          className="absolute inset-0 bg-[#0F766E] rounded-md"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                {inspectTab === 'architecture' && (
                  <motion.div
                    key="arch"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-3"
                  >
                    <p className="text-sm text-[#1E293B] leading-relaxed">{current.summary}</p>
                    <p className="text-xs text-[#4B5E68] leading-relaxed">
                      Stack design: {current.architecture}
                    </p>
                  </motion.div>
                )}

                {inspectTab === 'schema' && (
                  <motion.div
                    key="schema"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.15 }}
                    className="rounded-xl border border-[#D5E1E3] bg-[#F8FAFB] p-4"
                  >
                    <pre className="text-xs font-mono text-[#0B131E] overflow-x-auto leading-relaxed">
                      {current.mongoSchemaSample}
                    </pre>
                  </motion.div>
                )}

                {inspectTab === 'api' && (
                  <motion.div
                    key="api"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.15 }}
                    className="rounded-xl border border-[#D5E1E3] bg-[#F8FAFB] p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <code className="text-xs font-mono text-[#0B131E] break-all">
                        {current.endpointSample}
                      </code>
                      <button
                        type="button"
                        onClick={handleTestRoute}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#0F766E] text-white text-xs font-semibold hover:bg-[#115E59] whitespace-nowrap shrink-0"
                      >
                        <Play className="w-3 h-3" />
                        <span>{simLoading ? 'Running...' : 'Run'}</span>
                      </button>
                    </div>

                    {simLoading && (
                      <div className="h-1 rounded-full bg-[#D5E1E3] overflow-hidden">
                        <motion.div
                          initial={{ x: '-100%' }}
                          animate={{ x: '100%' }}
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                          className="h-full w-1/2 bg-[#0F766E]"
                        />
                      </div>
                    )}

                    {simData[current.id] && !simLoading && (
                      <pre className="text-[11px] font-mono text-[#0F766E] bg-white border border-[#D5E1E3] rounded-lg p-3 overflow-x-auto">
                        {simData[current.id]}
                      </pre>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="pt-4 border-t border-[#E5EEEF] flex flex-wrap items-center justify-between gap-4 text-xs">
              <span className="font-mono text-[#4B5E68]">{current.stack.join(' · ')}</span>
              <div className="flex items-center gap-3">
                <a
                  href={current.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#0B131E] hover:text-[#0F766E] whitespace-nowrap shrink-0"
                >
                  <span>GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={current.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#0F766E] text-white font-semibold hover:bg-[#115E59] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>View Code</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
};
