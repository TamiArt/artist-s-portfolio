import { AnimatePresence, motion } from 'motion/react';
import {
  AI_FADE_TRANSITION,
  AI_PANEL_TRANSITION,
} from './aiIllustrationMotion';
import { DetailsPanel } from './DetailsPanel';
import { ImageStrip } from './ImageStrip';
import { ImageView } from './ImageView';
import type { AIImage } from './aiIllustrationsData';
import { wrapAIIndex } from './aiIllustrationsData';

interface GallerySectionProps {
  items: AIImage[];
  activeIndex: number;
  selectedIndex: number | null;
  onActiveIndexChange: (index: number) => void;
  onSelectedIndexChange: (index: number | null) => void;
}

export function GallerySection({
  items,
  activeIndex,
  selectedIndex,
  onActiveIndexChange,
  onSelectedIndexChange,
}: GallerySectionProps) {
  if (items.length === 0) {
    return null;
  }

  const selectedItem = selectedIndex === null ? null : items[selectedIndex];

  const openDetail = (index: number) => {
    onActiveIndexChange(index);
    onSelectedIndexChange(index);
  };

  const closeDetail = () => {
    onSelectedIndexChange(null);
  };

  const showPrevious = () => {
    const nextIndex = wrapAIIndex((selectedIndex ?? activeIndex) - 1, items.length);
    onActiveIndexChange(nextIndex);

    if (selectedIndex !== null) {
      onSelectedIndexChange(nextIndex);
    }
  };

  const showNext = () => {
    const nextIndex = wrapAIIndex((selectedIndex ?? activeIndex) + 1, items.length);
    onActiveIndexChange(nextIndex);

    if (selectedIndex !== null) {
      onSelectedIndexChange(nextIndex);
    }
  };

  return (
    <motion.section
      className="relative mt-1 flex min-h-0 flex-1 flex-col sm:mt-2"
      initial={false}
      animate={{ opacity: 1 }}
      transition={AI_PANEL_TRANSITION}
    >
      <div className="relative z-10 flex min-h-0 flex-1 flex-col">
        <AnimatePresence initial={false}>
          {selectedItem ? (
            <motion.div
              key={`detail-${selectedItem.id}`}
              className="grid min-h-0 flex-1 content-start gap-2 xl:grid-rows-[minmax(0,1fr)_auto]"
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 1 }}
              transition={AI_FADE_TRANSITION}
            >
              <div className="grid min-h-0 content-start gap-2 md:grid-cols-[minmax(0,1.16fr)_minmax(14.5rem,0.6fr)] md:grid-rows-1 md:items-start md:gap-2.5 lg:grid-cols-[minmax(0,1.22fr)_minmax(16rem,0.54fr)] xl:grid-cols-[minmax(0,1.28fr)_minmax(17rem,0.5fr)]">
                <ImageView
                  item={selectedItem}
                  canNavigate={items.length > 1}
                  onClose={closeDetail}
                  onPrev={showPrevious}
                  onNext={showNext}
                />

                <DetailsPanel
                  item={selectedItem}
                  currentIndex={selectedIndex}
                  total={items.length}
                  onPrev={showPrevious}
                  onNext={showNext}
                />
              </div>

              <motion.div
                className="hidden 2xl:block"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={AI_FADE_TRANSITION}
              >
                <ImageStrip
                  items={items}
                  activeIndex={activeIndex}
                  compact
                  onFocus={onActiveIndexChange}
                  onOpen={openDetail}
                  onPrev={showPrevious}
                  onNext={showNext}
                />
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="overview"
              className="flex flex-1 flex-col justify-start"
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14, ease: [0.32, 0.72, 0, 1] }}
            >
              <div className="pt-1 sm:pt-2">
                <ImageStrip
                  items={items}
                  activeIndex={activeIndex}
                  onFocus={onActiveIndexChange}
                  onOpen={openDetail}
                  onPrev={showPrevious}
                  onNext={showNext}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
