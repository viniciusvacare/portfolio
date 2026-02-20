import type { Experience } from '@/types';

interface ExperienceCardProps {
  experience: Experience;
}

export default function ExperienceCard({ experience }: ExperienceCardProps) {
  return (
    <article className="relative pl-8 pb-10 last:pb-0 group">
      {/* Timeline line */}
      <div className="absolute left-0 top-2 bottom-0 w-px bg-gray-200 dark:bg-gray-700 group-last:hidden" aria-hidden="true" />

      {/* Timeline dot */}
      <div
        className={`absolute left-0 top-2 w-2.5 h-2.5 rounded-full -translate-x-1 ${
          experience.current
            ? 'bg-accent-500 ring-4 ring-accent-100 dark:ring-accent-900/40'
            : 'bg-gray-300 dark:bg-gray-600 ring-4 ring-gray-50 dark:ring-gray-800'
        }`}
        aria-hidden="true"
      />

      <div className="bg-white dark:bg-gray-800/60 rounded-xl p-6 shadow-sm hover:shadow-md dark:shadow-gray-900/30 transition-shadow">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">{experience.position}</h3>
            <p className="text-primary-600 dark:text-primary-400 font-medium">{experience.company}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500 dark:text-gray-400">{experience.period}</span>
            {experience.current && (
              <span className="text-xs font-semibold text-accent-700 dark:text-accent-300 bg-accent-50 dark:bg-accent-900/30 px-2 py-0.5 rounded-full">
                Atual
              </span>
            )}
          </div>
        </div>

        <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">{experience.description}</p>

        {/* Achievements */}
        {experience.achievements.length > 0 && (
          <ul className="space-y-2 mb-4" aria-label="Conquistas">
            {experience.achievements.map((achievement, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                <svg className="w-4 h-4 text-accent-500 dark:text-accent-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {achievement}
              </li>
            ))}
          </ul>
        )}

        {/* Technologies */}
        <div className="flex flex-wrap gap-1.5">
          {experience.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700/50 px-2.5 py-1 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
