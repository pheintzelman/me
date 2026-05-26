import Project from '../components/Project';
import { FilterType } from '../components/FilterBar';

export default function WorkBar({ activeFilter }: { activeFilter: FilterType }) {
  return (
    <Project
      id="workbar"
      activeFilter={activeFilter}
      title={
        <span className="flex items-center gap-3">
          <img 
            src={`${import.meta.env.BASE_URL}workbar-logo.png`} 
            alt="WorkBar Logo" 
            className="w-8 h-8 object-contain" 
          /> 
          WorkBar
        </span>
      }
      description="A Chrome extension for seamless image management and drag-and-drop workflows."
      tags={['Featured', 'Engineering']}
      imageUrl="https://raw.githubusercontent.com/pheintzelman/workbar/main/website/public/screenshot-1.png"
      link="https://pheintzelman.github.io/workbar/"
      githubLink="https://github.com/pheintzelman/workbar"
    >
      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <h3 className="text-2xl font-bold dark:text-white">Overview</h3>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg font-medium">
            Workbar is a Chrome extension that simplifies your creative workflow by providing a dedicated space to stage, organize, and manage images as you move between tools online.
          </p>
        </div>
        <div className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold dark:text-white">Main Challenge</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Converting images from the web into files that file inputs can recognize, ensuring compatibility with native upload behaviors across diverse web platforms.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-bold dark:text-white">Architecture</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Built with React and Vite, featuring an integrated content script that runs on every page to assist with uploading workflows.
            </p>
          </div>
        </div>
      </div>
    </Project>
  );
}
