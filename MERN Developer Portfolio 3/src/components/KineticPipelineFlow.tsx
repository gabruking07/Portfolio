import React, { useEffect, useState } from 'react';
import { ChevronDown, Play } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { EducationItem, ExperienceItem } from '../types/portfolio';

interface FlowScenario {
  id: string;
  label: string;
  summary: string;
  stages: {
    layer: 'Frontend UI' | 'API Layer' | 'Server Logic' | 'Database';
    action: string;
    code: string;
  }[];
}

const FLOWS: FlowScenario[] = [
  {
    id: 'jensnmart',
    label: 'JensnMart Multi-Role Order',
    summary:
      'Admin, Vendor, and Manager RBAC authorization backed by Express REST APIs and MongoDB.',
    stages: [
      {
        layer: 'Frontend UI',
        action: 'React.js + Axios sends authenticated vendor product/order request',
        code: 'axios.post("/api/orders", payload, { headers: { Authorization } })',
      },
      {
        layer: 'API Layer',
        action: 'Express.js verifies JWT token and checks Vendor/Admin role permissions',
        code: 'router.post("/orders", verifyJwt, requireRole("VENDOR", "ADMIN"))',
      },
      {
        layer: 'Server Logic',
        action: 'Node.js validates product inventory and creates structured order DTO',
        code: 'await orderController.createMultiVendorOrder(req.user, req.body)',
      },
      {
        layer: 'Database',
        action: 'MongoDB persists order, vendor reference, and updated stock totals',
        code: 'await Order.create({ vendorId, products, orderStatus: "PENDING" })',
      },
    ],
  },
  {
    id: 'books',
    label: 'Online Book Reselling Listing',
    summary:
      'Node.js and Express.js listing workflow with upload middleware and role-based CRUD.',
    stages: [
      {
        layer: 'Frontend UI',
        action: 'Bootstrap & EJS form submits book details and cover image file',
        code: '<form action="/books/create" method="POST" enctype="multipart/form-data">',
      },
      {
        layer: 'API Layer',
        action: 'Express route checks logged-in role and parses image upload middleware',
        code: 'router.post("/books/create", isAuth, upload.single("cover"), createBook)',
      },
      {
        layer: 'Server Logic',
        action: 'Node.js saves uploaded path and binds seller/category metadata',
        code: 'const imagePath = req.file ? `/uploads/${req.file.filename}` : ""',
      },
      {
        layer: 'Database',
        action: 'MongoDB stores listing for fast search & admin category management',
        code: 'await Book.create({ title, category, price, sellerId, imagePath })',
      },
    ],
  },
  {
    id: 'dentcare',
    label: 'DentCare Appointment Booking',
    summary:
      'Asynchronous patient & doctor appointment scheduling eliminating manual booking.',
    stages: [
      {
        layer: 'Frontend UI',
        action: 'jQuery & AJAX dispatches selected doctor time slot without page reload',
        code: '$.post("/appointments/schedule.php", { doctorId, slotDate })',
      },
      {
        layer: 'API Layer',
        action: 'PHP endpoint validates session credentials for Patient or Doctor role',
        code: 'if (!isset($_SESSION["patient_id"])) return http_response_code(401);',
      },
      {
        layer: 'Server Logic',
        action: 'Checks slot conflict availability and assigns status to doctor dashboard',
        code: '$stmt = $conn->prepare("INSERT INTO appointments (...) VALUES (...)");',
      },
      {
        layer: 'Database',
        action: 'MySQL commits relational appointment row for both dashboards',
        code: 'SELECT * FROM appointments WHERE doctor_id = ? ORDER BY slot_date;',
      },
    ],
  },
];

interface KineticPipelineFlowProps {
  experience: ExperienceItem[];
  education: EducationItem[];
  languages: string[];
}

export const KineticPipelineFlow: React.FC<KineticPipelineFlowProps> = ({
  experience,
  education,
  languages,
}) => {
  const [flowId, setFlowId] = useState(FLOWS[0].id);
  const [stepIdx, setStepIdx] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [openEduId, setOpenEduId] = useState<string>(education[0]?.id ?? '');

  const activeFlow = FLOWS.find((f) => f.id === flowId) ?? FLOWS[0];

  useEffect(() => {
    if (!animating) return;
    let i = 0;
    setStepIdx(0);
    const id = setInterval(() => {
      i += 1;
      if (i >= 4) {
        setAnimating(false);
        clearInterval(id);
      } else {
        setStepIdx(i);
      }
    }, 520);
    return () => clearInterval(id);
  }, [animating]);

  const skillList = [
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
      {/* 02. Interactive Request Flow Lab */}
      <section id="flow" className="max-w-[1280px] mx-auto px-6 py-20 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono text-[#F59E0B]">02. Live Project Request Flow</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-balance">
              Trace how requests move through my shipped applications
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setAnimating(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F59E0B] text-[#070B18] text-xs font-semibold hover:bg-[#FBBF24] transition-colors whitespace-nowrap shrink-0 w-fit"
          >
            <Play className="w-3.5 h-3.5" />
            <span>{animating ? 'Tracing Request...' : 'Trace Request'}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {FLOWS.map((flow) => {
            const active = flow.id === flowId;
            return (
              <button
                key={flow.id}
                type="button"
                onClick={() => {
                  setAnimating(false);
                  setFlowId(flow.id);
                  setStepIdx(0);
                }}
                className={`px-4 py-2.5 rounded-xl border text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[#F59E0B] bg-[#131C38] text-white'
                    : 'border-[#1E2B4D] bg-[#0E152B] text-[#94A3B8] hover:text-white'
                }`}
              >
                {flow.label}
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl border border-[#1E2B4D] bg-[#0E152B] p-6 md:p-8 space-y-6">
          <p className="text-sm text-[#CBD5E1] border-b border-[#1E2B4D] pb-4">
            {activeFlow.summary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {activeFlow.stages.map((stage, idx) => {
              const isLit = idx === stepIdx;
              return (
                <button
                  key={stage.layer}
                  type="button"
                  onClick={() => {
                    setAnimating(false);
                    setStepIdx(idx);
                  }}
                  className={`text-left rounded-xl border p-5 space-y-2.5 transition-colors ${
                    isLit
                      ? 'border-[#F59E0B] bg-[#162040]'
                      : 'border-[#1E2B4D] bg-[#070B18] hover:border-[#334880]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-base font-bold">{stage.layer}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isLit ? 'text-[#F59E0B]' : 'text-[#64748B]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">{stage.action}</p>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeFlow.id}-${stepIdx}`}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15 }}
              className="rounded-xl border border-[#1E2B4D] bg-[#070B18] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <p className="text-[11px] font-mono text-[#F59E0B]">
                  {activeFlow.stages[stepIdx].layer} Code Pattern
                </p>
                <code className="text-xs md:text-sm font-mono text-[#F8FAFC] break-all">
                  {activeFlow.stages[stepIdx].code}
                </code>
              </div>
              <span className="text-xs font-mono text-[#64748B] whitespace-nowrap shrink-0">
                Step 0{stepIdx + 1} / 04
              </span>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 03. Experience, Education & Skills */}
      <section id="impact" className="max-w-[1280px] mx-auto px-6 py-20 space-y-10">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono text-[#F59E0B]">03. Experience &amp; Academics</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-balance">
            CodeSynergiX experience, technical skills and education
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 6 cols: CodeSynergiX Professional Experience & Technical Skills */}
          <div className="lg:col-span-6 space-y-5">
            {experience.map((exp) => (
              <div
                key={exp.id}
                className="rounded-2xl border border-[#1E2B4D] bg-[#0E152B] p-6 md:p-7 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-[#F59E0B]">{exp.company}</span>
                  <span className="text-[#94A3B8] tabular-nums">{exp.period}</span>
                </div>
                <h3 className="font-display text-xl font-bold">{exp.role}</h3>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">{exp.summary}</p>
                {exp.highlights && (
                  <ul className="space-y-2 pt-3 border-t border-[#1E2B4D] text-xs text-[#94A3B8]">
                    {exp.highlights.map((line) => (
                      <li key={line} className="leading-relaxed">
                        · {line}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            <div className="rounded-2xl border border-[#1E2B4D] bg-[#0E152B] p-6 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[#F59E0B]">Technical Skills</span>
                <span className="text-[#94A3B8]">Languages: {languages.join(' · ')}</span>
              </div>
              <p className="text-sm font-mono text-[#F8FAFC] leading-relaxed">
                {skillList.join(' · ')}
              </p>
            </div>
          </div>

          {/* Right 6 cols: Interactive Education Chronicle Accordion */}
          <div className="lg:col-span-6 rounded-2xl border border-[#1E2B4D] bg-[#0E152B] divide-y divide-[#1E2B4D]">
            {education.map((edu, idx) => {
              const isOpen = openEduId === edu.id;
              return (
                <div key={edu.id} className="p-6">
                  <button
                    type="button"
                    onClick={() => setOpenEduId(isOpen ? '' : edu.id)}
                    className="w-full flex items-center justify-between gap-4 text-left"
                  >
                    <div className="space-y-1">
                      <span className="text-xs font-mono text-[#F59E0B] tabular-nums">
                        0{idx + 1} · {edu.period}
                      </span>
                      <h3 className="font-display text-lg font-bold">{edu.degree}</h3>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#94A3B8] transition-transform shrink-0 ${
                        isOpen ? 'rotate-180 text-[#F59E0B]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16 }}
                        className="mt-3 pt-3 border-t border-[#1E2B4D] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#CBD5E1]"
                      >
                        <span>{edu.institution}</span>
                        <span className="font-mono text-[#94A3B8] shrink-0">{edu.location}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
