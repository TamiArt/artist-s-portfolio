import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { createEnterTransition, MOTION_EASE_SOFT } from '../lib/motion';
import { ArtworkLightbox } from './common/ArtworkLightbox';
import { CircleIconButton } from './common/CircleIconButton';
import { PortfolioPageNavigation } from './common/PortfolioPageNavigation';
import {
  SketchCard,
  SpreadPage,
  SKETCH_BOOK_ITEMS,
  chunkSketchItems,
  type SketchItem,
} from './interior-sketching-book/SketchBookPieces';

export function InteriorSketchingBook() {
  const spreads = useMemo(() => chunkSketchItems(SKETCH_BOOK_ITEMS, 4), []);
  const [currentSpread, setCurrentSpread] = useState(0);
  const [direction, setDirection] = useState(0);
  const [selected, setSelected] = useState<SketchItem | null>(null);

  const active = spreads[currentSpread] ?? [];
  const spreadCount = spreads.length;

  const prevSpread = () => {
    if (currentSpread === 0) return;
    setDirection(-1);
    setCurrentSpread((value) => value - 1);
  };

  const nextSpread = () => {
    if (currentSpread >= spreadCount - 1) return;
    setDirection(1);
    setCurrentSpread((value) => value + 1);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#e8dcc8] via-[#f5f0e8] to-[#d4c4a8]">
      <PortfolioPageNavigation variant="paper" />

        <motion.div
          className="hidden md:block absolute top-8 left-1/2 -translate-x-1/2 text-center z-20"
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={createEnterTransition(0, 0.8)}
        >
        <h1 className="text-4xl font-light text-[#4a3f35] tracking-wide mb-2">Интерьерный скетчинг</h1>
      </motion.div>

      <div className="md:hidden px-4 pt-20 pb-8">
        <h1 className="text-2xl font-light text-[#4a3f35] tracking-wide text-center">Интерьерный скетчинг</h1>
        <p className="mt-2 text-center text-xs text-[#8b7355]">Разворот {currentSpread + 1} из {spreadCount}</p>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentSpread}
            className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
            initial={{ opacity: 0, x: direction > 0 ? 24 : -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction > 0 ? -24 : 24 }}
            transition={createEnterTransition(0, 0.35)}
          >
            {active.map((sketch) => (
              <SketchCard key={sketch.id} sketch={sketch} single={false} onClick={() => setSelected(sketch)} />
            ))}
          </motion.div>
        </AnimatePresence>

        {spreadCount > 1 && (
          <div className="mt-6 flex items-center justify-center gap-4">
            <button className="flex h-11 w-11 items-center justify-center rounded-full bg-[#4a3f35]/80 text-white disabled:opacity-30" onClick={prevSpread} disabled={currentSpread === 0}>
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="rounded-full bg-white/70 px-4 py-2 text-sm text-[#4a3f35]">{currentSpread + 1} / {spreadCount}</div>
            <button className="flex h-11 w-11 items-center justify-center rounded-full bg-[#4a3f35]/80 text-white disabled:opacity-30" onClick={nextSpread} disabled={currentSpread === spreadCount - 1}>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>

      <div className="hidden md:block xl:hidden px-6 pb-10 pt-24 lg:px-8">
        <motion.div
          className="mx-auto max-w-5xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={createEnterTransition(0, 0.8)}
        >
          <div className="mb-6 text-center">
            <h1 className="text-3xl font-light tracking-wide text-[#4a3f35] lg:text-4xl">Интерьерный скетчинг</h1>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentSpread}
              className="mx-auto max-w-5xl"
              initial={{ opacity: 0, x: direction > 0 ? 26 : -26 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -26 : 26 }}
              transition={createEnterTransition(0, 0.35)}
            >
              <div className="h-[min(68vh,52rem)]">
                <SpreadPage sketches={active} onClick={setSelected} />
              </div>
            </motion.div>
          </AnimatePresence>

          {spreadCount > 1 && (
            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                className="flex h-12 w-12 items-center justify-center rounded-full bg-[#4a3f35]/80 text-white disabled:opacity-30"
                onClick={prevSpread}
                disabled={currentSpread === 0}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="rounded-full bg-[#4a3f35]/70 px-5 py-2 text-sm text-white">
                Разворот {currentSpread + 1} / {spreadCount}
              </div>
              <button
                className="flex h-12 w-12 items-center justify-center rounded-full bg-[#4a3f35]/80 text-white disabled:opacity-30"
                onClick={nextSpread}
                disabled={currentSpread === spreadCount - 1}
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </motion.div>
      </div>

      <div className="hidden xl:block">
        <div className="absolute inset-0 flex items-center justify-center px-8" style={{ perspective: '2200px' }}>
          <motion.div
            className="relative"
            style={{ width: '84vw', maxWidth: '1440px', height: 'min(78vh, 860px)', transformStyle: 'preserve-3d' }}
            initial={{ opacity: 0, rotateX: -12 }}
            animate={{ opacity: 1, rotateX: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="absolute inset-0 translate-y-10 blur-3xl opacity-40" style={{ background: 'radial-gradient(ellipse, rgba(0,0,0,0.24) 0%, transparent 72%)' }} />

            <AnimatePresence mode="wait">
              <motion.div
                key={currentSpread}
                className="relative h-full"
                initial={{ opacity: 0, rotateY: direction > 0 ? -10 : 10, x: direction > 0 ? 30 : -30 }}
                animate={{ opacity: 1, rotateY: 0, x: 0 }}
                exit={{ opacity: 0, rotateY: direction > 0 ? 10 : -10, x: direction > 0 ? -30 : 30 }}
                transition={{ duration: 0.5, ease: MOTION_EASE_SOFT }}
              >
                <div style={{ transform: 'perspective(2200px) rotateX(2deg)' }} className="h-full">
                  <SpreadPage sketches={active} onClick={setSelected} />
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="absolute bottom-8 left-8 text-[#8b7355]/55 text-sm font-light">Spread {currentSpread + 1} / {spreadCount}</div>
            <div className="absolute bottom-8 right-8 text-[#8b7355]/55 text-sm font-light">Portfolio Archive</div>
          </motion.div>
        </div>

        {spreadCount > 1 && (
          <motion.div
            className="fixed bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-6 z-30"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={createEnterTransition(0.35, 0.8)}
          >
            <CircleIconButton icon={<ChevronLeft className="w-6 h-6" />} label="Предыдущий разворот" className="bg-[#4a3f35]/80 text-white backdrop-blur-md disabled:cursor-not-allowed disabled:opacity-30" onClick={prevSpread} disabled={currentSpread === 0} />
            <div className="px-6 py-2 bg-[#4a3f35]/60 backdrop-blur-md rounded-full text-white/90 text-sm">{currentSpread + 1} / {spreadCount} • кликните на изображение для просмотра</div>
            <CircleIconButton icon={<ChevronRight className="w-6 h-6" />} label="Следующий разворот" className="bg-[#4a3f35]/80 text-white backdrop-blur-md disabled:cursor-not-allowed disabled:opacity-30" onClick={nextSpread} disabled={currentSpread === spreadCount - 1} />
          </motion.div>
        )}
      </div>

      <ArtworkLightbox
        open={selected !== null}
        items={selected ? [{ src: selected.image, alt: selected.caption }] : []}
        currentIndex={0}
        onClose={() => setSelected(null)}
        title={selected?.caption}
        imageClassName="w-full rounded-[1rem] bg-[#f5f0e8]"
        frameClassName="max-w-6xl"
        overlayClassName="bg-black/85 backdrop-blur-xl"
        showCounter={false}
      />
    </div>
  );
}
