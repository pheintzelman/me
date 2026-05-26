import { motion } from 'framer-motion';
import ThemeToggle from './ThemeToggle';

export default function UnderConstruction() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300 flex flex-col items-center justify-center p-8">
      <div className="absolute top-8 right-8">
        <ThemeToggle />
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl"
      >
        <h1 className="text-7xl md:text-9xl font-black tracking-tighter text-gray-900 dark:text-white mb-8 uppercase italic">
          Hub
        </h1>
        <div className="h-2 w-24 bg-blue-500 mx-auto mb-12 rounded-full" />
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-6">
          Pardon the dust.
        </h2>
        <p className="text-xl text-gray-500 dark:text-gray-400 font-light leading-relaxed">
          I'm currently curating my engineering, creative, and career milestones to build a better experience. 
          The full portfolio will be live very soon.
        </p>
      </motion.div>

      <footer className="fixed bottom-12 text-gray-400 text-sm font-medium tracking-widest uppercase">
        by Paul Heintzelman
      </footer>
    </div>
  );
}
