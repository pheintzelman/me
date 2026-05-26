import { useState, useMemo } from 'react'
import { AnimatePresence } from 'framer-motion'
import ThemeToggle from './ThemeToggle'
import FilterBar, { type FilterType } from './FilterBar'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import { projects } from '../projects/data.tsx'

export default function PortfolioHub() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter(project => project.tags.includes(activeFilter));
  }, [activeFilter]);

  const selectedProject = useMemo(() => {
    return projects.find(p => p.id === selectedId) || null;
  }, [selectedId]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <header className="relative p-8 text-center pt-24 pb-16">
        <div className="absolute top-8 right-8 flex items-center gap-4">
          <a
            href="https://github.com/pheintzelman"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:ring-2 hover:ring-blue-500 transition-all"
            aria-label="GitHub Profile"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </svg>
          </a>
          <ThemeToggle />
        </div>
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-gray-900 dark:text-white mb-6 uppercase">
          Hub
        </h1>
        <p className="text-xl md:text-2xl text-gray-500 dark:text-gray-400 max-w-3xl mx-auto font-light leading-relaxed">
          Exploring the boundaries of <span className="text-blue-500 font-medium">engineering</span>, 
          unleashing <span className="text-purple-500 font-medium">creative</span> potential, 
          and building a meaningful <span className="text-emerald-500 font-medium">career</span>.
        </p>
      </header>

      <FilterBar activeFilter={activeFilter} setActiveFilter={setActiveFilter} />

      <main className="max-w-6xl mx-auto px-4 pb-32 space-y-16">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              onClick={() => setSelectedId(project.id)} 
            />
          ))
        ) : (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-400 italic">No projects found for this category yet.</p>
          </div>
        )}
      </main>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal 
            project={selectedProject} 
            onClose={() => setSelectedId(null)} 
          />
        )}
      </AnimatePresence>

      <footer className="py-12 border-t border-gray-200 dark:border-gray-800 text-center text-gray-400 text-sm">
        <p>&copy; {new Date().getFullYear()} Portfolio Hub. Built with React, Vite, and Framer Motion.</p>
      </footer>
    </div>
  )
}
