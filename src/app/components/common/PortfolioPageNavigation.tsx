import { motion } from 'motion/react';
import { Home } from 'lucide-react';
import { usePageTransitionNavigation } from '../../hooks/usePageTransitionNavigation';
import { createEnterTransition } from '../../lib/motion';
import { CircleIconButton } from './CircleIconButton';

interface PortfolioPageNavigationProps {
  homePath?: string;
  variant?: 'dark' | 'paper';
}

export function PortfolioPageNavigation({
  homePath = '/',
  variant = 'dark',
}: PortfolioPageNavigationProps) {
  const navigate = usePageTransitionNavigation();
  const buttonClassName = variant === 'paper'
    ? 'bg-[#f8f1eb]/90 border-black/10 text-[#2f2825] shadow-[0_10px_28px_rgba(89,63,51,0.12)] hover:bg-[#fffaf6] hover:border-black/20'
    : 'bg-white/5 border-white/10 text-white hover:bg-white/10 hover:border-white/20';

  return (
    <motion.div
      className="fixed top-4 left-4 z-50 flex gap-2 md:top-8 md:left-8 md:gap-3"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={createEnterTransition(0.2)}
    >
      <CircleIconButton
        icon={<Home className="h-4 w-4 md:h-5 md:w-5" />}
        label="На главную"
        size="md"
        className={`border backdrop-blur-md ${buttonClassName}`}
        onClick={() => navigate(homePath)}
      />
    </motion.div>
  );
}
