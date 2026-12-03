import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown, ExternalLink, Play } from 'lucide-react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { MernProject } from '../types/portfolio';
import { ProjectBlueprintVisual } from './ProjectBlueprintVisual';

interface BroadsheetWorksProps {
  projects: MernProject[];
}

export const BroadsheetWorks: React.FC<BroadsheetWorksProps> = ({ projects }) => {
  const [expandedId, setExpandedId] = useState<string>(projects[0]?.id ?? '');
  const [hoveredProject, setHoveredProject] = useState<MernProject | null>(null);
  const [simOutput, setSimOutput] = useState<Record<string, string>>({});

  const cursorX = useMotionValue(-400);
  const cursorY = useMotionValue(-400);
  const smoothX = useSpring(cursorX, { stiffness: 320, damping: 28 });
  const smoothY = useSpring(cursorY, { stiffness: 320, damping: 28 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    cursorX.set(e.clientX + 24);
    cursorY.set(e.clientY - 96);
  };

  const runEndpointSim = (proj: MernProject) => {
    setSimOutput((prev) => ({
      ...prev,
      [proj.id]: JSON.stringify(
        {
            project: proj.title,
            technologies: proj.stack,
            summary: proj.summary,
            resumeNotes: proj.metrics,
        },
        null,
        2
      ),
    }));
  };

  return (
    <section
      id="works"
      onMouseMove={handleMouseMove}
      className="relative max-w-[1280px] mx-auto px-6 py-20 space-y-10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#121211] pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono text-[#1D4ED8]">01. Selected Works Broadsheet</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-balance">
            Projects across full-stack technologies
          </h2>
        </div>
        <p className="text-xs font-mono text-[#52524E] max-w-xs leading-relaxed">
          Hover a project for its visual preview, or expand a row to read the project summary,
          technology stack, and implementation details.
        </p>
      </div>

      {/* Floating Cursor-Following Preview Window (Desktop Only, When Row Is Collapsed) */}
      {hoveredProject && hoveredProject.id !== expandedId && (
        <motion.div
          style={{ x: smoothX, y: smoothY }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.92 }}
          className="hidden lg:block fixed top-0 left-0 w-[300px] h-[185px] rounded-xl border border-[#121211]/15 bg-white shadow-2xl overflow-hidden pointer-events-none z-40"
        >
          <ProjectBlueprintVisual
            kind={hoveredProject.visualKind ?? 'generic'}
            title={hoveredProject.title}
            metrics={hoveredProject.metrics}
            darkSurface={false}
            accentHex="#1D4ED8"
          />
        </motion.div>
      )}

      {/* Ruled Editorial Broadsheet Rows */}
      <div className="divide-y divide-[#D6D4CC] border-b border-[#D6D4CC]">
        {projects.map((project, idx) => {
          const isOpen = expandedId === project.id;

          return (
            <div
              key={project.id}
              onMouseEnter={() => setHoveredProject(project)}
              onMouseLeave={() => setHoveredProject(null)}
              className="transition-colors"
            >
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? '' : project.id)}
                className="w-full py-7 text-left grid grid-cols-1 md:grid-cols-12 gap-4 items-center group"
              >
                <span className="md:col-span-1 font-mono text-xs tabular-nums text-[#1D4ED8]">
                  0{idx + 1}
                </span>

                <span className="md:col-span-5 font-display text-2xl md:text-3xl font-medium tracking-tight group-hover:translate-x-2 transition-transform">
                  {project.title}
                </span>

                <span className="md:col-span-3 text-xs font-mono text-[#52524E]">
                  {project.category}{project.year ? ` · ${project.year}` : ''}
                </span>

                <span className="md:col-span-2 text-xs font-mono tabular-nums text-[#121211]">
                  {project.metrics.split(' · ')[0]}
                </span>

                <span className="md:col-span-1 flex justify-end">
                  <ChevronDown
                    className={`w-5 h-5 text-[#52524E] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#1D4ED8]' : ''
                    }`}
                  />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="pb-10 pt-2 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
                  >
                    <div className="lg:col-span-5 rounded-xl border border-[#DFDDD6] overflow-hidden min-h-[250px]">
                      <ProjectBlueprintVisual
                        kind={project.visualKind ?? 'generic'}
                        title={project.title}
                        metrics={project.metrics}
                        darkSurface={false}
                        accentHex="#1D4ED8"
                      />
                    </div>

                    <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                      <div className="space-y-3">
                        <p className="text-base text-[#272724] leading-relaxed">
                          {project.summary}
                        </p>
                        <p className="text-sm text-[#52524E] leading-relaxed">
                          Architecture: {project.architecture}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="rounded-xl border border-[#DFDDD6] bg-white p-4 space-y-2">
                          <span className="text-[11px] font-mono text-[#1D4ED8]">
                            Resume Details
                          </span>
                          <pre className="text-[11px] font-mono text-[#121211] overflow-x-auto leading-relaxed">
                            {project.mongoSchemaSample}
                          </pre>
                        </div>

                        <div className="rounded-xl border border-[#DFDDD6] bg-white p-4 space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-mono text-[#52524E]">
                              Technology Notes
                            </span>
                            <button
                              type="button"
                              onClick={() => runEndpointSim(project)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#1D4ED8] text-white text-[11px] font-semibold hover:bg-[#1E40AF] whitespace-nowrap shrink-0"
                            >
                              <Play className="w-3 h-3" /> Preview Details
                            </button>
                          </div>
                          <p className="text-[11px] font-mono text-[#121211] break-all">
                            {project.endpointSample}
                          </p>
                          {simOutput[project.id] && (
                            <pre className="text-[11px] font-mono text-[#1D4ED8] bg-[#F5F3EE] rounded-lg p-2.5 overflow-x-auto">
                              {simOutput[project.id]}
                            </pre>
                          )}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#DFDDD6] flex flex-wrap items-center justify-between gap-4 text-xs">
                        <span className="font-mono text-[#52524E]">
                          {project.stack.join(' · ')}
                        </span>
                        <div className="flex items-center gap-4">
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[#121211] hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
                          >
                            <span>GitHub Profile</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                          {project.liveUrl !== project.repoUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#121211] text-white font-medium hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
                            >
                              <span>Live Build</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
};
