import { useState, useMemo } from 'react';
import ProjectCard from '@/components/ProjectCard';
import { getProjects } from '@/lib/data';

export default function Projects() {
  const allProjects = getProjects();
  const [selectedTech, setSelectedTech] = useState<string>('Todos');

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

        {/* Technology Filter */}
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
              Nenhum projeto encontrado com a tecnologia selecionada.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
