import React, { useState } from 'react';
import { motion } from 'motion/react';
import { EducationItem, ExperienceItem } from '../types/portfolio';

interface ArcticExperienceStageProps {
  experience: ExperienceItem[];
  education: EducationItem[];
  languages: string[];
}

export const ArcticExperienceStage: React.FC<ArcticExperienceStageProps> = ({
  experience,
  education,
  languages,
}) => {
  const [selectedEduIdx, setSelectedEduIdx] = useState(0);
  const [activeHighlightIdx, setActiveHighlightIdx] = useState(0);

  const primaryExp = experience[0];
  const highlights = primaryExp?.highlights ?? [];
  const activeEdu = education[selectedEduIdx] ?? education[0];

  const skills = [
    'JavaScript (ES6+)',
    'React.js',
    'Node.js',
    'Express.js',
    'MongoDB',
    'REST APIs',
    'JWT Authentication',
    'Axios',
    'Postman',
    'HTML & CSS',
    'Bootstrap',
    'Git & GitHub',
  ];

  return (
    <>
      {/* 02. CodeSynergiX Experience & Interactive Deliverables */}
      <section id="experience" className="max-w-[1280px] mx-auto px-6 py-20 space-y-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono text-[#0F766E]">02. Professional Experience</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-balance">
            Full Stack Web Developer at CodeSynergiX
          </h2>
        </div>

        {primaryExp && (
          <div className="rounded-2xl border border-[#D5E1E3] bg-white p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 shadow-sm">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-mono text-[#0F766E] tabular-nums">
                  {primaryExp.period} · {primaryExp.company}
                </p>
                <h3 className="font-display text-2xl font-bold tracking-tight">
                  {primaryExp.role}
                </h3>
                <p className="text-sm text-[#334651] leading-relaxed">{primaryExp.summary}</p>
              </div>

              <div className="rounded-xl border border-[#E5EEEF] bg-[#F8FAFB] p-4 space-y-1">
                <p className="text-[11px] font-mono text-[#0F766E]">Selected Deliverable</p>
                <p className="text-sm font-medium text-[#0B131E]">
                  {highlights[activeHighlightIdx]}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((item, idx) => {
                const isSelected = idx === activeHighlightIdx;
                return (
                  <motion.button
                    key={item}
                    type="button"
                    whileHover={{ y: -2 }}
                    onClick={() => setActiveHighlightIdx(idx)}
                    className={`text-left rounded-xl border p-4 space-y-2 transition-colors ${
                      isSelected
                        ? 'border-[#0F766E] bg-[#EEF7F6]'
                        : 'border-[#E5EEEF] bg-[#F8FAFB] hover:border-[#0F766E]/50'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isSelected ? 'text-[#0F766E] font-semibold' : 'text-[#64748B]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <p className="text-xs font-medium text-[#0B131E] leading-relaxed">{item}</p>
                  </motion.button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* 03. CodeSynergiX experience, technical skills and education */}
      <section id="skills" className="max-w-[1280px] mx-auto px-6 py-20 space-y-10">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono text-[#0F766E]">03. Credentials &amp; Skills</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-balance">
            CodeSynergiX experience, technical skills and education
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Academic Ladder with Animated Progress Rail */}
          <div className="lg:col-span-7 rounded-2xl border border-[#D5E1E3] bg-white p-6 md:p-8 flex flex-col justify-between space-y-6 shadow-sm">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-[#4B5E68]">
                <span>Academic Progression</span>
                <span className="tabular-nums text-[#0F766E]">{activeEdu?.period}</span>
              </div>
              <div className="h-1.5 rounded-full bg-[#E5EEEF] overflow-hidden">
                <motion.div
                  className="h-full bg-[#0F766E]"
                  animate={{
                    width: `${((education.length - selectedEduIdx) / Math.max(1, education.length)) * 100}%`,
                  }}
                  transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                />
              </div>
            </div>

            <div className="divide-y divide-[#E5EEEF] border-y border-[#E5EEEF]">
              {education.map((edu, idx) => {
                const isSelected = idx === selectedEduIdx;
                return (
                  <button
                    key={edu.id}
                    type="button"
                    onClick={() => setSelectedEduIdx(idx)}
                    className={`w-full py-4 px-3 -mx-3 rounded-xl text-left transition-colors grid grid-cols-1 sm:grid-cols-12 gap-2 items-baseline ${
                      isSelected ? 'bg-[#EEF7F6]' : 'hover:bg-[#F8FAFB]'
                    }`}
                  >
                    <span className="sm:col-span-3 font-mono text-xs tabular-nums text-[#0F766E]">
                      {edu.period}
                    </span>
                    <span className="sm:col-span-6 font-display text-base font-bold text-[#0B131E]">
                      {edu.degree}
                    </span>
                    <span className="sm:col-span-3 text-xs text-[#4B5E68] sm:text-right">
                      {edu.location}
                    </span>
                  </button>
                );
              })}
            </div>

            {activeEdu && (
              <p className="text-xs font-mono text-[#334651]">
                Institution: {activeEdu.institution} · {activeEdu.location}
              </p>
            )}
          </div>

          {/* Skills & Languages Spec Panel */}
          <div className="lg:col-span-5 rounded-2xl border border-[#D5E1E3] bg-white p-6 md:p-8 flex flex-col justify-between space-y-6 shadow-sm">
            <div className="space-y-4">
              <p className="text-xs font-mono text-[#0F766E]">Technical Stack</p>
              <h3 className="font-display text-2xl font-bold tracking-tight">
                Core MERN &amp; Web Engineering Tools
              </h3>
              <p className="text-sm font-mono text-[#0B131E] leading-loose">
                {skills.join(' · ')}
              </p>
            </div>

            <div className="pt-5 border-t border-[#E5EEEF] space-y-2">
              <p className="text-xs font-mono text-[#4B5E68]">Spoken Languages</p>
              <p className="font-display text-lg font-bold text-[#0B131E]">
                {languages.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
