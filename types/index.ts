export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface Skill {
  name: string;
  category: SkillCategory;
}

export type SkillCategory = "Frontend" | "Backend" | "Database" | "Cloud/Tools";

export interface SkillGroup {
  category: SkillCategory;
  skills: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  email: string;
  github: string;
  linkedin: string;
  location?: string;
}

export interface NavLink {
  label: string;
  href: string;
}
