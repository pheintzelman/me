import { X, ExternalLink, Github } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { ProjectProps } from './ProjectCard';

interface ProjectModalProps {
  project: ProjectProps & { id: string };
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    // Lock scroll on mount
    document.body.style.overflow = 'hidden';
    return () => {
      // Restore scroll on unmount
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[100]">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm"
      />

      {/* Scrollable Wrapper */}
      <div className="absolute inset-0 overflow-y-auto">
        <div 
          className="min-h-full flex items-center justify-center p-0 md:p-12 lg:p-20"
          onClick={onClose}
        >
          {/* Modal Content */}
          <motion.div
            layoutId={`card-${project.id}`}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl bg-white dark:bg-gray-900 md:rounded-[3rem] shadow-2xl overflow-hidden isolate"
          >
            <div className="relative">
              <motion.div 
                layoutId={`image-${project.id}`}
                className="relative h-[40vh] md:h-[60vh] w-full"
              >
                <img
                  src={project.imageUrl}
                  alt={typeof project.title === 'string' ? project.title : 'Project Image'}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                <div className="absolute bottom-8 left-8 right-8">
                  <motion.div 
                    layoutId={`tags-${project.id}`}
                    className="flex flex-wrap gap-2 mb-4"
                  >
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-blue-600 text-white rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </motion.div>
                  <motion.h2 
                    layoutId={`title-${project.id}`}
                    className="text-4xl md:text-5xl font-black text-white mb-2 leading-tight"
                  >
                    {project.title}
                  </motion.h2>
                </div>
              </motion.div>

              <button
                onClick={onClose}
                className="absolute top-6 right-6 p-2 bg-black/20 hover:bg-black/40 backdrop-blur-md rounded-full text-white transition-colors z-10"
              >
                <X size={24} />
              </button>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="p-8 md:p-12 lg:p-16"
              >
                {/* Standard Action Links */}
                {(project.link || project.githubLink) && (
                  <div className="flex flex-wrap gap-8 mb-12 pb-12 border-b border-gray-100 dark:border-gray-800">
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-blue-500 font-bold hover:underline text-lg"
                      >
                        View Live Project <ExternalLink size={20} />
                      </a>
                    )}
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white font-bold hover:underline transition-colors text-lg"
                      >
                        View Source <Github size={20} />
                      </a>
                    )}
                  </div>
                )}

                {/* Flexible Content Wrapper */}
                <div className="relative">
                  {project.content}
                </div>
              </motion.div>            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
