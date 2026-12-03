import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Play } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { MernProject } from '../types/portfolio';
import { ProjectBlueprintVisual } from './ProjectBlueprintVisual';

interface KineticBuildsCarouselProps {
  projects: MernProject[];
}

export const KineticBuildsCarousel: React.FC<KineticBuildsCarouselProps> = ({ projects }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [inspectMode, setInspectMode] = useState<'schema' | 'api'>('schema');
  const [simRunning, setSimRunning] = useState(false);
  const [simJson, setSimJson] = useState<Record<string, string>>({});

  const active = projects[activeIndex] ?? projects[0];
  const total = projects.length;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const runRouteTest = () => {
    setSimRunning(true);
    setTimeout(() => {
      setSimRunning(false);
      setSimJson((prev) => ({
        ...prev,
        [active.id]: JSON.stringify(
          {
            project: active.title,
            technologies: active.stack,
            summary: active.summary,
            resumeNotes: active.metrics,
          },
          null,
          2
        ),
      }));
    }, 320);
  };

  return (
    <section id="builds" className="max-w-[1280px] mx-auto px-6 py-20 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono text-[#F59E0B]">01. Selected Projects</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-balance">
            Resume projects with their technologies and implementation details
          </h2>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous build"
            className="w-10 h-10 rounded-xl border border-[#1E2B4D] bg-[#0E152B] flex items-center justify-center hover:border-[#F59E0B] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next build"
            className="w-10 h-10 rounded-xl border border-[#1E2B4D] bg-[#0E152B] flex items-center justify-center hover:border-[#F59E0B] transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Interactive Project Selector Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {projects.map((proj, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <motion.button
              key={proj.id}
              type="button"
              whileHover={{ y: -3 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setActiveIndex(idx)}
              className={`text-left rounded-2xl border p-5 space-y-2.5 transition-colors ${
                isSelected
                  ? 'border-[#F59E0B] bg-[#131C38]'
                  : 'border-[#1E2B4D] bg-[#0E152B] hover:border-[#334880]'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono">
                <span className={isSelected ? 'text-[#F59E0B]' : 'text-[#94A3B8]'}>
                  0{idx + 1}
                </span>
                {proj.year && <span className="text-[#64748B] tabular-nums">{proj.year}</span>}
              </div>
              <h3 className="font-display text-lg font-bold tracking-tight line-clamp-1">
                {proj.title}
              </h3>
              <p className="text-xs text-[#94A3B8] truncate">{proj.category}</p>
            </motion.button>
          );
        })}
      </div>

      {/* Active Build Spotlight Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, scale: 0.985, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.99, y: -6 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-[#1E2B4D] bg-[#0E152B] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-2xl"
        >
          <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-[#1E2B4D] min-h-[300px]">
            <ProjectBlueprintVisual
              kind={active.visualKind ?? 'generic'}
              title={active.title}
              metrics={active.metrics}
              darkSurface
              accentHex="#F59E0B"
              className="!bg-[#090F22]"
            />
          </div>

          <div className="lg:col-span-6 p-6 md:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#94A3B8]">
                <span>
                  {active.category}{active.year ? ` · ${active.year}` : ''}
                </span>
                <span className="text-[#F59E0B] tabular-nums">{active.metrics}</span>
              </div>

              <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
                {active.title}
              </h3>

              <p className="text-sm text-[#CBD5E1] leading-relaxed">{active.summary}</p>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Architecture: {active.architecture}
              </p>

              {/* Toggle Between Project Details & Technology Notes */}
              <div className="flex items-center gap-1 p-1 rounded-lg border border-[#1E2B4D] bg-[#070B18] w-fit">
                {(
                  [
                    { id: 'schema', label: 'Project Details' },
                    { id: 'api', label: 'Technology Notes' },
                  ] as const
                ).map((item) => {
                  const selected = inspectMode === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setInspectMode(item.id)}
                      className={`relative px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        selected ? 'text-[#070B18] font-semibold' : 'text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="sapphire-build-tab"
                          transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                          className="absolute inset-0 bg-[#F59E0B] rounded-md"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {inspectMode === 'schema' ? (
                <div className="rounded-xl border border-[#1E2B4D] bg-[#070B18] p-4">
                  <pre className="text-xs font-mono text-[#E2E8F0] overflow-x-auto leading-relaxed">
                    {active.mongoSchemaSample}
                  </pre>
                </div>
              ) : (
                <div className="rounded-xl border border-[#1E2B4D] bg-[#070B18] p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <code className="text-xs font-mono text-[#F8FAFC] break-all">
                      {active.endpointSample}
                    </code>
                    <button
                      type="button"
                      onClick={runRouteTest}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#F59E0B] text-[#070B18] text-xs font-semibold hover:bg-[#FBBF24] whitespace-nowrap shrink-0"
                    >
                      <Play className="w-3 h-3" />
                      <span>{simRunning ? 'Loading...' : 'Preview'}</span>
                    </button>
                  </div>

                  {simRunning && (
                    <div className="h-1 rounded-full bg-[#1E2B4D] overflow-hidden">
                      <motion.div
                        initial={{ x: '-100%' }}
                        animate={{ x: '100%' }}
                        transition={{ duration: 0.32, ease: 'easeInOut' }}
                        className="h-full w-1/2 bg-[#F59E0B]"
                      />
                    </div>
                  )}

                  {simJson[active.id] && !simRunning && (
                    <pre className="text-[11px] font-mono text-[#FBBF24] bg-[#0E152B] rounded-lg p-3 overflow-x-auto">
                      {simJson[active.id]}
                    </pre>
                  )}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[#1E2B4D] flex flex-wrap items-center justify-between gap-4 text-xs">
              <span className="font-mono text-[#94A3B8]">{active.stack.join(' · ')}</span>
              <div className="flex items-center gap-3">
                <a
                  href={active.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#E2E8F0] hover:text-[#F59E0B] whitespace-nowrap shrink-0"
                >
                  <span>GitHub Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                {active.liveUrl !== active.repoUrl && (
                  <a
                    href={active.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#F59E0B] text-[#070B18] font-semibold hover:bg-[#FBBF24] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Live Build</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
};
