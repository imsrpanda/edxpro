export interface PersonalInfo {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  website?: string;
  github?: string;
  linkedin?: string;
  summary: string;
  avatarUrl?: string;
  showAvatar?: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description?: string;
  bullets: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  honors?: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  liveUrl?: string;
  githubUrl?: string;
  techStack: string[];
  description?: string;
  bullets: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface CustomSectionItem {
  id: string;
  title: string;
  subtitle?: string;
  date?: string;
  description: string;
}

export interface CustomSection {
  id: string;
  heading: string;
  items: CustomSectionItem[];
}

export interface ResumeData {
  personal: PersonalInfo;
  experiences: ExperienceItem[];
  educations: EducationItem[];
  skillCategories: SkillCategory[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  customSections: CustomSection[];
}

export type TemplateId =
  | 'modern-tech'
  | 'silicon-valley-ats'
  | 'minimalist-executive'
  | 'two-column-sidebar'
  | 'creative-studio'
  | 'nordic-clean'
  | 'compact-one-pager'
  | 'corporate-emerald'
  | 'academic-cv'
  | 'startup-founder'
  | 'cyber-dark-accent'
  | 'ivy-league-classic'
  | 'grid-modern'
  | 'editorial-magazine'
  | 'hybrid-timeline';

export type FontFamily = 'sans' | 'jakarta' | 'roboto' | 'serif' | 'display' | 'mono';
export type FontSize = 'compact' | 'normal' | 'relaxed';
export type Spacing = 'compact' | 'normal' | 'spacious';

export interface ThemeConfig {
  templateId: TemplateId;
  accentColor: string;
  fontFamily: FontFamily;
  fontSize: FontSize;
  spacing: Spacing;
}

export interface TemplateMeta {
  id: TemplateId;
  name: string;
  category: 'Modern' | 'ATS Clean' | 'Executive' | 'Creative' | 'Technical' | 'Academic';
  description: string;
  badge: string;
  popular?: boolean;
}
