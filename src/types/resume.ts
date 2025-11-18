export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin?: string;
  github?: string;
  website?: string;
  summary: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bullets: string[];
  originalBullets?: string[]; // Store original before optimization
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  achievements: string[];
}

export interface Skill {
  name: string;
  level: number; // 1-10 for heatmap
  category: 'technical' | 'soft' | 'language' | 'tool' | 'framework';
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  link?: string;
  highlights: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  expiryDate?: string;
  credentialId?: string;
}

export interface Resume {
  id: string;
  personalInfo: PersonalInfo;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];
  template: TemplateType;
  createdAt: string;
  updatedAt: string;
}

export interface ResumeVersion {
  id: string;
  resumeId: string;
  versionName: string;
  jobTitle?: string;
  company?: string;
  jobDescription?: string;
  tailoredChanges: string[];
  data: Resume;
  createdAt: string;
}

export type TemplateType = 'modern' | 'classic' | 'minimal' | 'professional' | 'creative';

export interface BulletOptimization {
  original: string;
  optimized: string;
  score: number;
  suggestions: string[];
}
