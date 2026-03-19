import { motion } from 'motion/react';
import { ArrowLeft, Home } from 'lucide-react';

interface NavigationControlsProps {
  onBack: () => void;
  onHome: () => void;
}

// Рендерит фиксированные кнопки "назад" и "на главную" для внутренних страниц.
export function NavigationControls({ onBack, onHome }: NavigationControlsProps) {
  return (
    <motion.div
      className="fixed top-4 left-4 md:top-8 md:left-8 z-50 flex gap-2 md:gap-3"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <motion.button
        className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-white hover:bg-white/10 hover:border-white/20 transition-all"
        onClick={onBack}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" />
      </motion.button>
      
      <motion.button
        className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-white hover:bg-white/10 hover:border-white/20 transition-all"
        onClick={onHome}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <Home className="w-4 h-4 md:w-5 md:h-5" />
      </motion.button>
    </motion.div>
  );
}
