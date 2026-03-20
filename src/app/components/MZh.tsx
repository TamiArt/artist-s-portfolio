import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { createEnterTransition } from '../lib/motion';
import { ArtworkLightbox } from './common/ArtworkLightbox';
import { PortfolioPageNavigation } from './common/PortfolioPageNavigation';
import { MZhArtworkPlane } from './mzh/MZhArtworkPlane';
import { MZH_DESKTOP_FRAMES, MZH_HALLS } from './mzh/mzhData';

// Отображает отдельную страницу МЖ как сцену из фона, картин и верхней маски с рамами.
export function MZh() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [hallIndex, setHallIndex] = useState(1);
  const [navigationDirection, setNavigationDirection] = useState(0);
  const currentHall = MZH_HALLS[hallIndex];
  const stageStyle = {
    width: 'max(100vw, calc(100dvh * 1.5))',
  };

  const goToPreviousHall = () => {
    if (hallIndex === 0) return;
    setSelectedImage(null);
    setNavigationDirection(-1);
    setHallIndex((currentIndex) => Math.max(0, currentIndex - 1));
  };

  const goToNextHall = () => {
    if (hallIndex === MZH_HALLS.length - 1) return;
    setSelectedImage(null);
    setNavigationDirection(1);
    setHallIndex((currentIndex) => Math.min(MZH_HALLS.length - 1, currentIndex + 1));
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-black">
      <PortfolioPageNavigation />

      <motion.h1
        className="pointer-events-none absolute left-1/2 top-24 z-30 w-full max-w-[90vw] -translate-x-1/2 px-6 text-center text-xl font-light leading-[1.15] tracking-[0.12em] text-white sm:top-28 sm:text-3xl md:top-20 md:text-5xl"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={createEnterTransition(0, 0.9)}
      >
        Погружение в
        <br />
        материю
      </motion.h1>

      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        <div className="relative aspect-[3/2]" style={stageStyle}>
          <AnimatePresence custom={navigationDirection} mode="wait">
            <motion.div
              key={currentHall.id}
              custom={navigationDirection}
              className="absolute inset-0"
              initial={{ opacity: 0, x: navigationDirection === 0 ? 0 : navigationDirection > 0 ? 70 : -70 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: navigationDirection > 0 ? -70 : 70 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              <img
                src={currentHall.background}
                alt=""
                className="absolute inset-0 z-0 h-full w-full"
                draggable={false}
              />

              {currentHall.showArtworks && (
                <div className="absolute inset-0 z-10">
                  {MZH_DESKTOP_FRAMES.map((frame) => (
                    <MZhArtworkPlane key={frame.id} frame={frame} onOpen={setSelectedImage} />
                  ))}
                </div>
              )}

              {currentHall.overlay && (
                <img
                  src={currentHall.overlay}
                  alt=""
                  className="pointer-events-none absolute inset-0 z-20 h-full w-full"
                  draggable={false}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="fixed bottom-6 left-1/2 z-30 flex w-[calc(100vw-1.5rem)] max-w-[28rem] -translate-x-1/2 items-center justify-center gap-2 sm:bottom-8 sm:gap-4">
        <motion.button
          type="button"
          className="min-w-0 flex-1 whitespace-nowrap rounded-full border border-white/20 bg-black/40 px-3 py-2 text-xs text-white/70 backdrop-blur-md transition hover:bg-black/50 disabled:cursor-default disabled:opacity-45 sm:px-6 sm:py-3 sm:text-sm"
          animate={{ opacity: hallIndex === 0 ? 0.45 : 1 }}
          transition={{ duration: 0.18 }}
          onClick={goToPreviousHall}
          disabled={hallIndex === 0}
        >
          ← Поворот влево
        </motion.button>
        <div className="hidden h-2.5 w-2.5 rounded-full bg-white/55 sm:block" />
        <motion.button
          type="button"
          className="min-w-0 flex-1 whitespace-nowrap rounded-full border border-white/20 bg-black/40 px-3 py-2 text-xs text-white/70 backdrop-blur-md transition hover:bg-black/50 disabled:cursor-default disabled:opacity-45 sm:px-6 sm:py-3 sm:text-sm"
          animate={{ opacity: hallIndex === MZH_HALLS.length - 1 ? 0.45 : 1 }}
          transition={{ duration: 0.18 }}
          onClick={goToNextHall}
          disabled={hallIndex === MZH_HALLS.length - 1}
        >
          Поворот вправо →
        </motion.button>
      </div>

      <ArtworkLightbox
        open={selectedImage !== null}
        items={selectedImage ? [{ src: selectedImage, alt: 'Выбранная картина' }] : []}
        currentIndex={0}
        onClose={() => setSelectedImage(null)}
        imageClassName="max-h-[94vh] max-w-[94vw] rounded-none shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
      />
    </div>
  );
}
