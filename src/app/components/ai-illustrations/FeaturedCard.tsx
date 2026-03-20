import { MousePointerClick } from 'lucide-react';
import { motion } from 'motion/react';
import {
  AI_IMAGE_TRANSITION,
  AI_LAYOUT_TRANSITION,
} from './aiIllustrationMotion';
import {
  AI_HOLOGRAM_CARD,
  AI_HOLOGRAM_CARD_SHELL,
  AI_HOLOGRAM_CARD_GLOW,
  AI_HOLOGRAM_CARD_OVERLAY,
  AI_HOLOGRAM_IMAGE_FRAME,
  AI_HOLOGRAM_IMAGE_OVERLAY,
  AI_HOLOGRAM_SPECULAR,
} from './aiIllustrationStyles';
import type { AIImage } from './aiIllustrationsData';
import { getAIImageLayoutIds } from './aiIllustrationsData';

interface FeaturedCardProps {
  item: AIImage;
}

export function FeaturedCard({ item }: FeaturedCardProps) {
  const layoutIds = getAIImageLayoutIds(item.id);

  return (
    <div
      className={`w-[13.75rem] transform-gpu p-3 text-white will-change-transform sm:w-[15.5rem] sm:p-4 lg:w-[17.5rem] ${AI_HOLOGRAM_CARD}`}
    >
      <motion.div
        layoutId={layoutIds.shell}
        transition={AI_LAYOUT_TRANSITION}
        className={AI_HOLOGRAM_CARD_SHELL}
      >
        <div className={AI_HOLOGRAM_CARD_OVERLAY} />
        <div className={AI_HOLOGRAM_CARD_GLOW} />
        <div className={AI_HOLOGRAM_SPECULAR} />
      </motion.div>

      <div className="relative z-10 grid h-full min-h-0 grid-rows-[minmax(0,1fr)_auto]">
        <motion.div
          layoutId={layoutIds.frame}
          transition={AI_LAYOUT_TRANSITION}
          className={`flex min-h-[14rem] min-w-0 items-center justify-center rounded-[1.4rem] px-4 py-4 sm:min-h-[15.5rem] sm:px-5 sm:py-5 lg:min-h-[17rem] ${AI_HOLOGRAM_IMAGE_FRAME}`}
        >
          <div className={AI_HOLOGRAM_IMAGE_OVERLAY} />
          <div className="absolute left-[12%] top-[8%] h-[14%] w-[46%] rounded-full bg-white/12 blur-xl" />
          <motion.img
            layoutId={layoutIds.image}
            transition={AI_IMAGE_TRANSITION}
            src={item.image}
            alt={item.alt}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="relative z-10 block h-auto w-auto max-h-[11.8rem] max-w-full object-contain object-center drop-shadow-[0_18px_38px_rgba(0,0,0,0.3)] sm:max-h-[13.2rem] lg:max-h-[14.2rem]"
          />
        </motion.div>

        <div className="mt-3 flex min-w-0 items-center justify-between gap-3 rounded-[1rem] bg-white/8 px-2.5 py-2.5 sm:mt-4 sm:px-3 sm:py-3">
          <p className="min-w-0 line-clamp-2 text-sm font-medium leading-5 text-white/88 sm:text-[0.95rem]">
            {item.title}
          </p>

          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[1rem] bg-[#f36d57] text-white shadow-[0_14px_24px_rgba(243,109,87,0.35)] sm:h-10 sm:w-10">
            <MousePointerClick className="h-4 w-4 sm:h-[1.05rem] sm:w-[1.05rem]" />
          </div>
        </div>
      </div>
    </div>
  );
}
