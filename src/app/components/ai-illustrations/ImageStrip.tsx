import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CircleIconButton } from '../common/CircleIconButton';
import { AI_STRIP_TRANSITION } from './aiIllustrationMotion';
import {
  AI_HOLOGRAM_PREVIEW_CARD,
  AI_HOLOGRAM_PREVIEW_OVERLAY,
} from './aiIllustrationStyles';
import { FeaturedCard } from './FeaturedCard';
import type { AIImage } from './aiIllustrationsData';

interface ImageStripProps {
  items: AIImage[];
  activeIndex: number;
  compact?: boolean;
  onFocus: (index: number) => void;
  onOpen: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
}

function getCircularDistance(index: number, activeIndex: number, total: number) {
  let distance = index - activeIndex;

  if (distance > total / 2) {
    distance -= total;
  }

  if (distance < -total / 2) {
    distance += total;
  }

  return distance;
}

function StripPreviewCard({
  item,
  active,
  showTitle = false,
  compact = false,
}: {
  item: AIImage;
  active: boolean;
  showTitle?: boolean;
  compact?: boolean;
}) {
  return (
    <div
      className={`${AI_HOLOGRAM_PREVIEW_CARD} ${
        compact
          ? 'h-[4.25rem] w-[4.25rem] sm:h-[4.85rem] sm:w-[4.85rem]'
          : showTitle
            ? 'h-[9.6rem] w-[6.6rem] sm:h-[11rem] sm:w-[7.8rem] lg:h-[12.6rem] lg:w-[9rem]'
            : 'h-[8.8rem] w-[6.4rem] sm:h-[10rem] sm:w-[7.4rem] lg:h-[11.5rem] lg:w-[8.6rem]'
      }`}
    >
      <div className={AI_HOLOGRAM_PREVIEW_OVERLAY} />
      <div className="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/16" />
      <div className="absolute inset-x-3 top-3 h-5 rounded-full bg-white/22 blur-lg" />
      <div className={`relative grid h-full min-h-0 ${showTitle ? 'grid-rows-[minmax(0,1fr)_auto]' : ''}`}>
        <div className={`flex min-h-0 min-w-0 items-center justify-center px-2.5 py-3 sm:px-3 sm:py-4 ${showTitle ? 'pb-2' : ''}`}>
          <img
            src={item.image}
            alt={item.alt}
            loading={active ? 'eager' : 'lazy'}
            decoding="async"
            className={`block h-auto w-auto max-h-full max-w-full object-contain object-center transition-transform duration-300 ${
              active ? 'scale-[1.02]' : 'scale-100'
            }`}
          />
        </div>

        {showTitle && (
          <div className="px-2 pb-2 sm:px-3 sm:pb-3">
            <div className="rounded-[0.9rem] bg-white/74 px-2 py-1.5 text-center shadow-[0_10px_20px_rgba(20,28,52,0.08)] backdrop-blur-md">
              <p className="line-clamp-2 text-[0.58rem] font-medium leading-4 text-[#394257] sm:text-[0.64rem]">
                {item.title}
              </p>
            </div>
          </div>
        )}
        </div>
    </div>
  );
}

export function ImageStrip({
  items,
  activeIndex,
  compact = false,
  onFocus,
  onOpen,
  onPrev,
  onNext,
}: ImageStripProps) {
  if (items.length === 0) {
    return null;
  }

  if (compact) {
    return (
      <div className="flex items-center justify-center">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {items.map((item, index) => (
            <motion.button
              key={item.id}
              type="button"
              className={`appearance-none rounded-[1.4rem] border-0 bg-transparent p-0 ${
                index === activeIndex ? 'scale-[1.03]' : ''
              }`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={AI_STRIP_TRANSITION}
              onMouseEnter={() => onFocus(index)}
              onFocus={() => onFocus(index)}
              onClick={() => onOpen(index)}
              aria-label={`Открыть ${item.title}`}
            >
              <StripPreviewCard
                item={item}
                active={index === activeIndex}
                compact
              />
            </motion.button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-col items-center justify-start">
      <div className="relative h-[14.5rem] w-full overflow-visible px-6 sm:h-[17rem] sm:px-8 md:h-[18.5rem] md:px-10 lg:h-[21rem] lg:px-12 xl:h-[23rem] xl:px-14">
        <div className="absolute inset-x-[14%] bottom-5 h-10 rounded-full bg-[radial-gradient(circle,rgba(28,39,81,0.12)_0%,rgba(28,39,81,0.03)_56%,transparent_80%)] blur-xl" />

        {items.map((item, index) => {
          const distance = getCircularDistance(index, activeIndex, items.length);
          const absoluteDistance = Math.abs(distance);
          const isActive = index === activeIndex;
          const isVisible = absoluteDistance <= 2;
          const scale = isActive ? 1 : absoluteDistance === 1 ? 0.78 : absoluteDistance === 2 ? 0.62 : 0.48;
          const opacity = isActive ? 1 : absoluteDistance === 1 ? 0.7 : absoluteDistance === 2 ? 0.36 : 0.14;
          const y = isActive ? 0 : absoluteDistance === 1 ? 16 : absoluteDistance === 2 ? 28 : 38;
          const rotate = isActive ? 0 : distance < 0 ? -10 + absoluteDistance : 10 - absoluteDistance;

          if (!isVisible) {
            return null;
          }

          return (
            <motion.button
              key={item.id}
              type="button"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 appearance-none border-0 bg-transparent p-0 transform-gpu will-change-transform"
              animate={{
                x: distance * 138,
                y,
                scale,
                opacity,
                rotate,
              }}
              transition={AI_STRIP_TRANSITION}
              style={{ zIndex: isActive ? 40 : 20 - absoluteDistance }}
              onMouseEnter={() => onFocus(index)}
              onFocus={() => onFocus(index)}
              onClick={() => onOpen(index)}
              aria-label={isActive ? `Открыть ${item.title}` : `Показать ${item.title}`}
            >
              {isActive ? (
                <FeaturedCard item={item} />
              ) : (
                <StripPreviewCard item={item} active={false} showTitle />
              )}
            </motion.button>
          );
        })}
      </div>

      <div className="mt-2.5 flex items-center gap-2 sm:gap-3">
        <CircleIconButton
          icon={<ChevronLeft className="h-4 w-4 text-[#1c2751]" />}
          label="Предыдущее изображение"
          className="border border-cyan-300/30 bg-white/42 text-[#1c2751] shadow-[0_0_18px_rgba(34,211,238,0.12),0_10px_28px_rgba(20,28,52,0.08)] backdrop-blur-xl hover:bg-white/58"
          onClick={onPrev}
        />

        <div className="min-w-[6.3rem] rounded-full border border-cyan-300/28 bg-white/34 px-3 py-1.5 text-center text-[0.64rem] uppercase tracking-[0.24em] text-[#63708b] shadow-[0_0_18px_rgba(34,211,238,0.08),0_10px_24px_rgba(20,28,52,0.06)] backdrop-blur-xl sm:px-4 sm:py-2 sm:text-[0.68rem]">
          {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </div>

        <CircleIconButton
          icon={<ChevronRight className="h-4 w-4 text-[#1c2751]" />}
          label="Следующее изображение"
          className="border border-cyan-300/30 bg-white/42 text-[#1c2751] shadow-[0_0_18px_rgba(34,211,238,0.12),0_10px_28px_rgba(20,28,52,0.08)] backdrop-blur-xl hover:bg-white/58"
          onClick={onNext}
        />
      </div>
    </div>
  );
}
