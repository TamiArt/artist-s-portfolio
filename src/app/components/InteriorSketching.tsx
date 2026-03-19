import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { ArrowLeft, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface Sketch {
  id: number;
  title: string;
  description: string;
  type: 'sketch' | 'render';
  image?: string;
  year: string;
  project: string;
}

const sketches: Sketch[] = [
  {
    id: 1,
    title: 'SKETCH 01',
    description: 'Гостиная в минималистичном стиле',
    type: 'sketch',
    year: '2024',
    project: 'Квартира Москва-Сити',
  },
  {
    id: 2,
    title: 'SKETCH 02',
    description: 'Спальня с панорамными окнами',
    type: 'render',
    year: '2024',
    project: 'Пентхаус на Патриарших',
  },
  {
    id: 3,
    title: 'SKETCH 03',
    description: 'Современная гостиная с медиазоной',
    type: 'sketch',
    year: '2023',
    project: 'Таунхаус в Подмосковье',
  },
  {
    id: 4,
    title: 'SKETCH 04',
    description: 'Концепт-эскиз будуарной зоны',
    type: 'sketch',
    year: '2024',
    project: 'Апартаменты на Рублевке',
  },
];

export function InteriorSketching() {
  // Используется для перехода между страницами приложения.
  const navigate = useNavigate();
  // Хранит номер текущего разворота книги.
  const [currentPage, setCurrentPage] = useState(0); // 0 = first spread, 1 = second spread, etc.
  // Хранит выбранный скетч для полноэкранного просмотра.
  const [selectedSketch, setSelectedSketch] = useState<Sketch | null>(null);

  // Переключает на следующий разворот книги.
  const nextPage = () => {
    if (currentPage < Math.floor(sketches.length / 4)) {
      setCurrentPage(currentPage + 1);
    }
  };

  // Переключает на предыдущий разворот книги.
  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  // Открывает выбранный скетч в модальном окне.
  const handleSketchClick = (sketch: Sketch) => {
    setSelectedSketch(sketch);
  };

  // Закрывает модальное окно со скетчем.
  const closeSketch = () => {
    setSelectedSketch(null);
  };

  return (
    <div className="relative w-screen min-h-screen md:h-screen overflow-y-auto md:overflow-hidden bg-gradient-to-br from-[#e8dcc8] via-[#f5f0e8] to-[#d4c4a8]">
      {/* Back to home button */}
      <motion.button
        className="fixed top-8 left-8 z-40 w-12 h-12 flex items-center justify-center bg-black/60 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-black/80 transition-all"
        onClick={() => navigate('/')}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <ArrowLeft className="w-5 h-5" />
      </motion.button>

      {/* Title */}
      <motion.div
        className="hidden md:block absolute top-8 left-1/2 -translate-x-1/2 text-center z-20"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-4xl font-light text-[#4a3f35] tracking-wide mb-2">
          Интерьерный скетчинг
        </h1>
        <p className="text-[#8b7355] text-sm">
          Ручная графика встречается с цифровым рендером
        </p>
      </motion.div>

      {/* Mobile title and grid */}
      <div className="md:hidden pt-20 pb-8 px-4">
        <h1 className="text-2xl font-light text-[#4a3f35] tracking-wide mb-2 text-center">
          Интерьерный скетчинг
        </h1>
        <p className="text-[#8b7355] text-xs text-center mb-6">
          Ручная графика встречается с цифровым рендером
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {sketches.map((sketch) => (
            <button
              key={sketch.id}
              onClick={() => handleSketchClick(sketch)}
              className="text-left bg-white/70 border border-[#d4c4a8] rounded-xl p-3 shadow-sm"
            >
              <div className="aspect-[4/3] rounded-lg overflow-hidden mb-3">
                <SketchPlaceholder sketch={sketch} />
              </div>
              <p className="text-[#4a3f35] text-sm font-medium">{sketch.title}</p>
              <p className="text-[#8b7355] text-xs">{sketch.project}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="hidden md:block">
      {/* Book container */}
      <div className="absolute inset-0 flex items-center justify-center" style={{ perspective: '2000px' }}>
        <motion.div
          className="relative"
          style={{
            width: '85vw',
            maxWidth: '1400px',
            height: '80vh',
            maxHeight: '900px',
            transformStyle: 'preserve-3d',
          }}
          initial={{ opacity: 0, rotateX: -20 }}
          animate={{ opacity: 1, rotateX: 0 }}
          transition={{ duration: 1.2, ease: [0.32, 0.72, 0, 1] }}
        >
          {/* Book shadow */}
          <div
            className="absolute inset-0 translate-y-8 blur-3xl opacity-50"
            style={{
              background: 'radial-gradient(ellipse, rgba(0,0,0,0.3) 0%, transparent 70%)',
            }}
          />

          {/* Open book */}
          <div className="relative w-full h-full flex">
            {/* Left page */}
            <motion.div
              className="relative w-1/2 h-full bg-[#f8f6f0] rounded-l-lg overflow-hidden"
              style={{
                transformOrigin: 'right center',
                transform: 'perspective(2000px) rotateY(5deg)',
                boxShadow: `
                  inset -15px 0 30px -10px rgba(0,0,0,0.15),
                  -5px 0 20px rgba(0,0,0,0.1)
                `,
              }}
            >
              {/* Paper texture */}
              <div
                className="absolute inset-0 opacity-40 pointer-events-none"
                style={{
                  backgroundImage: `
                    repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.02) 2px, rgba(0,0,0,0.02) 4px),
                    repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.02) 2px, rgba(0,0,0,0.02) 4px)
                  `,
                }}
              />

              {/* Left page content - 2 sketches */}
              <div className="relative w-full h-full p-12 flex flex-col gap-12">
                {/* Top sketch */}
                <SketchFrame
                  sketch={sketches[0]}
                  size="large"
                  onClick={() => handleSketchClick(sketches[0])}
                />

                {/* Bottom sketch */}
                <SketchFrame
                  sketch={sketches[2]}
                  size="large"
                  onClick={() => handleSketchClick(sketches[2])}
                />
              </div>

              {/* Left page fold shadow */}
              <div
                className="absolute top-0 right-0 w-12 h-full pointer-events-none"
                style={{
                  background: 'linear-gradient(to left, rgba(0,0,0,0.08), transparent)',
                }}
              />
            </motion.div>

            {/* Center binding */}
            <div
              className="relative w-12 h-full z-10"
              style={{
                background: 'linear-gradient(to right, rgba(0,0,0,0.15), rgba(0,0,0,0.25) 50%, rgba(0,0,0,0.15))',
              }}
            />

            {/* Right page */}
            <motion.div
              className="relative w-1/2 h-full bg-[#f8f6f0] rounded-r-lg overflow-hidden"
              style={{
                transformOrigin: 'left center',
                transform: 'perspective(2000px) rotateY(-5deg)',
                boxShadow: `
                  inset 15px 0 30px -10px rgba(0,0,0,0.15),
                  5px 0 20px rgba(0,0,0,0.1)
                `,
              }}
            >
              {/* Paper texture */}
              <div
                className="absolute inset-0 opacity-40 pointer-events-none"
                style={{
                  backgroundImage: `
                    repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.02) 2px, rgba(0,0,0,0.02) 4px),
                    repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.02) 2px, rgba(0,0,0,0.02) 4px)
                  `,
                }}
              />

              {/* Right page content - 2 sketches */}
              <div className="relative w-full h-full p-12 flex flex-col gap-12">
                {/* Top sketch */}
                <SketchFrame
                  sketch={sketches[1]}
                  size="large"
                  onClick={() => handleSketchClick(sketches[1])}
                />

                {/* Bottom sketch - smaller */}
                <SketchFrame
                  sketch={sketches[3]}
                  size="small"
                  onClick={() => handleSketchClick(sketches[3])}
                />
              </div>

              {/* Right page fold shadow */}
              <div
                className="absolute top-0 left-0 w-12 h-full pointer-events-none"
                style={{
                  background: 'linear-gradient(to right, rgba(0,0,0,0.08), transparent)',
                }}
              />
            </motion.div>
          </div>

          {/* Page corners decoration */}
          <motion.div
            className="absolute bottom-8 left-8 text-[#8b7355]/50 text-sm font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Portfolio 2024
          </motion.div>

          <motion.div
            className="absolute bottom-8 right-8 text-[#8b7355]/50 text-sm font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            ArTami Studio
          </motion.div>
        </motion.div>
      </div>

      {/* Navigation arrows */}
      <motion.div
        className="fixed bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-6 z-30"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <motion.button
          className="w-12 h-12 flex items-center justify-center bg-[#4a3f35]/80 backdrop-blur-md rounded-full text-white disabled:opacity-30 disabled:cursor-not-allowed"
          onClick={prevPage}
          disabled={currentPage === 0}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronLeft className="w-6 h-6" />
        </motion.button>

        <div className="px-6 py-2 bg-[#4a3f35]/60 backdrop-blur-md rounded-full text-white/90 text-sm">
          Кликните на скетч для просмотра
        </div>

        <motion.button
          className="w-12 h-12 flex items-center justify-center bg-[#4a3f35]/80 backdrop-blur-md rounded-full text-white disabled:opacity-30 disabled:cursor-not-allowed"
          onClick={nextPage}
          disabled={currentPage >= Math.floor(sketches.length / 4)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronRight className="w-6 h-6" />
        </motion.button>
      </motion.div>
      </div>

      {/* Modal for full-screen sketch view */}
      <AnimatePresence>
        {selectedSketch && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSketch}
          >
            {/* Close button */}
            <motion.button
              className="absolute top-8 right-8 w-12 h-12 flex items-center justify-center bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-white/20 transition-all"
              onClick={closeSketch}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.95 }}
            >
              <X className="w-6 h-6" />
            </motion.button>

            {/* Full-screen sketch */}
            <motion.div
              className="relative max-w-6xl max-h-[90vh]"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Sketch placeholder */}
              <div className="relative bg-white rounded-xl overflow-hidden p-8">
                <SketchPlaceholder sketch={selectedSketch} fullscreen />
              </div>

              {/* Sketch info */}
              <motion.div
                className="absolute -bottom-28 left-0 right-0 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h2 className="text-3xl font-light text-white mb-2">
                  {selectedSketch.title}
                </h2>
                <p className="text-white/70 text-base mb-1">
                  {selectedSketch.description}
                </p>
                <p className="text-white/50 text-sm">
                  {selectedSketch.project} • {selectedSketch.year}
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Отрисовывает рамку скетча в макете раскрытой книги.
function SketchFrame({
  sketch,
  size,
  onClick,
}: {
  sketch: Sketch;
  size: 'small' | 'large';
  onClick: () => void;
}) {
  return (
    <motion.div
      className="relative cursor-pointer group"
      style={{
        height: size === 'large' ? '45%' : '30%',
      }}
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
    >
      {/* Frame shadow */}
      <div
        className="absolute inset-0 translate-x-2 translate-y-2 bg-black/10 rounded-sm"
        style={{
          filter: 'blur(8px)',
        }}
      />

      {/* Frame border */}
      <div className="relative w-full h-full bg-white rounded-sm p-3 shadow-xl border border-[#d4c4a8]">
        {/* Sketch image placeholder */}
        <div className="relative w-full h-full">
          <SketchPlaceholder sketch={sketch} />
        </div>
      </div>

      {/* Label */}
      <motion.div
        className="absolute -bottom-8 left-0 right-0 text-center"
        initial={{ opacity: 0.6 }}
        whileHover={{ opacity: 1 }}
      >
        <p className="text-[#8b7355] text-xs font-light tracking-wider">
          {sketch.title}
        </p>
      </motion.div>

      {/* Hover glow */}
      <motion.div
        className="absolute inset-0 rounded-sm opacity-0 group-hover:opacity-100 pointer-events-none"
        style={{
          boxShadow: '0 0 40px rgba(255,200,150,0.3)',
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}

// Показывает изображение скетча или временный плейсхолдер, если изображения нет.
function SketchPlaceholder({ sketch, fullscreen = false }: { sketch: Sketch; fullscreen?: boolean }) {
  if (sketch.image) {
    return (
      <img
        src={sketch.image}
        alt={sketch.title}
        className="w-full h-full object-cover"
      />
    );
  }

  // Placeholder with perspective grid
  return (
    <div
      className="relative w-full h-full bg-gradient-to-br from-[#f5f0e8] via-white to-[#e8dcc8] flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: sketch.type === 'sketch'
          ? `
            repeating-linear-gradient(0deg, transparent, transparent 20px, rgba(139,115,85,0.1) 20px, rgba(139,115,85,0.1) 21px),
            repeating-linear-gradient(90deg, transparent, transparent 20px, rgba(139,115,85,0.1) 20px, rgba(139,115,85,0.1) 21px)
          `
          : 'none',
      }}
    >
      {/* Perspective grid for sketch type */}
      {sketch.type === 'sketch' && (
        <svg
          className="absolute inset-0 w-full h-full opacity-20"
          viewBox="0 0 400 300"
          preserveAspectRatio="none"
        >
          {/* Perspective lines */}
          <line x1="50" y1="50" x2="200" y2="150" stroke="#8b7355" strokeWidth="1" />
          <line x1="350" y1="50" x2="200" y2="150" stroke="#8b7355" strokeWidth="1" />
          <line x1="50" y1="250" x2="200" y2="150" stroke="#8b7355" strokeWidth="1" />
          <line x1="350" y1="250" x2="200" y2="150" stroke="#8b7355" strokeWidth="1" />
          
          {/* Room outlines */}
          <rect x="100" y="100" width="200" height="100" fill="none" stroke="#8b7355" strokeWidth="1.5" />
          <rect x="150" y="130" width="100" height="40" fill="none" stroke="#8b7355" strokeWidth="1" />
        </svg>
      )}

      {/* Icon and text */}
      <div className="relative text-center text-[#8b7355]">
        {sketch.type === 'sketch' ? (
          <>
            <div className={fullscreen ? 'text-8xl mb-4' : 'text-4xl mb-2'}>✏️</div>
            {fullscreen && (
              <p className="text-lg font-light">Ручной скетч интерьера</p>
            )}
          </>
        ) : (
          <>
            <div className={fullscreen ? 'text-8xl mb-4' : 'text-4xl mb-2'}>🖼️</div>
            {fullscreen && (
              <p className="text-lg font-light">3D рендер интерьера</p>
            )}
          </>
        )}
      </div>

      {/* Vignette effect for renders */}
      {sketch.type === 'render' && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.15) 100%)',
          }}
        />
      )}
    </div>
  );
}
