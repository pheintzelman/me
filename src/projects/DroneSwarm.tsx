import Project from '../components/Project';
import { FilterType } from '../components/FilterBar';

export default function DroneSwarm({ activeFilter }: { activeFilter: FilterType }) {
  return (
    <Project
      id="drone-swarm"
      activeFilter={activeFilter}
      title="Autonomous Drone Swarm"
      description="Coordinated multi-agent systems for environmental mapping and search-and-rescue."
      tags={['Engineering']}
      imageUrl="https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=2000"
    >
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
    </Project>
  );
}
