import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type FilterType = 'All' | 'Featured' | 'Engineering' | 'Career' | 'Creative';

interface FilterBarProps {
  activeFilter: FilterType;
  setActiveFilter: (filter: FilterType) => void;
}

const filters: FilterType[] = ['All', 'Featured', 'Engineering', 'Career', 'Creative'];

export default function FilterBar({ activeFilter, setActiveFilter }: FilterBarProps) {
  return (
    <div className="sticky top-0 z-50 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md py-4 mb-8 border-b border-gray-100 dark:border-gray-800">
      <div className="flex flex-wrap items-center justify-between gap-4 max-w-6xl mx-auto px-6 md:px-12">
        <span className="text-sm font-bold tracking-widest uppercase text-gray-400 dark:text-gray-500">
          by Paul Heintzelman
        </span>
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium transition-all",
                activeFilter === filter
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
              )}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
