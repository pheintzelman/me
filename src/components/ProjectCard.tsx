import { motion } from 'framer-motion';

export interface ProjectProps {
  id: string;
  title: React.ReactNode;
  description: string;
  tags: string[];
  imageUrl: string;
  content: React.ReactNode;
  link?: string;
  githubLink?: string;
}

interface ProjectCardProps {
  project: ProjectProps;
  onClick: () => void;
}

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
  return (
    <motion.div
      layoutId={`card-${project.id}`}
      onClick={onClick}
      initial={{ opacity: 0.7 }}
      whileHover={{ 
        opacity: 1, 
        boxShadow: "0 0 50px rgba(59,130,246,0.25)",
      }}
      transition={{ duration: 0.3 }}
      className="group relative w-full overflow-hidden rounded-[2.5rem] bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 cursor-pointer shadow-xl isolate"
    >
      <motion.div 
        layoutId={`image-${project.id}`}
        className="relative h-[45vh] md:h-[55vh] w-full overflow-hidden rounded-t-[2.5rem]"
      >
        <img
          src={project.imageUrl}
          alt={typeof project.title === 'string' ? project.title : 'Project Image'}
          className="h-full w-full object-cover"
        />
        <motion.div 
          className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"
          initial={{ opacity: 0.6 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
        
        <div className="absolute bottom-8 left-10 right-10">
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
            className="text-3xl md:text-4xl font-black text-white mb-2 leading-tight"
          >
            {project.title}
          </motion.h2>
          <p className="text-gray-200 text-lg line-clamp-2 max-w-2xl">
            {project.description}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
