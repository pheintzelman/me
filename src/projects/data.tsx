import { ProjectProps } from '../components/ProjectCard';

export const projects: ProjectProps[] = [
  {
    id: 'workbar',
    title: (
      <span className="flex items-center gap-3">
        <img src={`${import.meta.env.BASE_URL}workbar-logo.png`} alt="WorkBar Logo" className="w-8 h-8 object-contain" /> WorkBar
      </span>
    ),
    description: 'A Chrome extension for seamless image management and drag-and-drop workflows.',
    tags: ['Featured', 'Engineering'],
    imageUrl: 'https://raw.githubusercontent.com/pheintzelman/workbar/main/website/public/screenshot-1.png',
    link: 'https://pheintzelman.github.io/workbar/',
    githubLink: 'https://github.com/pheintzelman/workbar',
    content: (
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
    )
  },
  {
    id: 'quantum-sim',
    title: 'Quantum Computing Simulator',
    description: 'A high-performance visual simulator for quantum circuits and algorithms.',
    tags: ['Featured', 'Engineering'],
    imageUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=2000',
    link: 'https://example.com/quantum',
    content: (
      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <h3 className="text-2xl font-bold dark:text-white">Project Details</h3>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
            This project involved building a robust simulation engine capable of handling complex quantum gates and state visualizations.
          </p>
        </div>
        <div className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold dark:text-white">Main Challenge</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Developing an intuitive visual language for complex quantum phase relationships and probability amplitudes.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-bold dark:text-white">Architecture</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Uses WebGL for high-performance rendering of qubit states, with a custom simulation engine optimized for sparse matrix multiplication.
            </p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'drone-swarm',
    title: 'Autonomous Drone Swarm',
    description: 'Coordinated multi-agent systems for environmental mapping and search-and-rescue.',
    tags: ['Engineering'],
    imageUrl: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=2000',
    content: (
      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <h3 className="text-2xl font-bold dark:text-white">Project Details</h3>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
            Leveraging decentralized swarm intelligence algorithms, this project enables a fleet of drones to autonomously navigate unknown environments.
          </p>
        </div>
        <div className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold dark:text-white">Main Challenge</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Implementing real-time SLAM (Simultaneous Localization and Mapping) on resource-constrained hardware.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-bold dark:text-white">Architecture</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Decentralized multi-agent system with reliable communication mesh networks and real-time obstacle avoidance algorithms.
            </p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'gen-art',
    title: 'Generative Art Gallery',
    description: 'An AI-driven platform exploring the intersection of neural networks and classical aesthetics.',
    tags: ['Creative'],
    imageUrl: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&q=80&w=2000',
    content: (
      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <h3 className="text-2xl font-bold dark:text-white">Project Details</h3>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
            A curated experience showcasing works generated through custom GAN architectures trained on diverse historical art movements.
          </p>
        </div>
        <div className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold dark:text-white">Main Challenge</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Curating training datasets that avoid repetitive "AI-style" artifacts while maintaining artistic integrity.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-bold dark:text-white">Architecture</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Custom GAN (Generative Adversarial Network) architecture integrated with a web-based gallery for collaborative creation.
            </p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'os-leadership',
    title: 'Open Source Leadership',
    description: 'Scaling a community-driven development ecosystem to 10k+ contributors.',
    tags: ['Career'],
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2000',
    content: (
      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <h3 className="text-2xl font-bold dark:text-white">Project Details</h3>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
            Focused on the human and organizational aspects of software, restructuring governance models and mentorship programs.
          </p>
        </div>
        <div className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold dark:text-white">Main Challenge</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Fostering an inclusive and sustainable culture across diverse global timezones and backgrounds.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-bold dark:text-white">Architecture</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Community governance model with automated CI/CD pipelines designed to handle massive contribution volumes.
            </p>
          </div>
        </div>
      </div>
    )
  }
];
