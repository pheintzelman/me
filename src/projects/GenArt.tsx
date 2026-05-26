import Project from '../components/Project';
import { FilterType } from '../components/FilterBar';

export default function GenArt({ activeFilter }: { activeFilter: FilterType }) {
  return (
    <Project
      id="gen-art"
      activeFilter={activeFilter}
      title="Generative Art Gallery"
      description="An AI-driven platform exploring the intersection of neural networks and classical aesthetics."
      tags={['Creative']}
      imageUrl="https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&q=80&w=2000"
    >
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
    </Project>
  );
}
