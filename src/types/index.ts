export interface Profile {
  name: string;
  title: string;
  bio: string;
  location: string;
  email: string;
  phone: string;
  links: {
    github: string;
    linkedin: string;
    portfolio: string;
  };
  avatar: string;
  featuredRepos?: string[];
}

export interface Language {
  name: string;
  level: string;
}

export interface Framework {
  name: string;
  category: string;
}

export interface Skills {
  languages: Language[];
  frameworks: Framework[];
  tools: string[];
  databases: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  github: string;
  demo: string | null;
  featured: boolean;
  date: string;
  stars?: number;
  language?: string;
}

export type ProjectSource = 'local' | 'github';

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  topics: string[];
  fork: boolean;
  pushed_at: string;
  created_at: string;
}

export interface ProjectsData {
  projects: Project[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
  status: string;
  description: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  credential: string;
}

export interface EducationData {
  education: Education[];
  certifications: Certification[];
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  period: string;
  current: boolean;
  description: string;
  technologies: string[];
  achievements: string[];
}

export interface ExperienceData {
  experience: Experience[];
}
