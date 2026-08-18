export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  github: string;
  summary: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  highlights: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  highlights?: string[];
}

export interface SkillCategory {
  id: string;
  categoryName: string;
  skills: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  link?: string;
  startDate?: string;
  endDate?: string;
  highlights: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialUrl?: string;
}

export interface CustomSection {
  id: string;
  title: string;
  items: { id: string; title: string; subtitle?: string; date?: string; description?: string }[];
}

export type TemplateId = 'modern-executive' | 'minimalist-modern' | 'creative-professional' | 'classic-ats';

export type FontFamily = 'Inter' | 'Roboto' | 'Playfair Display' | 'Merriweather' | 'Space Grotesk';

export interface StyleSettings {
  templateId: TemplateId;
  fontFamily: FontFamily;
  primaryColor: string;
  accentColor: string;
  fontSize: 'small' | 'medium' | 'large';
  spacing: 'compact' | 'normal' | 'spacious';
}

export interface ResumeData {
  id: string;
  title: string;
  personalInfo: PersonalInfo;
  workExperiences: WorkExperience[];
  educations: Education[];
  skillCategories: SkillCategory[];
  projects: Project[];
  certifications: Certification[];
  customSections: CustomSection[];
  styleSettings: StyleSettings;
  targetJobDescription?: string;
}

export interface ATSAnalysis {
  overallScore: number;
  wordCount: number;
  actionVerbScore: number;
  metricsScore: number;
  keywordMatchScore: number;
  contactScore: number;
  missingKeywords: string[];
  matchedKeywords: string[];
  suggestions: {
    type: 'critical' | 'warning' | 'good';
    message: string;
    action?: string;
  }[];
}
