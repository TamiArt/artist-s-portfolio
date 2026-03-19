import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import caveImage from "../../assets/fa46736468e74fa1a36109cc5a9d5141b628f8c2.png";

export interface GalleryBlock {
  id: number;
  label: string;
  note: string;
  tone: 'amber' | 'cyan' | 'rose';
  image?: string;
  maskClipPath?: string;
  paintingTransform?: string;
  frameInset?: string;
  artInset?: string;
  imageAreaInset?: string;
  imageFilter?: string;
}

// Different views/perspectives in the cave
type ViewDirection = 'front' | 'left' | 'right' | 'back';
type TurnDirection = -1 | 0 | 1;

interface FrontFrameConfig {
  id: string;
  paintingIndex: number;
  size?: 'small' | 'large';
  clipBottom?: number;
  left: string;
  top: string;
  width: string;
  height: string;
  perspective: string;
  transform: string;
  initial: { opacity: number; x?: number; scale?: number };
  animate: { opacity: number; x?: number; scale?: number };
  delay: number;
}

export interface OilPaintingsProps {
  pageName?: string;
  heroTitle?: string;
  backgroundImage?: string;
  blocks?: GalleryBlock[];
  instructionText?: string;
  heroLines?: string[];
  mobileHint?: string;
}

const DEFAULT_GALLERY_BLOCKS: GalleryBlock[] = [
  {
    id: 1,
    label: 'BLOCK 01',
    note: 'Работа временно скрыта',
    tone: 'amber',
    maskClipPath: 'polygon(3% 0%, 97% 0%, 100% 100%, 0% 100%)',
    paintingTransform: 'scale(1.02) translateX(-1%)',
  },
  {
    id: 2,
    label: 'BLOCK 02',
    note: 'Объемный макет',
    tone: 'cyan',
    maskClipPath: 'polygon(0% 0%, 100% 3%, 97% 100%, 4% 97%)',
    paintingTransform: 'scale(1.04) translateY(-1%)',
  },
  {
    id: 3,
    label: 'BLOCK 03',
    note: 'Сцена временной замены',
    tone: 'rose',
    maskClipPath: 'polygon(4% 2%, 96% 0%, 100% 98%, 1% 100%)',
    paintingTransform: 'scale(1.03) translateX(1%)',
  },
  {
    id: 4,
    label: 'BLOCK 04',
    note: 'Галерейный объем',
    tone: 'amber',
    maskClipPath: 'polygon(1% 0%, 99% 2%, 96% 100%, 3% 98%)',
    paintingTransform: 'scale(1.02)',
  },
  {
    id: 5,
    label: 'BLOCK 05',
    note: 'Работа скрыта',
    tone: 'cyan',
    maskClipPath: 'polygon(2% 1%, 98% 0%, 100% 100%, 0% 98%)',
    paintingTransform: 'scale(1.03) translateY(1%)',
  },
];

const FRONT_VIEW_FRAMES: FrontFrameConfig[] = [
  {
    id: 'front-left-large',
    paintingIndex: 0,
    left: '8.8%',
    top: '23%',
    width: '19.2%',
    height: '52%',
    perspective: '1400px',
    transform: 'rotateY(24deg) rotateX(-1deg) translateZ(8px)',
    clipBottom: undefined,
    initial: { opacity: 0, x: -50 },
    animate: { opacity: 1, x: 0 },
    delay: 0.2,
  },
  {
    id: 'front-center-left-small',
    paintingIndex: 2,
    size: 'small',
    left: '30.6%',
    top: '43.2%',
    width: '8.6%',
    height: '23.5%',
    perspective: '1000px',
    transform: 'rotateY(6deg) rotateX(-1deg)',
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    delay: 0.4,
  },
  {
    id: 'front-center-small',
    paintingIndex: 1,
    size: 'small',
    left: '47.8%',
    top: '44.3%',
    width: '9.1%',
    height: '24%',
    perspective: '1000px',
    transform: 'rotateX(-1deg)',
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    delay: 0.5,
  },
  {
    id: 'front-center-right-small',
    paintingIndex: 4,
    size: 'small',
    left: '59.4%',
    top: '41.2%',
    width: '8.5%',
    height: '22.5%',
    perspective: '1000px',
    transform: 'rotateY(-6deg) rotateX(-1deg)',
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    delay: 0.6,
  },
  {
    id: 'front-right-large',
    paintingIndex: 1,
    clipBottom: 15,
    left: '71.2%',
    top: '23%',
    width: '18.6%',
    height: '52%',
    perspective: '1000px',
    transform: 'rotateY(-24deg) rotateX(-1deg)',
    initial: { opacity: 0, x: 50 },
    animate: { opacity: 1, x: 0 },
    delay: 0.2,
  },
];

// Реализует интерактивный зал с картинами в формате point-and-click.
export function OilPaintings({
  pageName = 'Масляная живопись',
  heroTitle = 'Погружение в материю',
  backgroundImage = caveImage,
  blocks = DEFAULT_GALLERY_BLOCKS,
  instructionText = 'Кликайте по краям для поворота • Работы временно скрыты объемными блоками',
  heroLines = [
    'Реальные работы временно скрыты.',
    'Их место занимают объемные блоки с легким разворотом в пространстве.',
    'Так сцена сохраняет глубину и ощущение материальности.',
  ],
  mobileHint = 'Работы временно скрыты. Ниже показаны объемные блоки-замены.',
}: OilPaintingsProps) {
  // Дает доступ к навигации между роутами.
  const navigate = useNavigate();
  // Хранит текущее направление взгляда в виртуальной галерее.
  const [currentView, setCurrentView] = useState<ViewDirection>('front');
  // Хранит направление последнего поворота для кинематографичной анимации перехода.
  const [turnDirection, setTurnDirection] = useState<TurnDirection>(0);
  // Управляет короткой анимацией "движения вперед" как в картах.
  const [isTraveling, setIsTraveling] = useState(false);
  // Хранит id таймера, чтобы корректно очищать его при повторном запуске и размонтировании.
  const travelTimeoutRef = useRef<number | null>(null);

  // Обрабатывает клик по экрану и переключает направление обзора.
  const handleScreenClick = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    const screenWidth = rect.width;
    const screenHeight = rect.height;

    // Navigation zones (like in point-and-click quests)
    if (clickX < screenWidth * 0.25) {
      // Left zone - turn left
      turnLeft();
    } else if (clickX > screenWidth * 0.75) {
      // Right zone - turn right
      turnRight();
    } else if (clickY < screenHeight * 0.3 && clickX > screenWidth * 0.3 && clickX < screenWidth * 0.7) {
      // Top center - move forward
      moveForward();
    }
  };

  // Поворачивает камеру влево по круговой логике.
  const turnLeft = () => {
    setTurnDirection(-1);
    const transitions: Record<ViewDirection, ViewDirection> = {
      front: 'left',
      left: 'back',
      back: 'right',
      right: 'front',
    };
    setCurrentView(transitions[currentView]);
  };

  // Поворачивает камеру вправо по круговой логике.
  const turnRight = () => {
    setTurnDirection(1);
    const transitions: Record<ViewDirection, ViewDirection> = {
      front: 'right',
      right: 'back',
      back: 'left',
      left: 'front',
    };
    setCurrentView(transitions[currentView]);
  };

  // Включает краткую анимацию перемещения камеры вперед для эффекта навигации.
  const moveForward = () => {
    if (isTraveling) return;
    setTurnDirection(0);
    setIsTraveling(true);
    if (travelTimeoutRef.current !== null) {
      window.clearTimeout(travelTimeoutRef.current);
    }
    travelTimeoutRef.current = window.setTimeout(() => {
      setIsTraveling(false);
      travelTimeoutRef.current = null;
    }, 900);
  };

  // Очищает таймер анимации при размонтировании компонента.
  useEffect(() => {
    return () => {
      if (travelTimeoutRef.current !== null) {
        window.clearTimeout(travelTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="relative w-screen min-h-screen md:h-screen overflow-y-auto md:overflow-hidden bg-black">
      {/* Back to home button */}
      <motion.button
        className="fixed top-8 left-8 z-40 w-12 h-12 flex items-center justify-center bg-black/60 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-black/80 transition-all"
        onClick={(e) => {
          e.stopPropagation();
          navigate('/');
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <ArrowLeft className="w-5 h-5" />
      </motion.button>

      {/* Instructions */}
      {instructionText.trim().length > 0 && (
        <motion.div
          className="hidden md:block fixed top-8 left-1/2 -translate-x-1/2 z-40 px-6 py-3 bg-black/60 backdrop-blur-md border border-white/20 rounded-full text-white/90 text-sm"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {instructionText}
        </motion.div>
      )}

      {/* Title - only on front view */}
      {currentView === 'front' && (
        <motion.div
          className="hidden md:block absolute top-24 left-1/2 -translate-x-1/2 text-center z-20 max-w-3xl pointer-events-none"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <h1 className="text-5xl font-light text-white tracking-wide mb-6 drop-shadow-2xl">
            {heroTitle}
          </h1>
          {heroLines.length > 0 && (
            <p className="text-white/80 text-base leading-relaxed drop-shadow-xl">
              {heroLines.map((line, index) => (
                <span key={line}>
                  {line}
                  {index < heroLines.length - 1 && <br />}
                </span>
              ))}
            </p>
          )}
        </motion.div>
      )}

      {/* Mobile gallery */}
      <div className="md:hidden pt-24 pb-8 px-4">
        <h1 className="text-2xl font-light text-white mb-2 text-center">{pageName}</h1>
        {mobileHint.trim().length > 0 && (
          <p className="text-white/60 text-xs text-center mb-5">{mobileHint}</p>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {blocks.map((block) => (
            <div
              key={block.id}
              className="rounded-xl overflow-hidden border border-white/15 bg-white/5 text-left"
            >
              <div className="aspect-[4/3] p-3">
                <GalleryVolumeBlock block={block} size="large" />
              </div>
              {(block.label.trim().length > 0 || block.note.trim().length > 0) && (
                <div className="p-3">
                  {block.label.trim().length > 0 && (
                    <p className="text-white text-sm">{block.label}</p>
                  )}
                  {block.note.trim().length > 0 && (
                    <p className="text-white/60 text-xs">{block.note}</p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Cave background - changes based on view */}
      <div className="hidden md:block">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentView}
          className="absolute inset-0 cursor-pointer"
          initial={{
            opacity: 0,
            x: turnDirection === 0 ? 0 : turnDirection * 120,
            scale: 1.04,
            filter: 'blur(2px)',
          }}
          animate={{
            opacity: 1,
            x: 0,
            scale: isTraveling ? [1, 1.06, 1] : 1,
            filter: isTraveling ? ['blur(0px)', 'blur(1.6px)', 'blur(0px)'] : 'blur(0px)',
          }}
          exit={{
            opacity: 0,
            x: turnDirection === 0 ? 0 : -turnDirection * 120,
            scale: 0.96,
            filter: 'blur(2px)',
          }}
          transition={{
            duration: isTraveling ? 0.9 : 0.65,
            ease: [0.32, 0.72, 0, 1],
          }}
          onClick={handleScreenClick}
        >
          {/* Background image */}
          <motion.div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${backgroundImage})`,
            }}
            animate={{
              scale: isTraveling ? [1, 1.08, 1.03] : 1,
              x: turnDirection === 0 ? 0 : turnDirection * -10,
            }}
            transition={{
              duration: isTraveling ? 0.9 : 0.7,
              ease: [0.32, 0.72, 0, 1],
            }}
          />

          {/* Travel vignette/glow overlay */}
          {isTraveling && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.45, 0] }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
              style={{
                background:
                  'radial-gradient(circle at center, rgba(255,255,255,0.02) 0%, rgba(160,210,255,0.16) 35%, rgba(10,10,10,0.45) 100%)',
              }}
            />
          )}

          {/* Paintings overlay - positioned based on the reference image */}
          {currentView === 'front' && (
            <>
              {FRONT_VIEW_FRAMES.map((frame) => {
                const block = blocks[frame.paintingIndex];
                const hasStrongPerspective = frame.id === 'front-left-large';

                return (
                  <motion.div
                    key={frame.id}
                    className="absolute group"
                    style={{
                      left: frame.left,
                      top: frame.top,
                      width: frame.width,
                      height: frame.height,
                      transformStyle: 'preserve-3d',
                      perspective: frame.perspective,
                    }}
                    initial={frame.initial}
                    animate={frame.animate}
                    transition={{ duration: 0.8, delay: frame.delay }}
                    whileHover={{ scale: frame.size === 'small' ? 1.05 : 1.02, z: 10 }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div
                      style={{
                        transform: frame.transform,
                        filter: hasStrongPerspective
                          ? 'drop-shadow(10px 14px 22px rgba(0,0,0,0.4))'
                          : undefined,
                      }}
                    >
                      <GalleryVolumeBlock block={block} size={frame.size ?? 'large'} />
                    </div>
                  </motion.div>
                );
              })}
            </>
          )}

          {/* Left view - show different paintings */}
          {currentView === 'left' && (
            <>
              <motion.div
                className="absolute group"
                style={{
                  left: '15%',
                  top: '25%',
                  width: '25%',
                  height: '45%',
                  transformStyle: 'preserve-3d',
                  perspective: '1000px',
                }}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div style={{ transform: 'rotateY(20deg) rotateX(-2deg)' }}>
                  <GalleryVolumeBlock block={blocks[2]} />
                </div>
              </motion.div>

              <motion.div
                className="absolute group"
                style={{
                  right: '15%',
                  top: '30%',
                  width: '20%',
                  height: '35%',
                  transformStyle: 'preserve-3d',
                  perspective: '1000px',
                }}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                whileHover={{ scale: 1.05 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div style={{ transform: 'rotateY(-15deg) rotateX(-2deg)' }}>
                  <GalleryVolumeBlock block={blocks[3]} />
                </div>
              </motion.div>
            </>
          )}

          {/* Right view - show different paintings */}
          {currentView === 'right' && (
            <>
              <motion.div
                className="absolute group"
                style={{
                  left: '15%',
                  top: '30%',
                  width: '20%',
                  height: '35%',
                  transformStyle: 'preserve-3d',
                  perspective: '1000px',
                }}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div style={{ transform: 'rotateY(15deg) rotateX(-2deg)' }}>
                  <GalleryVolumeBlock block={blocks[0]} />
                </div>
              </motion.div>

              <motion.div
                className="absolute group"
                style={{
                  right: '15%',
                  top: '25%',
                  width: '25%',
                  height: '45%',
                  transformStyle: 'preserve-3d',
                  perspective: '1000px',
                }}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                whileHover={{ scale: 1.05 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div style={{ transform: 'rotateY(-20deg) rotateX(-2deg)' }}>
                  <GalleryVolumeBlock block={blocks[1]} />
                </div>
              </motion.div>
            </>
          )}

          {/* Back view - empty or show exit */}
          {currentView === 'back' && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <div className="text-center text-white/60">
                <p className="text-2xl font-light mb-4">Тупик</p>
                <p className="text-sm">Поверните в другую сторону</p>
              </div>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
      </div>

      {/* Navigation indicators */}
      <div className="hidden md:flex fixed bottom-8 left-1/2 -translate-x-1/2 items-center gap-4 z-30 pointer-events-none">
        <motion.div
          className="px-4 py-2 bg-black/40 backdrop-blur-md border border-white/20 rounded-full text-white/70 text-xs"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          ← Поворот влево
        </motion.div>
        <div className="w-2 h-2 rounded-full bg-white/50" />
        <motion.div
          className="px-4 py-2 bg-black/40 backdrop-blur-md border border-white/20 rounded-full text-white/70 text-xs"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        >
          Поворот вправо →
        </motion.div>
      </div>
    </div>
  );
}

// Показывает объемный нейтральный блок вместо скрытой картины.
function GalleryVolumeBlock({ block, size = 'large' }: { block: GalleryBlock; size?: 'small' | 'large' }) {
  const isSmall = size === 'small';
  const depth = isSmall ? 9 : 13;
  const frameInset = block.frameInset ?? '0.72rem';
  const artInset = block.artInset ?? '1rem';
  const maskClipPath = block.maskClipPath ?? 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
  const imageAreaInset = block.imageAreaInset;
  const imageAreaStyle: CSSProperties = imageAreaInset
    ? { inset: imageAreaInset, clipPath: maskClipPath }
    : { clipPath: maskClipPath };
  const palette = {
    amber: {
      frameOuter: 'from-[#fff1db] via-[#f3d2a7] to-[#a36a3d]',
      frameInner: 'from-[#5f3920] via-[#8f5c36] to-[#2b1b11]',
      artworkBase: 'from-[#20150d] via-[#3f2617] to-[#120d09]',
      glow: 'rgba(255, 204, 150, 0.34)',
      panel: 'from-[#c8864d]/40 via-[#f4bf7a]/22 to-transparent',
      shadow: 'rgba(35, 19, 10, 0.78)',
    },
    cyan: {
      frameOuter: 'from-[#e1f7ff] via-[#90c9df] to-[#3c6c7f]',
      frameInner: 'from-[#183344] via-[#315c73] to-[#0f1820]',
      artworkBase: 'from-[#0d1820] via-[#152d38] to-[#0a1016]',
      glow: 'rgba(125, 211, 252, 0.3)',
      panel: 'from-[#6dd3ff]/32 via-[#8be7ff]/18 to-transparent',
      shadow: 'rgba(9, 18, 24, 0.8)',
    },
    rose: {
      frameOuter: 'from-[#ffe7ec] via-[#e3a0ad] to-[#80515c]',
      frameInner: 'from-[#44202a] via-[#6f3946] to-[#1f1217]',
      artworkBase: 'from-[#1a1116] via-[#341a25] to-[#110c10]',
      glow: 'rgba(255, 173, 214, 0.3)',
      panel: 'from-[#ff9bbc]/28 via-[#ffc1d3]/16 to-transparent',
      shadow: 'rgba(24, 12, 17, 0.82)',
    },
  }[block.tone];

  return (
    <div className="relative w-full h-full group">
      <motion.div
        className="absolute -inset-8 rounded-full pointer-events-none opacity-0 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle, ${palette.glow} 0%, transparent 72%)`,
          filter: 'blur(30px)',
        }}
        transition={{ duration: 0.3 }}
      />

      <motion.div
        className="relative h-full w-full"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div
          className="absolute inset-[3%] rounded-[1.15rem] blur-xl"
          style={{
            background: palette.shadow,
            transform: `translate3d(${isSmall ? '8px' : '12px'}, ${isSmall ? '12px' : '16px'}, -${depth + 10}px)`,
            opacity: 0.82,
          }}
        />
        <div
          className={`absolute inset-0 rounded-[1.1rem] border border-white/20 bg-gradient-to-br ${palette.frameOuter}`}
          style={{
            boxShadow: isSmall
              ? '0 18px 36px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.4)'
              : '0 30px 70px rgba(0,0,0,0.62), inset 0 1px 0 rgba(255,255,255,0.45)',
          }}
        />
        <div
          className="absolute inset-x-[4px] bottom-[-8px] top-[4px] rounded-[1rem] bg-[#5f4128]/85"
          style={{ transform: `translateZ(-${depth}px)` }}
        />
        <div
          className="absolute inset-x-[8px] bottom-[-14px] top-[9px] rounded-[0.95rem] bg-[#352316]/90"
          style={{ transform: `translateZ(-${depth + 4}px)` }}
        />
        <div
          className={`absolute overflow-hidden rounded-[0.95rem] border border-white/14 bg-gradient-to-br ${palette.frameInner}`}
          style={{ inset: frameInset }}
        />
        <motion.div
          className={`absolute overflow-hidden rounded-[0.8rem] border border-white/12 bg-gradient-to-br ${palette.artworkBase}`}
          style={{ inset: artInset }}
          whileHover={{ y: -2 }}
          transition={{ duration: 0.25 }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(255,255,255,0.1),transparent_30%),linear-gradient(135deg,rgba(255,255,255,0.04),transparent_38%,rgba(255,255,255,0.02)_100%)]" />
          {!block.image && (
            <div className="absolute inset-[0.55rem] rounded-[0.68rem] border border-dashed border-white/10" />
          )}
          {block.label.trim().length > 0 && (
            <div className={`absolute left-[11%] top-[10%] text-white/85 ${isSmall ? 'text-[0.48rem]' : 'text-[0.78rem]'} tracking-[0.24em]`}>
              {block.label}
            </div>
          )}

          <div
            className={`absolute left-[12%] right-[12%] ${isSmall ? 'top-[26%] bottom-[24%]' : 'top-[24%] bottom-[22%]'} overflow-hidden rounded-[0.75rem] border border-white/12 bg-black/18`}
            style={imageAreaStyle}
          >
            {block.image ? (
              <img
                src={block.image}
                alt={block.label}
                className="absolute inset-0 h-full w-full object-cover"
                style={{
                  transform: block.paintingTransform ?? 'scale(1)',
                  filter: block.imageFilter ?? 'brightness(1.12) contrast(1.06) saturate(1.02)',
                }}
              />
            ) : (
              <div
                className="absolute inset-0"
                style={{ transform: block.paintingTransform ?? 'scale(1)' }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${palette.panel}`} />
                <div className="absolute left-[8%] top-[12%] h-[58%] w-[34%] rounded-[0.85rem] border border-white/10 bg-white/8 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]" style={{ transform: 'rotate(-8deg)' }} />
                <div className="absolute right-[10%] top-[18%] h-[42%] w-[42%] rounded-full bg-white/10 blur-[2px]" />
                <div className="absolute bottom-[16%] left-[12%] right-[12%] h-[14%] rounded-full bg-black/28 blur-sm" />
                <div className="absolute left-[46%] top-[18%] h-[48%] w-[22%] rounded-[0.7rem] border border-white/10 bg-white/6" style={{ transform: 'rotate(9deg)' }} />
              </div>
            )}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08)_0%,transparent_16%,transparent_74%,rgba(0,0,0,0.12)_100%)]" />
          </div>
          <div
            className={`absolute left-[12%] right-[12%] ${isSmall ? 'top-[26%] bottom-[24%]' : 'top-[24%] bottom-[22%]'} rounded-[0.75rem] border border-white/10 pointer-events-none`}
            style={{
              ...(imageAreaInset ? { inset: imageAreaInset } : null),
              clipPath: maskClipPath,
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08), inset 0 -10px 18px rgba(0,0,0,0.14)',
            }}
          />

          {block.note.trim().length > 0 && (
            <>
              <div className="absolute inset-x-[12%] bottom-[14%] h-px bg-white/18" />
              <div className={`absolute left-[12%] right-[12%] bottom-[7%] text-white/60 ${isSmall ? 'text-[0.42rem]' : 'text-[0.62rem]'} tracking-[0.12em]`}>
                {block.note}
              </div>
            </>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
