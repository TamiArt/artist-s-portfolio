import { motion } from 'motion/react';
import { createEnterTransition } from '../../lib/motion';
import {
  type CyberParticle,
  type SocialMediaArtwork,
  SOCIAL_MEDIA_STATS,
} from './socialMediaData';

interface SocialMediaMobileLayoutProps {
  mainArtwork: SocialMediaArtwork;
  dailyPlannerPrints: SocialMediaArtwork[];
  onOpen: (artwork: SocialMediaArtwork) => void;
}

export function SocialMediaMobileLayout({
  mainArtwork,
  dailyPlannerPrints,
  onOpen,
}: SocialMediaMobileLayoutProps) {
  return (
    <div className="relative space-y-4 px-4 pb-10 pt-36 md:hidden">
      <div className="rounded-2xl border border-cyan-300/20 bg-[#0a1628]/70 p-4 backdrop-blur-md">
        <h2 className="mb-2 text-sm text-cyan-300">Цифровое направление</h2>
        <div className="grid grid-cols-2 gap-3">
          <div className="aspect-square rounded-lg bg-gradient-to-br from-cyan-500/30 to-blue-600/30" />
          <div className="aspect-square rounded-lg bg-gradient-to-br from-blue-500/30 to-purple-600/30" />
        </div>
      </div>

      <div className="rounded-2xl border border-amber-200/20 bg-black/25 p-4 backdrop-blur-md">
        <h2 className="mb-2 text-sm text-amber-100">Главная работа</h2>
        <button
          type="button"
          className="aspect-square w-full cursor-zoom-in overflow-hidden rounded-lg border-0 bg-white/10 p-0"
          onClick={() => onOpen(mainArtwork)}
          aria-label={`Открыть ${mainArtwork.alt}`}
        >
          <img src={mainArtwork.src} alt={mainArtwork.alt} loading="eager" decoding="async" className="h-full w-full object-cover" />
        </button>
      </div>

      <div className="rounded-2xl border border-amber-900/20 bg-[#d4c4a8]/15 p-4 backdrop-blur-md">
        <h2 className="mb-2 text-sm text-amber-100">Печать и постеры</h2>
        <div className="grid grid-cols-3 gap-3">
          {dailyPlannerPrints.map((artwork) => (
            <button
              key={artwork.src}
              type="button"
              className="aspect-[3/4] cursor-zoom-in overflow-hidden rounded border-0 bg-white/10 p-0"
              onClick={() => onOpen(artwork)}
              aria-label={`Открыть ${artwork.alt}`}
            >
              <img src={artwork.src} alt={artwork.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function DesktopPoster({
  artwork,
  className,
  delay,
  label,
  onOpen,
  frameClassName,
}: {
  artwork: SocialMediaArtwork;
  className: string;
  delay: number;
  label: string;
  onOpen: (artwork: SocialMediaArtwork) => void;
  frameClassName: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: label === 'top' ? -20 : 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={createEnterTransition(delay, 1)}
    >
      <div className={frameClassName}>
        <button
          type="button"
          className="h-full w-full cursor-zoom-in rounded-sm border-0 bg-transparent p-0"
          onClick={() => onOpen(artwork)}
          aria-label={`Открыть ${artwork.alt}`}
        >
          <img src={artwork.src} alt={artwork.alt} loading="lazy" decoding="async" className="h-full w-full rounded-sm object-cover" />
        </button>

        <div className="absolute bottom-2 left-2 right-2 text-center text-[8px] text-gray-600">
          DAILY PLANNER
        </div>
      </div>
    </motion.div>
  );
}

interface SocialMediaDesktopLayoutProps {
  mainArtwork: SocialMediaArtwork;
  dailyPlannerPrints: SocialMediaArtwork[];
  cyberParticles: CyberParticle[];
  onOpen: (artwork: SocialMediaArtwork) => void;
}

export function SocialMediaDesktopLayout({
  mainArtwork,
  dailyPlannerPrints,
  cyberParticles,
  onOpen,
}: SocialMediaDesktopLayoutProps) {
  return (
    <div className="hidden md:block">
      <motion.div
        className="absolute bottom-0 left-0 top-0 w-[35%] overflow-hidden"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={createEnterTransition(0, 1.2)}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628] to-[#1a2838]" />
        <div className="absolute bottom-0 left-[10%] top-0 w-[2px] bg-gradient-to-b from-transparent via-cyan-400/50 to-transparent" />
        <div className="absolute bottom-0 left-[30%] top-0 w-[2px] bg-gradient-to-b from-transparent via-blue-400/30 to-transparent" />

        {[
          {
            title: 'DIGITAL VISION',
            className: 'absolute left-[8%] top-[15%] h-[200px] w-[280px]',
            transform: 'rotateY(-15deg) rotateX(5deg)',
            border: 'border-cyan-400/30',
            background: 'from-cyan-500/20 to-blue-600/20',
            glow: '0 0 40px rgba(0, 200, 255, 0.3), inset 0 0 20px rgba(0, 200, 255, 0.1)',
            inner: 'from-cyan-500/30 to-blue-500/30',
            text: 'text-cyan-400',
            glowTint: 'bg-cyan-400/10',
            delay: 0.3,
            pulse: 2,
          },
          {
            title: 'NEURAL NETWORK',
            className: 'absolute left-[12%] top-[45%] h-[180px] w-[240px]',
            transform: 'rotateY(-20deg) rotateX(-5deg)',
            border: 'border-blue-400/30',
            background: 'from-blue-500/20 to-purple-600/20',
            glow: '0 0 40px rgba(100, 100, 255, 0.3), inset 0 0 20px rgba(100, 100, 255, 0.1)',
            inner: 'from-blue-500/30 to-purple-500/30',
            text: 'text-blue-400',
            glowTint: 'bg-blue-400/10',
            delay: 0.5,
            pulse: 2.5,
          },
          {
            title: 'AI GENERATED',
            className: 'absolute bottom-[15%] left-[5%] h-[160px] w-[260px]',
            transform: 'rotateY(-10deg) rotateX(8deg)',
            border: 'border-purple-400/30',
            background: 'from-purple-500/20 to-pink-600/20',
            glow: '0 0 40px rgba(200, 100, 255, 0.3), inset 0 0 20px rgba(200, 100, 255, 0.1)',
            inner: 'from-purple-500/30 to-pink-500/30',
            text: 'text-purple-400',
            glowTint: 'bg-purple-400/10',
            delay: 0.7,
            pulse: 3,
          },
        ].map((screen) => (
          <motion.div
            key={screen.title}
            className={screen.className}
            initial={{ opacity: 0, rotateY: -30 }}
            animate={{ opacity: 1, rotateY: 0 }}
            transition={createEnterTransition(screen.delay, 1)}
            style={{ perspective: '1000px' }}
          >
            <div
              className={`relative h-full w-full rounded-lg border bg-gradient-to-br backdrop-blur-md shadow-2xl ${screen.border} ${screen.background}`}
              style={{
                transform: screen.transform,
                transformStyle: 'preserve-3d',
                boxShadow: screen.glow,
              }}
            >
              <div className="absolute inset-4 flex items-center justify-center rounded bg-[#0a1628]/80">
                <div className="text-center">
                  <div className={`mb-2 text-xs ${screen.text}`}>{screen.title}</div>
                  <div className={`w-full rounded bg-gradient-to-br ${screen.inner} ${screen.title === 'DIGITAL VISION' ? 'h-20' : 'h-16'}`} />
                </div>
              </div>

              <div className={`absolute inset-0 rounded-lg opacity-20 ${screen.glowTint}`} />
            </div>
          </motion.div>
        ))}

        {cyberParticles.map((particle) => (
          <div
            key={particle.id}
            className="absolute h-1 w-1 rounded-full bg-cyan-400/80"
            style={{ left: particle.left, top: particle.top }}
          />
        ))}
      </motion.div>

      <motion.div
        className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={createEnterTransition(0.4, 1.2)}
      >
        <div className="relative h-[420px] w-[420px]">
          <div
            className="absolute inset-0 rounded-sm bg-gradient-to-br from-amber-200 via-amber-100 to-white p-6 shadow-2xl"
            style={{ boxShadow: '0 30px 80px rgba(0,0,0,0.6), inset 0 0 30px rgba(255,255,255,0.2)' }}
          >
            <button
              type="button"
              className="relative h-full w-full cursor-zoom-in overflow-hidden rounded-sm border-0 bg-white p-0 shadow-inner"
              onClick={() => onOpen(mainArtwork)}
              aria-label={`Открыть ${mainArtwork.alt}`}
            >
              <img src={mainArtwork.src} alt={mainArtwork.alt} loading="eager" decoding="async" className="h-full w-full object-cover" />
            </button>
          </div>

          <div className="absolute -bottom-12 left-0 right-0 text-center">
            <div className="inline-block rounded-lg border border-white/20 bg-black/40 px-6 py-2 backdrop-blur-md">
              <div className="text-sm font-light text-white">AERIALIS HYBRID VISIONS</div>
            </div>
          </div>

        <div className="absolute inset-0 -z-10 rounded-sm bg-gradient-to-br from-amber-500/24 via-orange-500/16 to-pink-500/24 blur-3xl" />
      </div>
      </motion.div>

      <motion.div
        className="absolute bottom-0 right-0 top-0 w-[35%] overflow-hidden"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={createEnterTransition(0, 1.2)}
      >
        <div className="absolute inset-0 bg-gradient-to-l from-[#d4c4a8] to-[#b8a890]" />

        <div className="absolute right-[15%] top-[10%] h-[250px] w-[180px] rounded-lg bg-gradient-to-br from-yellow-200/30 to-transparent blur-2xl" />

        <DesktopPoster
          artwork={dailyPlannerPrints[0]}
          className="absolute right-[25%] top-[12%] h-[180px] w-[140px]"
          delay={0.6}
          label="top"
          onOpen={onOpen}
          frameClassName="relative h-full w-full rounded-sm bg-white p-3 shadow-xl"
        />
        <DesktopPoster
          artwork={dailyPlannerPrints[1]}
          className="absolute right-[8%] top-[25%] h-[280px] w-[220px]"
          delay={0.8}
          label="middle"
          onOpen={onOpen}
          frameClassName="relative h-full w-full rounded-sm bg-white p-4 shadow-xl"
        />

        <motion.div
          className="absolute bottom-[18%] right-[28%] h-[200px] w-[160px]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={createEnterTransition(1, 1)}
        >
          <div
            className="relative h-full w-full rounded-sm bg-white p-3 shadow-xl"
            style={{ boxShadow: '5px 5px 20px rgba(0,0,0,0.2)', transform: 'rotate(-2deg)' }}
          >
            <button
              type="button"
              className="h-full w-full cursor-zoom-in rounded-sm border-0 bg-transparent p-0"
              onClick={() => onOpen(dailyPlannerPrints[2])}
              aria-label={`Открыть ${dailyPlannerPrints[2].alt}`}
            >
              <img src={dailyPlannerPrints[2].src} alt={dailyPlannerPrints[2].alt} loading="lazy" decoding="async" className="h-full w-full rounded-sm object-cover" />
            </button>

            <div className="absolute bottom-2 left-2 right-2 text-center text-[8px] text-gray-600">
              DAILY PLANNER
            </div>
          </div>
        </motion.div>

        <div className="absolute bottom-0 left-0 right-0 h-[15%] bg-gradient-to-t from-[#8b7355]/40 to-transparent" />
      </motion.div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[20%] bg-gradient-to-t from-black/30 to-transparent" />

      <motion.div
        className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={createEnterTransition(1.4, 1)}
      >
        {SOCIAL_MEDIA_STATS.map((stat, index) => (
          <div key={stat.title} className="flex items-center gap-12">
            <div className="text-center">
              <div className="mb-1 text-2xl font-light text-white">{stat.title}</div>
              <div className="text-xs text-white/40">{stat.subtitle}</div>
            </div>
            {index < SOCIAL_MEDIA_STATS.length - 1 && <div className="w-px bg-white/20" />}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
