import Project from '../components/Project';
import { FilterType } from '../components/FilterBar';

export default function QuantumSim({ activeFilter }: { activeFilter: FilterType }) {
  return (
    <Project
      id="quantum-sim"
      activeFilter={activeFilter}
      title="Quantum Computing Simulator"
      description="A high-performance visual simulator for quantum circuits and algorithms."
      tags={['Featured', 'Engineering']}
      imageUrl="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=2000"
      link="https://example.com/quantum"
    >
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
    </Project>
  );
}
