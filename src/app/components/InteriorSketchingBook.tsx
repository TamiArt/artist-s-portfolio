import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useNavigate } from 'react-router';
import { NavigationControls } from './NavigationControls';

interface SketchItem {
  id: number;
  caption: string;
  image: string;
}

const sketchModules = import.meta.glob('../../assets/sketch/*.{jpg,jpeg,png,JPG,JPEG,PNG}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

function prettifyName(path: string) {
  const fileName = path.split('/').pop() ?? path;
  return fileName
    .replace(/\.[^.]+$/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function buildSketches() {
  return Object.entries(sketchModules)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([path, image], index) => ({
      id: index + 1,
      caption: prettifyName(path),
      image,
    }));
}

function reorderSketches(items: SketchItem[]) {
  if (items.length <= 4) {
    return items;
  }

  return [
    ...items.slice(0, 2),
    ...items.slice(4, 6),
    ...items.slice(2, 4),
    ...items.slice(6),
  ];
}

function chunk<T>(items: T[], size: number) {
  const result: T[][] = [];
  for (let index = 0; index < items.length; index += size) {
    result.push(items.slice(index, index + size));
  }
  return result;
}

function SketchCard({
  sketch,
  single,
  onClick,
}: {
  sketch: SketchItem;
  single: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      className="group relative w-full text-left"
      whileHover={{ scale: 1.015, y: -4 }}
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
    >
      <div className="absolute inset-[3%] translate-y-3 rounded-[1.3rem] bg-black/10 blur-2xl" />
      <div className="relative overflow-hidden rounded-[1.4rem] border border-[#d4c4a8] bg-[#fffdfa] p-3 shadow-[0_22px_34px_rgba(105,84,58,0.12)]">
        <div className="overflow-hidden rounded-[1rem] border border-[#e4d7c3] bg-[#f6efe4]">
          <img
            src={sketch.image}
            alt={sketch.caption}
            className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
              single ? 'aspect-[4/5]' : 'aspect-[4/3]'
            }`}
          />
        </div>
        <div className="mt-4">
          <p className="text-sm text-[#4a3f35]">{sketch.caption}</p>
        </div>
      </div>
    </motion.button>
  );
}

function SpreadPage({
  sketches,
  onClick,
}: {
  sketches: SketchItem[];
  onClick: (item: SketchItem) => void;
}) {
  const single = sketches.length <= 1;
  const double = sketches.length === 2;

  return (
    <div className="relative h-full overflow-hidden rounded-[1.8rem] border border-[#d8cbb7] bg-[#f8f4ec] shadow-[0_26px_42px_rgba(92,74,50,0.12)]">
      <div
        className="absolute inset-0 opacity-45 pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.018) 2px, rgba(0,0,0,0.018) 4px), repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.012) 2px, rgba(0,0,0,0.012) 4px)',
        }}
      />

      <div className="relative h-full overflow-y-auto p-5 md:p-6 xl:p-8">
        {sketches.length === 0 ? (
          <div className="flex h-full min-h-[24rem] items-center justify-center rounded-[1.2rem] border border-dashed border-[#d9ccba] text-center text-[#9a8667]">
            Конец раздела
          </div>
        ) : single ? (
          <div className="mx-auto max-w-[26rem]">
            <SketchCard sketch={sketches[0]} single onClick={() => onClick(sketches[0])} />
          </div>
        ) : (
          <div className={`grid gap-5 xl:gap-6 ${double ? 'grid-cols-2' : 'grid-cols-2'}`}>
            {sketches.map((sketch) => (
              <SketchCard key={sketch.id} sketch={sketch} single={false} onClick={() => onClick(sketch)} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function InteriorSketchingBook() {
  const navigate = useNavigate();
  const sketches = useMemo(() => reorderSketches(buildSketches()), []);
  const spreads = useMemo(() => chunk(sketches, 4), [sketches]);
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
      <NavigationControls onBack={() => navigate('/')} onHome={() => navigate('/')} />

      <motion.div
        className="hidden md:block absolute top-8 left-1/2 -translate-x-1/2 text-center z-20"
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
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
            transition={{ duration: 0.35 }}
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
          transition={{ duration: 0.8 }}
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
              transition={{ duration: 0.35 }}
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
                transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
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
            transition={{ duration: 0.8, delay: 0.35 }}
          >
            <motion.button className="w-12 h-12 flex items-center justify-center bg-[#4a3f35]/80 backdrop-blur-md rounded-full text-white disabled:opacity-30 disabled:cursor-not-allowed" onClick={prevSpread} disabled={currentSpread === 0} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
              <ChevronLeft className="w-6 h-6" />
            </motion.button>
            <div className="px-6 py-2 bg-[#4a3f35]/60 backdrop-blur-md rounded-full text-white/90 text-sm">{currentSpread + 1} / {spreadCount} • кликните на изображение для просмотра</div>
            <motion.button className="w-12 h-12 flex items-center justify-center bg-[#4a3f35]/80 backdrop-blur-md rounded-full text-white disabled:opacity-30 disabled:cursor-not-allowed" onClick={nextSpread} disabled={currentSpread === spreadCount - 1} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-xl p-4 sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}>
            <motion.button className="absolute right-4 top-4 sm:right-8 sm:top-8 w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-white/20 transition-all" onClick={() => setSelected(null)} whileHover={{ scale: 1.08, rotate: 90 }} whileTap={{ scale: 0.95 }}>
              <X className="w-6 h-6" />
            </motion.button>

            <motion.div className="relative w-full max-w-6xl" initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }} transition={{ duration: 0.35 }} onClick={(event) => event.stopPropagation()}>
              <div className="overflow-hidden rounded-[1.5rem] bg-white p-3 shadow-2xl">
                <img src={selected.image} alt={selected.caption} className="max-h-[72vh] sm:max-h-[78vh] w-full rounded-[1rem] object-contain bg-[#f5f0e8]" />
              </div>
              <div className="mt-4 sm:mt-5 text-center">
                <p className="text-xl sm:text-2xl font-light text-white">{selected.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
