export type TemplateId =
  | 'orbit'
  | 'chronicle'
  | 'mosaic'
  | 'blueprint'
  | 'command'
  | 'horizon'
  | 'monograph'
  | 'gridline'
  | 'ledger'
  | 'noir';

export type TemplateCategory =
  | 'All'
  | 'Experimental & Kinetic'
  | 'Spatial & Interactive'
  | 'Systems & CLI'
  | 'Editorial'
  | 'Dark & Minimal';

export type AccentId = 'cobalt' | 'emerald' | 'vermilion' | 'amber';

export type ProjectVisualKind = 'canvas' | 'ledger' | 'telemetry' | 'auth' | 'generic';

export interface MernProject {
  id: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  architecture: string;
  stack: string[];
  metrics: string;
  endpointSample: string;
  mongoSchemaSample: string;
  repoUrl: string;
  liveUrl: string;
  visualKind?: ProjectVisualKind;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  summary: string;
  highlights?: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
}

export interface StackLayer {
  layer: 'MongoDB' | 'Express.js' | 'React' | 'Node.js';
  focus: string;
  tools: string[];
}

export interface PortfolioProfile {
  name: string;
  role: string;
  location: string;
  availability: string;
  headline: string;
  bio: string;
  email: string;
  phone?: string;
  github: string;
  linkedin: string;
  languages?: string[];
  resumePdfUrl?: string;
  yearsExperience: string;
  projectsShipped: string;
  uptimeMetric: string;
  stackLayers: StackLayer[];
  projects: MernProject[];
  experience: ExperienceItem[];
  education?: EducationItem[];
}

export interface TemplateMeta {
  id: TemplateId;
  index: string;
  name: string;
  category: Exclude<TemplateCategory, 'All'>;
  tagline: string;
  description: string;
  idealFor: string;
  paletteLabel: string;
  swatches: [string, string, string];
  highlights: string[];
}
