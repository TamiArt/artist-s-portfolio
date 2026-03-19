import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useNavigate } from 'react-router';
import ramgpt from '../../assets/oil/ramgpt.png';
import ramgptprav from '../../assets/oil/ramgptprav.png';
import zal1New from '../../assets/oil/zal1 new.png';
import zal5New from '../../assets/oil/zal5 new.png';
import zal31New from '../../assets/oil/Zal31 new.png';
import { NavigationControls } from './NavigationControls';

interface MZhFrame {
  id: string;
  image: string;
  left: string;
  top: string;
  width: string;
  height: string;
  clipPath: string;
  imageTransform: string;
  imagePosition: string;
  zIndex: number;
}

const oilImageModules = import.meta.glob('../../assets/oil/*.{jpg,jpeg,png,JPG,JPEG,PNG}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const MZH_IMAGE_ORDER = [
  'newandold',
  'bottles',
  'river_house_framed',
  'themusteriouswoman',
  'winter_church_framed',
  'autumn_coffee',
];

const oilWorks = Object.entries(oilImageModules)
  .filter(([path]) => {
    const normalized = path.toLowerCase();
    return !normalized.includes('/bg1.') &&
      !normalized.includes('/ramgpt.') &&
      !normalized.includes('/ramgptprav.') &&
      !normalized.includes('/zal1 new.') &&
      !normalized.includes('/zal5 new.') &&
      !normalized.includes('/zal31 new.');
  })
  .sort(([left], [right]) => {
    const leftName = left.split('/').pop()?.replace(/\.[^.]+$/, '').toLowerCase() ?? '';
    const rightName = right.split('/').pop()?.replace(/\.[^.]+$/, '').toLowerCase() ?? '';
    const leftOrder = MZH_IMAGE_ORDER.indexOf(leftName);
    const rightOrder = MZH_IMAGE_ORDER.indexOf(rightName);

    if (leftOrder !== -1 || rightOrder !== -1) {
      return (leftOrder === -1 ? Number.MAX_SAFE_INTEGER : leftOrder) -
        (rightOrder === -1 ? Number.MAX_SAFE_INTEGER : rightOrder);
    }

    return left.localeCompare(right);
  })
  .map(([, image]) => image);

const frameBlueprints = [
  {
    id: 'left-large',
    left: '8.2%',
    top: '26.85%',
    width: '17.4%',
    height: '28.65%',
    clipPath: 'inset(0)',
    imageTransform: 'perspective(1400px) rotateY(14deg) scale(1.16)',
    imagePosition: 'center center',
    zIndex: 5,
  },
  {
    id: 'center-left',
    left: '30.2%',
    top: '38.57%',
    width: '5.15%',
    height: '12.75%',
    clipPath: 'inset(0)',
    imageTransform: 'perspective(1200px) rotateY(6deg) scale(1.1)',
    imagePosition: 'center center',
    zIndex: 4,
  },
  {
    id: 'center-main',
    left: '47.15%',
    top: '38.48%',
    width: '8.55%',
    height: '13.1%',
    clipPath: 'inset(0)',
    imageTransform: 'scale(1.08)',
    imagePosition: 'center center',
    zIndex: 6,
  },
  {
    id: 'center-right',
    left: '64.9%',
    top: '40.72%',
    width: '5.75%',
    height: '10.45%',
    clipPath: 'inset(0)',
    imageTransform: 'perspective(1200px) rotateY(-6deg) scale(1.1)',
    imagePosition: 'center center',
    zIndex: 4,
  },
  {
    id: 'right-large',
    left: '73.95%',
    top: '28.1%',
    width: '18%',
    height: '27.4%',
    clipPath: 'inset(0)',
    imageTransform: 'perspective(1400px) rotateY(-14deg) scale(1.16)',
    imagePosition: 'center center',
    zIndex: 5,
  },
] as const;

const desktopFrames: MZhFrame[] = frameBlueprints.map((frame, index) => ({
  ...frame,
  image: oilWorks[index % oilWorks.length],
}));

const halls = [
  {
    id: 'zal5',
    background: zal5New,
    overlay: null,
    showArtworks: false,
  },
  {
    id: 'main',
    background: ramgpt,
    overlay: ramgptprav,
    showArtworks: true,
  },
  {
    id: 'zal1',
    background: zal1New,
    overlay: null,
    showArtworks: false,
  },
  {
    id: 'zal31',
    background: zal31New,
    overlay: null,
    showArtworks: false,
  },
] as const;

function MZhArtworkPlane({ frame, onOpen }: { frame: MZhFrame; onOpen: (image: string) => void }) {
  return (
    <motion.button
      type="button"
      className="absolute cursor-zoom-in appearance-none overflow-hidden border-0 bg-transparent p-0"
      style={{
        left: frame.left,
        top: frame.top,
        width: frame.width,
        height: frame.height,
        clipPath: frame.clipPath,
        zIndex: frame.zIndex,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      onClick={() => onOpen(frame.image)}
      aria-label="Открыть картину"
    >
      <img
        src={frame.image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        style={{
          objectPosition: frame.imagePosition,
          transform: frame.imageTransform,
          transformOrigin: 'center center',
        }}
        draggable={false}
      />
    </motion.button>
  );
}

// Отображает отдельную страницу МЖ как сцену из фона, картин и верхней маски с рамами.
export function MZh() {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [hallIndex, setHallIndex] = useState(1);
  const [navigationDirection, setNavigationDirection] = useState(0);
  const currentHall = halls[hallIndex];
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
    if (hallIndex === halls.length - 1) return;
    setSelectedImage(null);
    setNavigationDirection(1);
    setHallIndex((currentIndex) => Math.min(halls.length - 1, currentIndex + 1));
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-black">
      <NavigationControls onBack={() => navigate('/')} onHome={() => navigate('/')} />

      <motion.h1
        className="pointer-events-none absolute left-1/2 top-24 z-30 w-full max-w-[90vw] -translate-x-1/2 px-6 text-center text-xl font-light leading-[1.15] tracking-[0.12em] text-white sm:top-28 sm:text-3xl md:top-20 md:text-5xl"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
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
                  {desktopFrames.map((frame) => (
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
          animate={{ opacity: hallIndex === 0 ? 0.45 : [0.55, 1, 0.55] }}
          transition={{ duration: 2, repeat: hallIndex === 0 ? 0 : Infinity }}
          onClick={goToPreviousHall}
          disabled={hallIndex === 0}
        >
          ← Поворот влево
        </motion.button>
        <div className="hidden h-2.5 w-2.5 rounded-full bg-white/55 sm:block" />
        <motion.button
          type="button"
          className="min-w-0 flex-1 whitespace-nowrap rounded-full border border-white/20 bg-black/40 px-3 py-2 text-xs text-white/70 backdrop-blur-md transition hover:bg-black/50 disabled:cursor-default disabled:opacity-45 sm:px-6 sm:py-3 sm:text-sm"
          animate={{ opacity: hallIndex === halls.length - 1 ? 0.45 : [0.55, 1, 0.55] }}
          transition={{ duration: 2, repeat: hallIndex === halls.length - 1 ? 0 : Infinity, delay: 1 }}
          onClick={goToNextHall}
          disabled={hallIndex === halls.length - 1}
        >
          Поворот вправо →
        </motion.button>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <button
              type="button"
              className="absolute right-3 top-3 z-[80] flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/50 text-[1.85rem] leading-none text-white transition hover:bg-black/70 sm:right-4 sm:top-4 sm:h-12 sm:w-12 sm:text-[2rem]"
              onClick={() => setSelectedImage(null)}
              aria-label="Закрыть"
            >
              ×
            </button>
            <motion.img
              src={selectedImage}
              alt=""
              className="max-h-[94vh] max-w-[94vw] object-contain shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
