import { motion } from 'motion/react';
import { useState } from 'react';
import playImage from '../../assets/prints/play.jpg';
import dailyPlanner3 from '../../assets/prints/daily planner3.jpg';
import dailyPlanner4 from '../../assets/prints/daily planner4.jpg';
import dailyPlanner5 from '../../assets/prints/daily planner5.jpg';
import { createEnterTransition } from '../lib/motion';
import { ArtworkLightbox } from './common/ArtworkLightbox';
import { PortfolioPageNavigation } from './common/PortfolioPageNavigation';
import {
  SocialMediaDesktopLayout,
  SocialMediaMobileLayout,
} from './social-media/SocialMediaLayouts';
import {
  CYBER_PARTICLES,
  type SocialMediaArtwork,
} from './social-media/socialMediaData';

// Показывает раздел с гибридной подачей digital-контента и печатных материалов.
export function SocialMedia() {
  const [selectedArtwork, setSelectedArtwork] = useState<SocialMediaArtwork | null>(null);
  const mainArtwork = { src: playImage, alt: 'Главная работа Play' };
  const dailyPlannerPrints = [
    { src: dailyPlanner3, alt: 'Daily Planner 3' },
    { src: dailyPlanner4, alt: 'Daily Planner 4' },
    { src: dailyPlanner5, alt: 'Daily Planner 5' },
  ];

  return (
    <div className="relative w-screen min-h-screen md:h-screen overflow-y-auto md:overflow-hidden bg-gradient-to-r from-[#0a1628] via-[#2a2520] to-[#d4c4a8]">
      <PortfolioPageNavigation />

      <motion.div
        className="absolute left-1/2 top-16 z-20 w-full -translate-x-1/2 px-4 text-center md:top-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={createEnterTransition(0, 1)}
      >
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-light text-white tracking-wider">
          Социальные сети и принты
        </h1>
        <p className="text-white/60 text-xs sm:text-sm mt-2">
          Гибридные визии: цифровое и физическое искусство
        </p>
      </motion.div>

      <SocialMediaMobileLayout
        mainArtwork={mainArtwork}
        dailyPlannerPrints={dailyPlannerPrints}
        onOpen={setSelectedArtwork}
      />
      <SocialMediaDesktopLayout
        mainArtwork={mainArtwork}
        dailyPlannerPrints={dailyPlannerPrints}
        cyberParticles={CYBER_PARTICLES}
        onOpen={setSelectedArtwork}
      />

      <ArtworkLightbox
        open={selectedArtwork !== null}
        items={selectedArtwork ? [selectedArtwork] : []}
        currentIndex={0}
        onClose={() => setSelectedArtwork(null)}
        imageClassName="max-h-[94vh] max-w-[94vw] rounded-none shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
      />
    </div>
  );
}
