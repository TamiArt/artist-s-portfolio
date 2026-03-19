import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { NavigationControls } from './NavigationControls';
import playImage from '../../assets/prints/play.jpg';
import dailyPlanner3 from '../../assets/prints/daily planner3.jpg';
import dailyPlanner4 from '../../assets/prints/daily planner4.jpg';
import dailyPlanner5 from '../../assets/prints/daily planner5.jpg';

type SocialMediaArtwork = {
  src: string;
  alt: string;
};

// Показывает раздел с гибридной подачей digital-контента и печатных материалов.
export function SocialMedia() {
  const navigate = useNavigate();
  const [selectedArtwork, setSelectedArtwork] = useState<SocialMediaArtwork | null>(null);
  const mainArtwork = { src: playImage, alt: 'Главная работа Play' };
  const dailyPlannerPrints = [
    { src: dailyPlanner3, alt: 'Daily Planner 3' },
    { src: dailyPlanner4, alt: 'Daily Planner 4' },
    { src: dailyPlanner5, alt: 'Daily Planner 5' },
  ];

  return (
    <div className="relative w-screen min-h-screen md:h-screen overflow-y-auto md:overflow-hidden bg-gradient-to-r from-[#0a1628] via-[#2a2520] to-[#d4c4a8]">
      <NavigationControls onBack={() => navigate('/')} onHome={() => navigate('/')} />

      {/* Title */}
      <motion.div
        className="absolute top-16 md:top-12 left-1/2 -translate-x-1/2 text-center z-20 px-4 w-full"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-light text-white tracking-wider">
          Социальные сети и принты
        </h1>
        <p className="text-white/60 text-xs sm:text-sm mt-2">
          Гибридные визии: цифровое и физическое искусство
        </p>
      </motion.div>

      {/* Mobile layout */}
      <div className="md:hidden relative pt-36 pb-10 px-4 space-y-4">
        <div className="rounded-2xl border border-cyan-300/20 bg-[#0a1628]/70 backdrop-blur-md p-4">
          <h2 className="text-cyan-300 text-sm mb-2">Цифровое направление</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="aspect-square rounded-lg bg-gradient-to-br from-cyan-500/30 to-blue-600/30" />
            <div className="aspect-square rounded-lg bg-gradient-to-br from-blue-500/30 to-purple-600/30" />
          </div>
        </div>
        <div className="rounded-2xl border border-amber-200/20 bg-black/25 backdrop-blur-md p-4">
          <h2 className="text-amber-100 text-sm mb-2">Главная работа</h2>
          <button
            type="button"
            className="aspect-square w-full cursor-zoom-in rounded-lg overflow-hidden border-0 bg-white/10 p-0"
            onClick={() => setSelectedArtwork(mainArtwork)}
            aria-label={`Открыть ${mainArtwork.alt}`}
          >
            <img
              src={mainArtwork.src}
              alt={mainArtwork.alt}
              className="w-full h-full object-cover"
            />
          </button>
        </div>
        <div className="rounded-2xl border border-amber-900/20 bg-[#d4c4a8]/15 backdrop-blur-md p-4">
          <h2 className="text-amber-100 text-sm mb-2">Печать и постеры</h2>
          <div className="grid grid-cols-3 gap-3">
            {dailyPlannerPrints.map((artwork) => (
              <button
                key={artwork.src}
                type="button"
                className="aspect-[3/4] cursor-zoom-in rounded overflow-hidden border-0 bg-white/10 p-0"
                onClick={() => setSelectedArtwork(artwork)}
                aria-label={`Открыть ${artwork.alt}`}
              >
                <img
                  src={artwork.src}
                  alt={artwork.alt}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="hidden md:block">

      {/* LEFT SECTION - Digital/Cyber (Holographic Screens) */}
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-[35%] overflow-hidden"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2 }}
      >
        {/* Dark cyber background */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628] to-[#1a2838]" />
        
        {/* Neon lines */}
        <div className="absolute top-0 left-[10%] bottom-0 w-[2px] bg-gradient-to-b from-transparent via-cyan-400/50 to-transparent" />
        <div className="absolute top-0 left-[30%] bottom-0 w-[2px] bg-gradient-to-b from-transparent via-blue-400/30 to-transparent" />
        
        {/* Holographic screen 1 - Top */}
        <motion.div
          className="absolute top-[15%] left-[8%] w-[280px] h-[200px]"
          initial={{ opacity: 0, rotateY: -30 }}
          animate={{ opacity: 1, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          style={{ perspective: '1000px' }}
        >
          <div className="relative w-full h-full bg-gradient-to-br from-cyan-500/20 to-blue-600/20 backdrop-blur-md border border-cyan-400/30 rounded-lg shadow-2xl"
            style={{
              transform: 'rotateY(-15deg) rotateX(5deg)',
              transformStyle: 'preserve-3d',
              boxShadow: '0 0 40px rgba(0, 200, 255, 0.3), inset 0 0 20px rgba(0, 200, 255, 0.1)',
            }}
          >
            {/* Screen content placeholder - для вашего контента */}
            <div className="absolute inset-4 bg-[#0a1628]/80 rounded flex items-center justify-center">
              <div className="text-center">
                <div className="text-cyan-400 text-xs mb-2">DIGITAL VISION</div>
                <div className="w-full h-20 bg-gradient-to-br from-cyan-500/30 to-blue-500/30 rounded" />
              </div>
            </div>
            
            {/* Holographic glow */}
            <motion.div
              className="absolute inset-0 bg-cyan-400/10 rounded-lg"
              animate={{ opacity: [0.1, 0.3, 0.1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>

        {/* Holographic screen 2 - Middle */}
        <motion.div
          className="absolute top-[45%] left-[12%] w-[240px] h-[180px]"
          initial={{ opacity: 0, rotateY: -30 }}
          animate={{ opacity: 1, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          style={{ perspective: '1000px' }}
        >
          <div className="relative w-full h-full bg-gradient-to-br from-blue-500/20 to-purple-600/20 backdrop-blur-md border border-blue-400/30 rounded-lg shadow-2xl"
            style={{
              transform: 'rotateY(-20deg) rotateX(-5deg)',
              transformStyle: 'preserve-3d',
              boxShadow: '0 0 40px rgba(100, 100, 255, 0.3), inset 0 0 20px rgba(100, 100, 255, 0.1)',
            }}
          >
            {/* Screen content placeholder */}
            <div className="absolute inset-4 bg-[#0a1628]/80 rounded flex items-center justify-center">
              <div className="text-center">
                <div className="text-blue-400 text-xs mb-2">NEURAL NETWORK</div>
                <div className="w-full h-16 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded" />
              </div>
            </div>
            
            <motion.div
              className="absolute inset-0 bg-blue-400/10 rounded-lg"
              animate={{ opacity: [0.1, 0.3, 0.1] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            />
          </div>
        </motion.div>

        {/* Holographic screen 3 - Bottom */}
        <motion.div
          className="absolute bottom-[15%] left-[5%] w-[260px] h-[160px]"
          initial={{ opacity: 0, rotateY: -30 }}
          animate={{ opacity: 1, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          style={{ perspective: '1000px' }}
        >
          <div className="relative w-full h-full bg-gradient-to-br from-purple-500/20 to-pink-600/20 backdrop-blur-md border border-purple-400/30 rounded-lg shadow-2xl"
            style={{
              transform: 'rotateY(-10deg) rotateX(8deg)',
              transformStyle: 'preserve-3d',
              boxShadow: '0 0 40px rgba(200, 100, 255, 0.3), inset 0 0 20px rgba(200, 100, 255, 0.1)',
            }}
          >
            {/* Screen content placeholder */}
            <div className="absolute inset-4 bg-[#0a1628]/80 rounded flex items-center justify-center">
              <div className="text-center">
                <div className="text-purple-400 text-xs mb-2">AI GENERATED</div>
                <div className="w-full h-16 bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded" />
              </div>
            </div>
            
            <motion.div
              className="absolute inset-0 bg-purple-400/10 rounded-lg"
              animate={{ opacity: [0.1, 0.3, 0.1] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </div>
        </motion.div>

        {/* Cyber particles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </motion.div>

      {/* CENTER SECTION - Main Artwork Frame */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.4 }}
      >
        {/* Large frame with painting */}
        <div className="relative w-[420px] h-[420px]">
          {/* Frame border */}
          <div className="absolute inset-0 bg-gradient-to-br from-amber-200 via-amber-100 to-white rounded-sm p-6 shadow-2xl"
            style={{
              boxShadow: '0 30px 80px rgba(0,0,0,0.6), inset 0 0 30px rgba(255,255,255,0.2)',
            }}
          >
            {/* Inner frame */}
            <button
              type="button"
              className="relative h-full w-full cursor-zoom-in overflow-hidden rounded-sm border-0 bg-white p-0 shadow-inner"
              onClick={() => setSelectedArtwork(mainArtwork)}
              aria-label={`Открыть ${mainArtwork.alt}`}
            >
              <img
                src={mainArtwork.src}
                alt={mainArtwork.alt}
                className="w-full h-full object-cover"
              />
            </button>
          </div>

          {/* Label below frame */}
          <div className="absolute -bottom-12 left-0 right-0 text-center">
            <div className="inline-block px-6 py-2 bg-black/40 backdrop-blur-md rounded-lg border border-white/20">
              <div className="text-white text-sm font-light">AERIALIS HYBRID VISIONS</div>
            </div>
          </div>

          {/* Glow effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-amber-500/30 via-orange-500/20 to-pink-500/30 rounded-sm blur-3xl -z-10"
            animate={{
              opacity: [0.4, 0.7, 0.4],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      </motion.div>

      {/* RIGHT SECTION - Physical/Warm (Art Studio with Posters) */}
      <motion.div
        className="absolute right-0 top-0 bottom-0 w-[35%] overflow-hidden"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2 }}
      >
        {/* Warm studio background */}
        <div className="absolute inset-0 bg-gradient-to-l from-[#d4c4a8] to-[#b8a890]" />
        
        {/* Window light effect */}
        <motion.div
          className="absolute top-[10%] right-[15%] w-[180px] h-[250px] bg-gradient-to-br from-yellow-200/40 to-transparent rounded-lg blur-2xl"
          animate={{
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Poster 1 - Top Small */}
        <motion.div
          className="absolute top-[12%] right-[25%] w-[140px] h-[180px]"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <div className="relative w-full h-full bg-white rounded-sm shadow-xl p-3"
            style={{
              boxShadow: '5px 5px 20px rgba(0,0,0,0.2)',
            }}
          >
            <button
              type="button"
              className="h-full w-full cursor-zoom-in rounded-sm border-0 bg-transparent p-0"
              onClick={() => setSelectedArtwork(dailyPlannerPrints[0])}
              aria-label={`Открыть ${dailyPlannerPrints[0].alt}`}
            >
              <img
                src={dailyPlannerPrints[0].src}
                alt={dailyPlannerPrints[0].alt}
                className="w-full h-full rounded-sm object-cover"
              />
            </button>
            
            <div className="absolute bottom-2 left-2 right-2 text-center text-[8px] text-gray-600">
              DAILY PLANNER
            </div>
          </div>
        </motion.div>

        {/* Poster 2 - Large Middle */}
        <motion.div
          className="absolute top-[25%] right-[8%] w-[220px] h-[280px]"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <div className="relative w-full h-full bg-white rounded-sm shadow-xl p-4"
            style={{
              boxShadow: '8px 8px 30px rgba(0,0,0,0.25)',
            }}
          >
            <button
              type="button"
              className="h-full w-full cursor-zoom-in rounded-sm border-0 bg-transparent p-0"
              onClick={() => setSelectedArtwork(dailyPlannerPrints[1])}
              aria-label={`Открыть ${dailyPlannerPrints[1].alt}`}
            >
              <img
                src={dailyPlannerPrints[1].src}
                alt={dailyPlannerPrints[1].alt}
                className="w-full h-full rounded-sm object-cover"
              />
            </button>
            
            <div className="absolute bottom-3 left-3 right-3 text-center text-xs text-gray-600">
              DAILY PLANNER
            </div>
          </div>
        </motion.div>

        {/* Poster 3 - Bottom Right */}
        <motion.div
          className="absolute bottom-[18%] right-[28%] w-[160px] h-[200px]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <div className="relative w-full h-full bg-white rounded-sm shadow-xl p-3"
            style={{
              boxShadow: '5px 5px 20px rgba(0,0,0,0.2)',
              transform: 'rotate(-2deg)',
            }}
          >
            <button
              type="button"
              className="h-full w-full cursor-zoom-in rounded-sm border-0 bg-transparent p-0"
              onClick={() => setSelectedArtwork(dailyPlannerPrints[2])}
              aria-label={`Открыть ${dailyPlannerPrints[2].alt}`}
            >
              <img
                src={dailyPlannerPrints[2].src}
                alt={dailyPlannerPrints[2].alt}
                className="w-full h-full rounded-sm object-cover"
              />
            </button>
            
            <div className="absolute bottom-2 left-2 right-2 text-center text-[8px] text-gray-600">
              DAILY PLANNER
            </div>
          </div>
        </motion.div>

        {/* Wooden texture overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-[15%] bg-gradient-to-t from-[#8b7355]/40 to-transparent" />
      </motion.div>

      {/* Floor reflection/shadow */}
      <div className="absolute bottom-0 left-0 right-0 h-[20%] bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />

      {/* Bottom stats */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-12 z-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.4 }}
      >
        <div className="text-center">
          <div className="text-2xl font-light text-white mb-1">Цифровое</div>
          <div className="text-white/40 text-xs">Instagram • TikTok</div>
        </div>
        <div className="w-px bg-white/20" />
        <div className="text-center">
          <div className="text-2xl font-light text-white mb-1">Гибрид</div>
          <div className="text-white/40 text-xs">AI + Искусство</div>
        </div>
        <div className="w-px bg-white/20" />
        <div className="text-center">
          <div className="text-2xl font-light text-white mb-1">Физическое</div>
          <div className="text-white/40 text-xs">Постеры • Принты</div>
        </div>
      </motion.div>
      </div>

      <AnimatePresence>
        {selectedArtwork && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedArtwork(null)}
          >
            <button
              type="button"
              className="absolute right-4 top-4 z-[90] flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/50 text-[2rem] leading-none text-white transition hover:bg-black/70"
              onClick={() => setSelectedArtwork(null)}
              aria-label="Закрыть"
            >
              ×
            </button>
            <motion.img
              src={selectedArtwork.src}
              alt={selectedArtwork.alt}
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
