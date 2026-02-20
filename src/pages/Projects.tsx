import { useState, useMemo } from 'react';
import ProjectCard from '@/components/ProjectCard';
import ProjectSourceToggle from '@/components/ProjectSourceToggle';
import { getProjects } from '@/lib/data';
import { useGitHubProjects } from '@/hooks/useGitHubProjects';
import type { ProjectSource } from '@/types';

export default function Projects() {
  const localProjects = getProjects();
  const { projects: githubProjects, isLoading, error, refetch } = useGitHubProjects();
  const [source, setSource] = useState<ProjectSource>('local');
  const [selectedTech, setSelectedTech] = useState<string>('Todos');

  const allProjects = source === 'local' ? localProjects : githubProjects;

  // Reset tech filter when switching source
  const handleSourceChange = (newSource: ProjectSource) => {
    setSource(newSource);
    setSelectedTech('Todos');
  };

  // Extract unique technologies for filter
  const technologies = useMemo(() => {
    const techSet = new Set<string>();
    allProjects.forEach((project) => {
      project.technologies.forEach((tech) => techSet.add(tech));
    });
    return ['Todos', ...Array.from(techSet).sort()];
  }, [allProjects]);

  // Filter and sort projects
  const filteredProjects = useMemo(() => {
    const filtered =
      selectedTech === 'Todos'
        ? allProjects
        : allProjects.filter((p) => p.technologies.includes(selectedTech));

    return filtered.sort((a, b) => b.date.localeCompare(a.date));
  }, [allProjects, selectedTech]);

  return (
    <main className="py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Projetos</h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl">
            Uma coleção dos meus projetos pessoais e profissionais, demonstrando
            diferentes tecnologias e soluções.
          </p>
        </div>

        {/* Source Toggle */}
        <div className="mb-8">
          <ProjectSourceToggle source={source} onSourceChange={handleSourceChange} />
        </div>

        {/* GitHub Loading State */}
        {source === 'github' && isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white dark:bg-gray-800/60 rounded-xl overflow-hidden shadow-sm animate-pulse">
                <div className="h-48 bg-gray-200 dark:bg-gray-700" />
                <div className="p-6 space-y-3">
                  <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full" />
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3" />
                  <div className="flex gap-2 pt-2">
                    <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded-full w-16" />
                    <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded-full w-20" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* GitHub Error State */}
        {source === 'github' && error && !isLoading && (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 dark:bg-red-900/30 text-red-500 dark:text-red-400 rounded-full mb-4">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
              </svg>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-lg mb-2">{error}</p>
            <button
              onClick={refetch}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors mt-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
              </svg>
              Tentar novamente
            </button>
          </div>
        )}

        {/* Content (when not loading and no error, or local source) */}
        {(source === 'local' || (!isLoading && !error)) && (
          <>
            {/* Technology Filter */}
            {allProjects.length > 0 && (
              <div className="mb-10" role="group" aria-label="Filtrar por tecnologia">
                <div className="flex flex-wrap gap-2">
                  {technologies.map((tech) => (
                    <button
                      key={tech}
                      onClick={() => setSelectedTech(tech)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                        selectedTech === tech
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                      }`}
                      aria-pressed={selectedTech === tech}
                    >
                      {tech}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Projects Grid */}
            {filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-gray-400 dark:text-gray-500 text-lg">
                  {source === 'github'
                    ? 'Nenhum repositório público encontrado.'
                    : 'Nenhum projeto encontrado com a tecnologia selecionada.'}
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
