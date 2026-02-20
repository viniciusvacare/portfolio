import type { GitHubRepo, Project } from '@/types';

const GITHUB_API_BASE = 'https://api.github.com';

let cachedRepos: GitHubRepo[] | null = null;
let cacheTimestamp = 0;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export async function fetchGitHubRepos(username: string): Promise<GitHubRepo[]> {
  const now = Date.now();
  if (cachedRepos && now - cacheTimestamp < CACHE_DURATION) {
    return cachedRepos;
  }

  const response = await fetch(
    `${GITHUB_API_BASE}/users/${username}/repos?per_page=100&sort=pushed&direction=desc`,
    {
      headers: {
        Accept: 'application/vnd.github.mercy-preview+json',
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      response.status === 403
        ? 'Limite de requisições da API do GitHub atingido. Tente novamente em alguns minutos.'
        : `Erro ao buscar repositórios: ${response.status}`
    );
  }

  const repos: GitHubRepo[] = await response.json();

  // Filter out forks and sort by pushed_at
  const filtered = repos
    .filter((repo) => !repo.fork)
    .sort((a, b) => new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime());

  cachedRepos = filtered;
  cacheTimestamp = now;

  return filtered;
}

export function mapRepoToProject(
  repo: GitHubRepo,
  featuredNames: string[]
): Project {
  // Build technologies from topics + language
  const technologies: string[] = [...repo.topics];
  if (repo.language && !technologies.includes(repo.language)) {
    technologies.unshift(repo.language);
  }

  // Format date as YYYY-MM
  const date = repo.pushed_at
    ? repo.pushed_at.substring(0, 7)
    : repo.created_at.substring(0, 7);

  return {
    id: repo.id.toString(),
    title: repo.name,
    description: repo.description || 'Sem descrição disponível.',
    technologies,
    image: '',
    github: repo.html_url,
    demo: repo.homepage || null,
    featured: featuredNames.includes(repo.name),
    date,
    stars: repo.stargazers_count,
    language: repo.language || undefined,
  };
}
