import { motion } from 'motion/react';
import { useState } from 'react';
import { createEnterTransition } from '../lib/motion';
import { GallerySection } from './ai-illustrations/GallerySection';
import { AI_IMAGES } from './ai-illustrations/aiIllustrationsData';
import { PortfolioPageNavigation } from './common/PortfolioPageNavigation';

const AI_PAGE_DESCRIPTION = 'Создаю иллюстрации с помощью искусственного интеллекта, чтобы ускорить путь от идеи до готового образа без компромиссов по качеству. Вы получаете выразительный результат заметно быстрее, а при необходимости я вручную дорабатываю композицию, цвет и детали под вашу задачу.';

export function AIIllustrations() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const isDetailOpen = selectedIndex !== null;

  return (
    <div className="relative h-[100dvh] overflow-hidden bg-[#f5f1ea] text-[#1e2436]">
      <PortfolioPageNavigation variant="paper" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(113,142,255,0.16),transparent_24%),radial-gradient(circle_at_82%_16%,rgba(243,109,87,0.12),transparent_22%),radial-gradient(circle_at_50%_72%,rgba(255,255,255,0.58),transparent_30%),linear-gradient(180deg,#faf7f2_0%,#f1ebe3_100%)]" />
      <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'linear-gradient(rgba(30,36,54,0.04) 1px, transparent 1px)', backgroundSize: '100% 8px' }} />
      <div className="absolute left-1/2 top-[16%] h-[20rem] w-[20rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.56)_0%,rgba(255,255,255,0.08)_48%,transparent_78%)] blur-2xl" />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-[92rem] min-h-0 flex-col px-4 pb-2.5 pt-[4.35rem] sm:px-5 sm:pb-3.5 sm:pt-[4.9rem] md:px-6 md:pt-7 lg:px-8">
        <motion.div
          initial={false}
          animate={isDetailOpen
            ? {
                opacity: 0,
                height: 0,
                marginBottom: 0,
                y: -10,
              }
            : {
                opacity: 1,
                height: 'auto',
                marginBottom: 0,
                y: 0,
              }}
          transition={{
            opacity: { duration: 0.16, ease: [0.4, 0, 0.2, 1] },
            height: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
            y: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
          }}
          className="overflow-hidden"
        >
          <div className="grid gap-1.5 pl-[4.25rem] sm:pl-[4.75rem] md:grid-cols-[minmax(0,0.76fr)_minmax(0,1fr)] md:items-start md:gap-4 md:pl-[4.85rem] lg:gap-6">
            <motion.h1
              className="max-w-[24rem] text-left text-[clamp(1.85rem,4.2vw,3.45rem)] font-semibold leading-[0.94] tracking-[-0.06em] text-[#1c2340]"
              initial={{ opacity: 0, y: -24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={createEnterTransition(0, 0.85)}
            >
              AI иллюстрации
            </motion.h1>

            <motion.p
              className="max-w-[38rem] text-left text-[0.82rem] leading-[1.56] text-[#55607a] sm:text-[0.88rem] md:pt-1 lg:text-[0.92rem]"
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={createEnterTransition(0.08, 0.85)}
            >
              {AI_PAGE_DESCRIPTION}
            </motion.p>
          </div>
        </motion.div>

        <GallerySection
          items={AI_IMAGES}
          activeIndex={activeIndex}
          selectedIndex={selectedIndex}
          onActiveIndexChange={setActiveIndex}
          onSelectedIndexChange={setSelectedIndex}
        />
      </div>
    </div>
  );
}
