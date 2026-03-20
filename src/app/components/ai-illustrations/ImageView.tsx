import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CircleIconButton } from '../common/CircleIconButton';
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

interface ImageViewProps {
  item: AIImage;
  canNavigate: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ImageView({
  item,
  canNavigate,
  onClose,
  onPrev,
  onNext,
}: ImageViewProps) {
  const layoutIds = getAIImageLayoutIds(item.id);

  return (
    <div className="relative flex h-full min-h-0 w-full items-start justify-center md:justify-start">
      <div
        className={`mx-auto h-[min(56vh,30rem)] w-full max-w-[30rem] min-h-0 transform-gpu p-2 text-white will-change-transform sm:h-[min(60vh,34rem)] sm:max-w-[34rem] sm:p-2.5 md:mx-0 md:h-[min(62vh,37rem)] md:max-w-[37rem] lg:h-[min(66vh,40rem)] lg:max-w-[40rem] lg:p-3 ${AI_HOLOGRAM_CARD}`}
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

        <div className="relative z-10 h-full min-h-0">
          <motion.div
            layoutId={layoutIds.frame}
            transition={AI_LAYOUT_TRANSITION}
            className={`flex h-full min-h-[13.75rem] w-full cursor-zoom-out items-center justify-center overflow-hidden rounded-[1.45rem] px-2 py-2 sm:min-h-[15.5rem] sm:px-2.5 sm:py-2.5 md:min-h-0 lg:px-3 lg:py-3 ${AI_HOLOGRAM_IMAGE_FRAME}`}
            onClick={onClose}
          >
            <div className={AI_HOLOGRAM_IMAGE_OVERLAY} />
            <div className="absolute inset-x-[12%] top-[7%] h-[10%] rounded-full bg-white/12 blur-xl" />
            <motion.img
              layoutId={layoutIds.image}
              transition={AI_IMAGE_TRANSITION}
              src={item.image}
              alt={item.alt}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="relative z-10 block h-full w-full max-h-full max-w-full object-contain object-center drop-shadow-[0_24px_50px_rgba(0,0,0,0.26)]"
            />

            {canNavigate && (
              <>
                <CircleIconButton
                  icon={<ChevronLeft className="h-5 w-5 text-white" />}
                  label="Предыдущее изображение"
                  size="sm"
                  className="absolute left-3 top-1/2 -translate-y-1/2 border border-white/18 bg-[#09112a]/42 text-white hover:bg-[#09112a]/62 md:hidden"
                  onClick={(event) => {
                    event.stopPropagation();
                    onPrev();
                  }}
                />
                <CircleIconButton
                  icon={<ChevronRight className="h-5 w-5 text-white" />}
                  label="Следующее изображение"
                  size="sm"
                  className="absolute right-3 top-1/2 -translate-y-1/2 border border-white/18 bg-[#09112a]/42 text-white hover:bg-[#09112a]/62 md:hidden"
                  onClick={(event) => {
                    event.stopPropagation();
                    onNext();
                  }}
                />
              </>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
