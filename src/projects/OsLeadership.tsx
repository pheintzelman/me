import Project from '../components/Project';
import { FilterType } from '../components/FilterBar';

export default function OsLeadership({ activeFilter }: { activeFilter: FilterType }) {
  return (
    <Project
      id="os-leadership"
      activeFilter={activeFilter}
      title="Open Source Leadership"
      description="Scaling a community-driven development ecosystem to 10k+ contributors."
      tags={['Career']}
      imageUrl="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2000"
    >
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
    </Project>
  );
}
