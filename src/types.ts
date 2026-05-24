export type CategoryType = 'high-school' | 'college' | 'service' | 'office' | 'career-changer' | 'esl';

export interface CategoryGuidance {
  id: CategoryType;
  label: string;
  description: string;
  tone: string;
  tips: string[];
  examples: {
    role: string;
    bulletBefore: string;
    bulletAfter: string;
    explanation: string;
  }[];
}

export interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  professionalSummary: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string; // Line-separated or raw text
  isCurrent: boolean;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  location: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
}

export interface VolunteerWork {
  id: string;
  organization: string;
  role: string;
  description: string;
}

export interface Language {
  id: string;
  name: string;
  proficiency: 'Beginner' | 'Intermediate' | 'Fluent' | 'Native';
}

export interface Reference {
  id: string;
  name: string;
  relationship: string;
  contact: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  experience: WorkExperience[];
  education: Education[];
  skills: string[];
  certifications: Certification[];
  volunteer: VolunteerWork[];
  languages: Language[];
  achievements: string[];
  references: Reference[];
}

export interface SavedDraft {
  id: string;
  title: string;
  category: CategoryType | null;
  lastEdited: string;
  progress: number;
  resume: ResumeData;
}

export interface AppSettings {
  darkMode: boolean;
  autoSaveEnabled: boolean;
  autoSaveInterval: number; // in seconds
  writingTone: 'Professional' | 'Friendly' | 'Confident' | 'Direct' | 'Detailed';
  atsOptimizationLevel: 'Standard' | 'Aggressive' | 'Tailored';
}

export interface OnboardingTip {
  id: string;
  targetId: string;
  text: string;
  completed: boolean;
}
