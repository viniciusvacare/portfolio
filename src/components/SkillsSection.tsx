import { getSkills } from '@/lib/data';

export default function SkillsSection() {
  const skills = getSkills();

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900/50" aria-label="Habilidades técnicas">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
          Habilidades
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Languages */}
          <div className="bg-white dark:bg-gray-800/60 rounded-xl p-6 shadow-sm hover:shadow-md dark:shadow-gray-900/30 transition-shadow">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400 rounded-lg flex items-center justify-center" aria-hidden="true">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
                </svg>
              </span>
              Linguagens
            </h3>
            <ul className="space-y-3">
              {skills.languages.map((lang) => (
                <li key={lang.name} className="flex items-center justify-between">
                  <span className="text-gray-700 dark:text-gray-300 text-sm">{lang.name}</span>
                  <span className="text-xs font-medium text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30 px-2 py-1 rounded-full">
                    {lang.level}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Frameworks */}
          <div className="bg-white dark:bg-gray-800/60 rounded-xl p-6 shadow-sm hover:shadow-md dark:shadow-gray-900/30 transition-shadow">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-accent-100 dark:bg-accent-900/40 text-accent-600 dark:text-accent-400 rounded-lg flex items-center justify-center" aria-hidden="true">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
                </svg>
              </span>
              Frameworks
            </h3>
            <ul className="space-y-3">
              {skills.frameworks.map((fw) => (
                <li key={fw.name} className="flex items-center justify-between">
                  <span className="text-gray-700 dark:text-gray-300 text-sm">{fw.name}</span>
                  <span className="text-xs font-medium text-accent-600 dark:text-accent-400 bg-accent-50 dark:bg-accent-900/30 px-2 py-1 rounded-full">
                    {fw.category}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools */}
          <div className="bg-white dark:bg-gray-800/60 rounded-xl p-6 shadow-sm hover:shadow-md dark:shadow-gray-900/30 transition-shadow">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 rounded-lg flex items-center justify-center" aria-hidden="true">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.384 3.073A1.5 1.5 0 014.5 17.028V6.972a1.5 1.5 0 011.536-1.215l5.384 3.073m0 0l5.384-3.073A1.5 1.5 0 0119.5 6.972v10.056a1.5 1.5 0 01-1.536 1.215l-5.384-3.073" />
                </svg>
              </span>
              Ferramentas
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.tools.map((tool) => (
                <span
                  key={tool}
                  className="text-xs font-medium text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-900/30 px-3 py-1.5 rounded-full"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Databases */}
          <div className="bg-white dark:bg-gray-800/60 rounded-xl p-6 shadow-sm hover:shadow-md dark:shadow-gray-900/30 transition-shadow">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-violet-100 dark:bg-violet-900/40 text-violet-600 dark:text-violet-400 rounded-lg flex items-center justify-center" aria-hidden="true">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
                </svg>
              </span>
              Bancos de Dados
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.databases.map((db) => (
                <span
                  key={db}
                  className="text-xs font-medium text-violet-700 dark:text-violet-300 bg-violet-50 dark:bg-violet-900/30 px-3 py-1.5 rounded-full"
                >
                  {db}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
