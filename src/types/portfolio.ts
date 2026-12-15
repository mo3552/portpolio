export type SkillCategory =
  | 'AI & Data'
  | 'Frontend'
  | 'Backend & Cloud'
  | 'Leadership'
  | 'Other';

export interface ProfileHighlight {
  id: string;
  label: string;
  value: string;
  description?: string;
}

export interface PortfolioProfile {
  name: string;
  englishName?: string;
  title: string;
  description: string;
  availability?: string;
  location: string;
  highlights: ProfileHighlight[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  company: string;
  position: string;
  description: string;
  skills: string[];
  achievements: string[];
  current?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  metric: string;
  link?: string;
  github?: string;
}

export interface SkillItem {
  id: string;
  name: string;
  level: number; // 1 - 5
  category: SkillCategory;
  note?: string;
}

export type ContactType = 'email' | 'phone' | 'location' | 'github' | 'linkedin' | 'website' | 'other';

export interface ContactItem {
  id: string;
  label: string;
  value: string;
  href?: string;
  type: ContactType;
}

export interface PortfolioData {
  version: string;
  updatedAt: string;
  profile: PortfolioProfile;
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  skills: SkillItem[];
  contacts: ContactItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  'AI & Data',
  'Frontend',
  'Backend & Cloud',
  'Leadership',
  'Other',
];
