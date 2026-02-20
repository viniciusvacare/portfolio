import profileData from '@/data/profile.json';
import skillsData from '@/data/skills.json';
import projectsData from '@/data/projects.json';
import educationData from '@/data/education.json';
import experienceData from '@/data/experience.json';

import type {
  Profile,
  Skills,
  Project,
  EducationData,
  ExperienceData,
} from '@/types';

export function getProfile(): Profile {
  return profileData as Profile;
}

export function getSkills(): Skills {
  return skillsData as Skills;
}

export function getProjects(): Project[] {
  return (projectsData as { projects: Project[] }).projects;
}

export function getFeaturedProjects(): Project[] {
  return getProjects().filter((project) => project.featured);
}

export function getEducation(): EducationData {
  return educationData as EducationData;
}

export function getExperience(): ExperienceData {
  return experienceData as ExperienceData;
}

export function getGitHubUsername(): string {
  const profile = getProfile();
  const url = profile.links.github;
  return url.replace(/\/$/, '').split('/').pop() || '';
}

export function getFeaturedRepoNames(): string[] {
  const profile = getProfile();
  return profile.featuredRepos || [];
}
