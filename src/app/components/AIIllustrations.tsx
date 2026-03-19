import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { NavigationControls } from './NavigationControls';

type AIImage = {
  index: number;
  image: string;
  alt: string;
};

const aiImageModules = import.meta.glob('../../assets/ai/*.{jpg,jpeg,png,JPG,JPEG,PNG}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

function formatImageTitle(filename: string) {
  return filename
    .replace(/\.[^.]+$/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function wrapIndex(index: number, total: number) {
  if (total === 0) {
    return 0;
  }

  return (index % total + total) % total;
}

const aiImages: AIImage[] = Object.entries(aiImageModules)
  .sort(([left], [right]) => left.localeCompare(right))
  .map(([path, image], index) => ({
    index,
    image,
    alt: formatImageTitle(path.split('/').pop() ?? 'AI illustration'),
  }));

const processCards = [
  { label: 'AI 01', caption: 'AI archive 01', imageIndexes: [0, 1, 2, 3] },
  { label: 'AI 02', caption: 'AI archive 02', imageIndexes: [4, 5, 6, 7, 8] },
];

const showcasePanels = [
  {
    id: 'panel-01',
    label: 'AI 03',
    caption: 'Heart',
    note: 'src/assets/ai',
    width: '18rem',
    height: '26rem',
    left: '-1rem',
    top: '6.5rem',
    rotate: '-16deg',
    delay: 0.15,
    imageIndex: 2,
    dimmed: true,
  },
  {
    id: 'panel-02',
    label: 'AI 04',
    caption: 'Rabbit',
    note: 'src/assets/ai',
    width: '18.5rem',
    height: '28rem',
    left: '11.5rem',
    top: '3.5rem',
    rotate: '-8deg',
    delay: 0.3,
    imageIndex: 5,
  },
  {
    id: 'panel-03',
    label: 'AI 05',
    caption: 'The Tea Monster',
    note: 'src/assets/ai',
    width: '20.5rem',
    height: '33rem',
    left: '29rem',
    top: '0',
    rotate: '6deg',
    delay: 0.45,
    imageIndex: 7,
    featured: true,
  },
];

function ArtworkScene({ imageSrc, alt }: { imageSrc?: string; alt: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[0.15rem] bg-[#04060c]">
      {imageSrc ? (
        <img src={imageSrc} alt={alt} className="h-full w-full object-cover" />
      ) : (
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#111827_0%,#1f2937_100%)]" />
      )}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.18)_0%,transparent_20%,transparent_68%,rgba(5,8,15,0.72)_100%)]" />
      <div className="absolute inset-x-[8%] top-[6%] h-[18%] rounded-full bg-white/15 blur-2xl" />
      <div className="absolute inset-x-0 bottom-0 h-[24%] bg-[linear-gradient(180deg,transparent_0%,rgba(4,6,12,0.88)_100%)]" />
      <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
    </div>
  );
}

function MiniPreview({
  images,
  onOpen,
}: {
  images: AIImage[];
  onOpen: (index: number) => void;
}) {
  if (images.length > 0) {
    return (
      <div className="grid h-full w-full grid-cols-2 gap-1 overflow-hidden bg-[#11131c] p-1">
        {images.map((image, index) => (
          <button
            key={`${image.alt}-${index}`}
            type="button"
            className="relative overflow-hidden rounded-[0.15rem] border-0 bg-transparent p-0 transition hover:scale-[1.02]"
            onClick={() => onOpen(image.index)}
            aria-label={`Открыть ${image.alt}`}
          >
            <img src={image.image} alt={image.alt} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.16)_0%,transparent_24%,rgba(4,6,12,0.64)_100%)]" />
          </button>
        ))}
      </div>
    );
  }

  return <ArtworkScene alt="AI illustration" />;
}

function ProcessCard({
  label,
  caption,
  images,
  onOpen,
}: {
  label: string;
  caption: string;
  images: AIImage[];
  onOpen: (index: number) => void;
}) {
  return (
    <motion.div
      className="w-[8.5rem] sm:w-[9.5rem]"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <p className="mb-2 text-lg tracking-[0.18em] text-white/90">{label}</p>
      <div className="relative aspect-square border border-white/35 bg-black/20 p-3 shadow-[0_0_30px_rgba(255,255,255,0.05)]">
        <MiniPreview images={images} onOpen={onOpen} />
      </div>
      <p className="mt-2 text-sm text-white/75">{caption}</p>
    </motion.div>
  );
}

function ProcessTrack() {
  return (
    <motion.div
      className="flex items-center gap-4 pt-8 sm:pt-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.15 }}
    >
      <div className="min-w-[4.5rem] leading-none">
        <p className="text-[2.7rem] font-light tracking-[0.26em] text-[#5d92d9] [text-shadow:0_0_18px_rgba(93,146,217,0.45)]">
          AI 2
        </p>
        <p className="mt-3 text-[2.1rem] font-light tracking-[0.18em] text-[#2b4677]">20</p>
      </div>
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="relative h-3 w-[8rem] sm:w-[10rem] rounded-full bg-[#8fb6e8] shadow-[0_0_25px_rgba(143,182,232,0.35)]">
          <div className="absolute left-[14%] top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#7da6dd] bg-white shadow-[0_0_0_4px_rgba(187,214,255,0.6)]" />
        </div>
        <div className="relative h-3 w-[8rem] sm:w-[10rem] rounded-full bg-white/85 shadow-[0_0_25px_rgba(255,255,255,0.2)]">
          <div className="absolute left-[58%] top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/80 bg-white shadow-[0_0_0_4px_rgba(255,255,255,0.35)]" />
        </div>
        <div
          className="h-0 w-0 border-y-[14px] border-l-[24px] border-y-transparent border-l-white/95 drop-shadow-[0_0_8px_rgba(255,255,255,0.45)]"
          aria-hidden="true"
        />
      </div>
    </motion.div>
  );
}

function ShowcaseControls({
  currentIndex,
  total,
  onPrev,
  onNext,
}: {
  currentIndex: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div className="mt-6 flex items-center justify-center gap-4">
      <button
        type="button"
        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-2xl text-white transition hover:bg-white/[0.12]"
        onClick={onPrev}
        aria-label="Предыдущее изображение"
      >
        ←
      </button>
      <div className="min-w-[5.5rem] text-center text-sm tracking-[0.22em] text-white/75">
        {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </div>
      <button
        type="button"
        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-2xl text-white transition hover:bg-white/[0.12]"
        onClick={onNext}
        aria-label="Следующее изображение"
      >
        →
      </button>
    </div>
  );
}

function GlassPanel({
  label,
  note,
  width,
  height,
  left,
  top,
  rotate,
  delay,
  image,
  dimmed,
  onOpen,
}: {
  label: string;
  note: string;
  width: string;
  height: string;
  left: string;
  top: string;
  rotate: string;
  delay: number;
  image?: AIImage;
  dimmed?: boolean;
  onOpen: (index: number) => void;
}) {
  return (
    <motion.button
      type="button"
      className="absolute hidden appearance-none border-0 bg-transparent p-0 text-left md:block"
      initial={{ opacity: 0, y: 36, x: -20 }}
      animate={{ opacity: dimmed ? 0.7 : 1, y: 0, x: 0 }}
      transition={{ duration: 0.9, delay }}
      style={{ left, top, width, height }}
      onClick={() => image && onOpen(image.index)}
      aria-label={image ? `Открыть ${image.alt}` : 'Открыть изображение'}
    >
      <div className="relative h-full w-full" style={{ perspective: '1800px' }}>
        <div
          className="absolute inset-0 rounded-[0.35rem] border border-white/40 bg-white/[0.07] backdrop-blur-[10px]"
          style={{
            transform: `rotateY(${rotate})`,
            boxShadow:
              '0 0 0 1px rgba(255,255,255,0.08) inset, 0 0 48px rgba(119,161,255,0.14), 0 18px 50px rgba(0,0,0,0.45)',
          }}
        >
          <div className="absolute inset-0 rounded-[0.35rem] bg-[linear-gradient(120deg,rgba(255,127,214,0.2)_0%,rgba(125,211,252,0.14)_22%,rgba(255,255,255,0.02)_44%,rgba(103,232,249,0.22)_72%,rgba(255,189,89,0.16)_100%)]" />
          <div className="absolute inset-[1px] rounded-[0.32rem] border border-white/15" />
          <div className="absolute left-[8%] top-[6%] right-[8%] h-[18%] bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.18),transparent_42%),linear-gradient(90deg,rgba(255,89,161,0.22),rgba(103,232,249,0.18),rgba(255,192,132,0.18))] blur-xl" />
          <div className="absolute left-[10%] top-[8%] text-[2.2rem] font-light tracking-[0.14em] text-white [text-shadow:0_0_14px_rgba(255,255,255,0.45)]">
            {label}
          </div>
          <div className="absolute left-[12%] right-[12%] top-[24%] bottom-[22%] overflow-hidden border border-white/20 bg-black/20 p-[3.5%] shadow-[0_0_40px_rgba(0,0,0,0.18)_inset]">
            <ArtworkScene imageSrc={image?.image} alt={image?.alt ?? 'AI illustration'} />
          </div>
          <div className="absolute left-[11%] right-[12%] bottom-[11%] h-px bg-white/55" />
          <div className="absolute left-[11%] bottom-[7.5%] text-[0.72rem] uppercase tracking-[0.12em] text-white/80">
            {image?.alt ?? 'AI archive'}
          </div>
          <div className="absolute left-[11%] bottom-[4.7%] text-[0.58rem] tracking-[0.08em] text-white/55">
            {note}
          </div>
          <div className="absolute bottom-[5.5%] right-[9%] text-[1.8rem] font-light text-white/80">C</div>
          <div className="absolute inset-y-[4%] right-[2%] w-[3px] rounded-full bg-white/60 blur-[0.5px]" />
        </div>
        <div className="absolute bottom-[-1.1rem] left-[8%] h-[1rem] w-[72%] rounded-[0.1rem] bg-black/55 blur-[0.5px]" />
      </div>
    </motion.button>
  );
}

function MobilePanel({
  label,
  note,
  image,
  onOpen,
}: {
  label: string;
  note: string;
  image?: AIImage;
  onOpen: (index: number) => void;
}) {
  return (
    <motion.button
      type="button"
      className="relative rounded-[1.6rem] border border-white/20 bg-white/[0.06] p-4 text-left backdrop-blur-md"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75 }}
      onClick={() => image && onOpen(image.index)}
      aria-label={image ? `Открыть ${image.alt}` : 'Открыть изображение'}
    >
      <div className="mb-3 flex items-center justify-between">
        <p className="text-2xl font-light tracking-[0.16em] text-white">{label}</p>
        <span className="text-xl font-light text-white/70">C</span>
      </div>
      <div className="aspect-[0.78] overflow-hidden rounded-[1rem] border border-white/15 bg-black/30 p-3">
        <ArtworkScene imageSrc={image?.image} alt={image?.alt ?? 'AI illustration'} />
      </div>
      <div className="mt-4 h-px bg-white/45" />
      <p className="mt-3 text-sm uppercase tracking-[0.16em] text-white/80">
        {image?.alt ?? 'AI archive'}
      </p>
      <p className="mt-1 text-xs tracking-[0.08em] text-white/55">{note}</p>
    </motion.button>
  );
}

function AIViewer({
  images,
  currentIndex,
  onClose,
  onSelect,
}: {
  images: AIImage[];
  currentIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}) {
  useEffect(() => {
    if (currentIndex === null || images.length === 0) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }

      if (event.key === 'ArrowRight') {
        onSelect(wrapIndex(currentIndex + 1, images.length));
      }

      if (event.key === 'ArrowLeft') {
        onSelect(wrapIndex(currentIndex - 1, images.length));
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, images.length, onClose, onSelect]);

  if (currentIndex === null || images.length === 0) {
    return null;
  }

  const safeIndex = wrapIndex(currentIndex, images.length);
  const currentImage = images[safeIndex];

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <button
          type="button"
          className="absolute left-4 top-1/2 z-[90] flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/45 text-2xl text-white transition hover:bg-black/65"
          onClick={(event) => {
            event.stopPropagation();
            onSelect(wrapIndex(safeIndex - 1, images.length));
          }}
          aria-label="Предыдущее изображение"
        >
          ←
        </button>

        <div
          className="relative flex max-h-[94vh] w-full max-w-[min(92vw,72rem)] flex-col items-center gap-4"
          onClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            className="absolute right-0 top-0 z-[90] flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/45 text-[2rem] leading-none text-white transition hover:bg-black/65"
            onClick={onClose}
            aria-label="Закрыть"
          >
            ×
          </button>

          <motion.img
            key={currentImage.image}
            src={currentImage.image}
            alt={currentImage.alt}
            className="max-h-[80vh] max-w-full rounded-[1rem] object-contain shadow-[0_24px_80px_rgba(0,0,0,0.55)]"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2 }}
          />

          <div className="text-sm tracking-[0.22em] text-white/75">
            {String(safeIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
          </div>

          <div className="flex w-full max-w-[min(92vw,64rem)] gap-3 overflow-x-auto pb-2">
            {images.map((image) => (
              <button
                key={image.image}
                type="button"
                className={`relative h-20 min-w-20 overflow-hidden rounded-[0.8rem] border ${
                  image.index === safeIndex ? 'border-white/80' : 'border-white/20'
                } bg-black/35`}
                onClick={() => onSelect(image.index)}
                aria-label={`Открыть ${image.alt}`}
              >
                <img src={image.image} alt={image.alt} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.1)_0%,transparent_30%,rgba(0,0,0,0.35)_100%)]" />
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="absolute right-4 top-1/2 z-[90] flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/45 text-2xl text-white transition hover:bg-black/65"
          onClick={(event) => {
            event.stopPropagation();
            onSelect(wrapIndex(safeIndex + 1, images.length));
          }}
          aria-label="Следующее изображение"
        >
          →
        </button>
      </motion.div>
    </AnimatePresence>
  );
}

export function AIIllustrations() {
  const navigate = useNavigate();
  const [showcaseStartIndex, setShowcaseStartIndex] = useState(0);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  const visiblePanels = showcasePanels.map((panel, offset) => {
    const image = aiImages[wrapIndex(showcaseStartIndex + offset, aiImages.length)];

    return {
      ...panel,
      image,
    };
  });

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#090b13] text-white">
      <NavigationControls onBack={() => navigate('/')} onHome={() => navigate('/')} />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_14%,rgba(92,127,255,0.16),transparent_28%),radial-gradient(circle_at_85%_62%,rgba(104,230,255,0.12),transparent_24%),radial-gradient(circle_at_15%_72%,rgba(255,130,198,0.1),transparent_22%),linear-gradient(180deg,#0b0d15_0%,#090b13_100%)]" />
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '100% 6px' }} />
      <div className="absolute left-1/2 top-[17%] h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(95,129,255,0.2)_0%,rgba(95,129,255,0.06)_36%,transparent_72%)] blur-3xl" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[90rem] flex-col px-5 pb-10 pt-24 sm:px-8 md:px-10 md:pb-0 md:pt-14">
        <motion.h1
          className="text-center text-[2.6rem] font-light uppercase tracking-[0.18em] text-white sm:text-[3.8rem] md:text-[5rem] [text-shadow:0_0_18px_rgba(255,255,255,0.5)]"
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85 }}
        >
          AI ILLUSTRATIONS
        </motion.h1>

        <div className="mt-8 flex flex-col gap-8 md:mt-6 md:flex-row md:items-start md:justify-between md:gap-12">
          <div className="flex items-start justify-between gap-5 sm:gap-8 md:justify-start">
            {processCards.map((card) => (
              <ProcessCard
                key={card.label}
                label={card.label}
                caption={card.caption}
                onOpen={setViewerIndex}
                images={card.imageIndexes
                  .map((index) => aiImages[index])
                  .filter((image): image is AIImage => Boolean(image))}
              />
            ))}
          </div>
          <div className="md:flex-1 md:pt-2">
            <ProcessTrack />
          </div>
        </div>

        {aiImages.length > 1 && (
          <ShowcaseControls
            currentIndex={wrapIndex(showcaseStartIndex, aiImages.length)}
            total={aiImages.length}
            onPrev={() => setShowcaseStartIndex((current) => wrapIndex(current - 1, aiImages.length))}
            onNext={() => setShowcaseStartIndex((current) => wrapIndex(current + 1, aiImages.length))}
          />
        )}

        <div className="relative mt-10 md:mt-6 md:min-h-[40rem]">
          <div className="hidden md:block absolute inset-x-0 bottom-[-0.5rem] h-20 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.08),transparent_60%)] blur-2xl" />
          {visiblePanels.map((panel) => (
            <GlassPanel
              key={panel.id}
              label={panel.label}
              note={panel.note}
              width={panel.width}
              height={panel.height}
              left={panel.left}
              top={panel.top}
              rotate={panel.rotate}
              delay={panel.delay}
              image={panel.image}
              dimmed={panel.dimmed}
              onOpen={setViewerIndex}
            />
          ))}

          <div className="grid grid-cols-1 gap-5 md:hidden">
            {visiblePanels.map((panel) => (
              <MobilePanel
                key={panel.id}
                label={panel.label}
                note={panel.note}
                image={panel.image}
                onOpen={setViewerIndex}
              />
            ))}
          </div>
        </div>

        <motion.p
          className="mt-auto pt-8 text-center text-base font-light uppercase tracking-[0.08em] text-white/90 md:pb-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.6 }}
        >
          AI ILLUSTRATIONS
        </motion.p>
      </div>

      <AIViewer
        images={aiImages}
        currentIndex={viewerIndex}
        onClose={() => setViewerIndex(null)}
        onSelect={setViewerIndex}
      />
    </div>
  );
}
