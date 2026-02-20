import { useState, useEffect, useCallback } from 'react';
import { fetchGitHubRepos, mapRepoToProject } from '@/lib/github';
import { getGitHubUsername, getFeaturedRepoNames } from '@/lib/data';
import type { Project } from '@/types';

interface UseGitHubProjectsReturn {
  projects: Project[];
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useGitHubProjects(): UseGitHubProjectsReturn {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const username = getGitHubUsername();
      if (!username) {
        throw new Error('Username do GitHub não configurado.');
      }

      const featuredNames = getFeaturedRepoNames();
      const repos = await fetchGitHubRepos(username);
      const mapped = repos.map((repo) => mapRepoToProject(repo, featuredNames));

      setProjects(mapped);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro desconhecido ao buscar repositórios.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  return { projects, isLoading, error, refetch: fetchProjects };
}
