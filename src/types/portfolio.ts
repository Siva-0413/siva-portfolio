export interface SocialLinks {
  github: string;
  linkedin: string;
  instagram: string;
  email: string;
  phone: string;
}

export interface PersonalInfo {
  name: string;
  shortName: string;
  initials: string;
  title: string;
  roles: string[];
  status: string;
  isAvailable: boolean;
  currentFocus: string;
  location: string;
  email: string;
  phone: string;
  aboutParagraphs: string[];
  interests: string[];
  socials: SocialLinks;
  resumeUrl: string;
  portraitUrl: string;
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  university?: string;
  location: string;
  period: string;
  status: 'current' | 'completed';
  highlights: string[];
}

export interface SkillItem {
  name: string;
  level?: string;
  tag?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  skills: SkillItem[];
}

export interface ProfessionalSkill {
  name: string;
  description: string;
  icon: string;
  tag: string;
}

export interface ProjectPipelineStep {
  title: string;
  icon: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'IoT & AI' | 'Web Development' | 'Data Analytics' | 'Public Tech';
  description: string;
  problem: string;
  solution: string;
  technologies: string[];
  featured?: boolean;
  pipeline?: ProjectPipelineStep[];
  highlights: string[];
  githubUrl?: string;
  demoUrl?: string;
  status: 'Active Development' | 'Completed' | 'Research Prototype';
}

export interface LeadershipActivity {
  id: string;
  title: string;
  role: string;
  organization: string;
  duration?: string;
  description: string;
  impactMetrics: string[];
  technologiesOrSkills: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  verificationBadge?: string;
  skillsCovered: string[];
}
