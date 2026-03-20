import { motion } from 'motion/react';
import { createEnterTransition } from '../../lib/motion';

export interface SketchItem {
  id: number;
  caption: string;
  image: string;
}

const sketchModules = import.meta.glob('../../../assets/sketch/*.{jpg,jpeg,png,JPG,JPEG,PNG}', {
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

export const SKETCH_BOOK_ITEMS = reorderSketches(buildSketches());

export function chunkSketchItems<T>(items: T[], size: number) {
  const result: T[][] = [];
  for (let index = 0; index < items.length; index += size) {
    result.push(items.slice(index, index + size));
  }
  return result;
}

export function SketchCard({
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

export function SpreadPage({
  sketches,
  onClick,
}: {
  sketches: SketchItem[];
  onClick: (item: SketchItem) => void;
}) {
  const single = sketches.length <= 1;

  return (
    <div className="relative h-full overflow-hidden rounded-[1.8rem] border border-[#d8cbb7] bg-[#f8f4ec] shadow-[0_26px_42px_rgba(92,74,50,0.12)]">
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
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
          <motion.div
            className="grid grid-cols-2 gap-5 xl:gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={createEnterTransition(0, 0.45)}
          >
            {sketches.map((sketch) => (
              <SketchCard key={sketch.id} sketch={sketch} single={false} onClick={() => onClick(sketch)} />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
