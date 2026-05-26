import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import ProjectCard, { ProjectProps } from './ProjectCard';
import ProjectModal from './ProjectModal';
import { FilterType } from './FilterBar';

interface ProjectWrapperProps extends Omit<ProjectProps, 'content'> {
  activeFilter: FilterType;
  children: React.ReactNode;
}

export default function Project({ activeFilter, children, ...projectData }: ProjectWrapperProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Filter logic: Return null if the project doesn't match the current filter
  if (activeFilter !== 'All' && !projectData.tags.includes(activeFilter)) {
    return null;
  }

  // Combine props with children (which acts as the modal content)
  const fullProject = { ...projectData, content: children };

  return (
    <>
      <ProjectCard project={fullProject} onClick={() => setIsOpen(true)} />
      <AnimatePresence>
        {isOpen && (
          <ProjectModal project={fullProject} onClose={() => setIsOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
