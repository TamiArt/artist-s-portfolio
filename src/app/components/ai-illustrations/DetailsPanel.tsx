import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CircleIconButton } from '../common/CircleIconButton';
import { AI_PANEL_TRANSITION } from './aiIllustrationMotion';
import { AI_HOLOGRAM_PANEL } from './aiIllustrationStyles';
import type { AIImage } from './aiIllustrationsData';

interface DetailsPanelProps {
  item: AIImage;
  currentIndex: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}

export function DetailsPanel({
  item,
  currentIndex,
  total,
  onPrev,
  onNext,
}: DetailsPanelProps) {
  return (
    <motion.aside
      className={`relative min-h-0 overflow-hidden p-2.5 sm:p-3 lg:p-3.5 ${AI_HOLOGRAM_PANEL}`}
      initial={{ opacity: 0, x: 28 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 18 }}
      transition={AI_PANEL_TRANSITION}
    >
      <div className="absolute inset-0 rounded-[inherit] bg-[linear-gradient(145deg,rgba(103,232,249,0.12)_0%,rgba(255,255,255,0.08)_34%,rgba(244,114,182,0.08)_100%)]" />
      <div className="absolute left-6 top-5 h-10 w-32 rounded-full bg-cyan-200/12 blur-xl" />
      <div className="absolute bottom-10 right-6 h-16 w-16 rounded-full bg-fuchsia-200/10 blur-2xl" />

      <div className="relative flex h-full min-h-0 flex-col gap-2.5">
        <div>
          <h2 className="text-[1.05rem] font-semibold leading-tight tracking-[-0.04em] text-[#1e2436] sm:text-[1.22rem] xl:text-[1.42rem]">
            {item.title}
          </h2>
          <p className="mt-1.5 text-[0.8rem] leading-[1.48] text-[#54617b] sm:text-[0.86rem] lg:text-[0.88rem]">
            {item.description}
          </p>
        </div>

        <div className="mt-auto pt-0.5">
          <div className="flex items-center gap-2">
            <CircleIconButton
              icon={<ChevronLeft className="h-4 w-4 text-[#1c2751]" />}
              label="Предыдущее изображение"
              size="sm"
              className="border border-cyan-300/30 bg-white/40 text-[#1c2751] shadow-[0_0_18px_rgba(34,211,238,0.1)] backdrop-blur-xl hover:bg-white/58"
              onClick={onPrev}
            />

            <CircleIconButton
              icon={<ChevronRight className="h-4 w-4 text-[#1c2751]" />}
              label="Следующее изображение"
              size="sm"
              className="border border-cyan-300/30 bg-white/40 text-[#1c2751] shadow-[0_0_18px_rgba(34,211,238,0.1)] backdrop-blur-xl hover:bg-white/58"
              onClick={onNext}
            />

            <div className="ml-auto rounded-full border border-cyan-300/26 bg-white/34 px-2.5 py-1.5 text-[0.56rem] uppercase tracking-[0.16em] text-[#68758f] shadow-[0_0_18px_rgba(34,211,238,0.08)] backdrop-blur-xl sm:px-3 sm:py-1.5 sm:text-[0.6rem]">
              {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </div>
          </div>
        </div>
      </div>
    </motion.aside>
  );
}
