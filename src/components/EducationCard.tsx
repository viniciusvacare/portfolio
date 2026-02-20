import type { Education } from '@/types';

interface EducationCardProps {
  education: Education;
}

export default function EducationCard({ education }: EducationCardProps) {
  const isCompleted = education.status === 'Concluído';

  return (
    <article className="bg-white dark:bg-gray-800/60 rounded-xl p-6 shadow-sm hover:shadow-md dark:shadow-gray-900/30 transition-shadow">
      <div className="flex items-start gap-4">
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
            isCompleted ? 'bg-accent-100 dark:bg-accent-900/40 text-accent-600 dark:text-accent-400' : 'bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400'
          }`}
          aria-hidden="true"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.636 50.636 0 00-2.658-.813A59.906 59.906 0 0112 3.493a59.903 59.903 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
          </svg>
        </div>

        <div className="flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">{education.degree}</h3>
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-full w-fit ${
                isCompleted
                  ? 'text-accent-700 dark:text-accent-300 bg-accent-50 dark:bg-accent-900/30'
                  : 'text-primary-700 dark:text-primary-300 bg-primary-50 dark:bg-primary-900/30'
              }`}
            >
              {education.status}
            </span>
          </div>
          <p className="text-primary-600 dark:text-primary-400 font-medium text-sm">{education.institution}</p>
          <p className="text-gray-400 dark:text-gray-500 text-sm mt-1">{education.period}</p>
          {education.description && (
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-3">{education.description}</p>
          )}
        </div>
      </div>
    </article>
  );
}
