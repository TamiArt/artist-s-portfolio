import { motion } from 'motion/react';
import { CHILD_ART_BLOCKS, CHILD_IMAGES } from './childrens-illustration/childrensIllustrationData';
import { ChildIllustrationBlocks } from './childrens-illustration/ChildIllustrationBlocks';
import { PortfolioPageNavigation } from './common/PortfolioPageNavigation';

// Показывает раздел детской иллюстрации как мягкую 3D-сцену с блоками под пользовательские изображения.
export function ChildrensIllustration() {
  const blocksWithImages = CHILD_ART_BLOCKS.map((block, index) => ({
    ...block,
    image: CHILD_IMAGES.length > 0 ? CHILD_IMAGES[index % CHILD_IMAGES.length].image : undefined,
    alt: CHILD_IMAGES.length > 0 ? CHILD_IMAGES[index % CHILD_IMAGES.length].alt : undefined,
  }));

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f4d8ca]">
      <PortfolioPageNavigation variant="paper" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_52%,rgba(255,255,255,0.7),transparent_18%),linear-gradient(180deg,#f4d8ca_0%,#efcfbf_100%)]" />
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-[-8%] top-[8%] h-[44rem] w-[26rem] rounded-full bg-[#e9b7ae] blur-[2px]" />
        <div className="absolute left-[2%] top-[14%] h-[30rem] w-[11rem] rounded-full border-[1.6rem] border-[#df9f93]/70 opacity-75" />
        <div className="absolute right-[-10%] top-[2%] h-[19rem] w-[19rem] rounded-full bg-[#d8e6f8] opacity-85" />
        <div className="absolute right-[-3%] top-[8%] h-[15rem] w-[15rem] rounded-full bg-[#f1bfd0] opacity-85" />
        <div className="absolute left-[8%] top-[68%] h-[14rem] w-[14rem] rounded-full bg-[#f0b8bf] opacity-65 blur-[1px]" />
        <div className="absolute left-[20%] top-[74%] h-[8rem] w-[8rem] rounded-full bg-[#d4e0ef]" />
        <div className="absolute left-[33%] top-[77%] h-[6rem] w-[6rem] rounded-full bg-[#f2c56d]" />
        <div className="absolute right-[18%] top-[63%] h-[16rem] w-[16rem] rounded-full bg-[#c8d9ee] opacity-85" />
        <div className="absolute right-[5%] top-[28%] h-[36rem] w-[12rem] rounded-full bg-[#efd3a8] opacity-75" />
        <div className="absolute bottom-[-2%] left-[26%] h-[9rem] w-[48%] rounded-full bg-[#f4dfc7]" />
        <div className="absolute bottom-[5%] left-[31%] h-[4.2rem] w-[38%] rounded-full bg-[#f8e8d2] shadow-[0_12px_24px_rgba(225,181,154,0.28)]" />
        <div className="absolute bottom-[-1%] left-[-4%] h-[10rem] w-[13rem] rounded-full bg-[#b7cce7]" />
        <div className="absolute bottom-[-2%] right-[-3%] h-[12rem] w-[13rem] rounded-full bg-[#bed4ef]" />
        <div className="absolute bottom-[0.5%] right-[7%] h-[7rem] w-[11rem] rounded-full bg-[#d8b98e]" />
        <div className="absolute left-[66%] top-[31%] h-[0.9rem] w-[6rem] rounded-full bg-[#a8c8ee] rotate-[38deg]" />
        <div className="absolute left-[74%] top-[28%] h-[1.2rem] w-[1.2rem] rounded-full bg-[#f7fbff]" />
        <div className="absolute left-[77%] top-[28.6%] h-[0.35rem] w-[0.35rem] rounded-full bg-[#f2bf51]" />
        <div className="absolute left-[71%] top-[12%] h-[1.2rem] w-[1.2rem] bg-[#f1aa7d] [clip-path:polygon(50%_0%,61%_35%,100%_35%,69%_57%,79%_92%,50%_70%,21%_92%,31%_57%,0%_35%,39%_35%)]" />
        <div className="absolute left-[62%] top-[15%] h-[1rem] w-[1rem] bg-[#9bc1f0] [clip-path:polygon(50%_0%,61%_35%,100%_35%,69%_57%,79%_92%,50%_70%,21%_92%,31%_57%,0%_35%,39%_35%)]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[90rem] flex-col px-5 pb-8 pt-24 sm:px-8 md:px-12 md:pb-0 md:pt-8">
        <motion.div
          className="mx-auto max-w-2xl text-center md:pt-4"
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <h1 className="text-3xl font-light tracking-[0.08em] text-[#5f4a40] sm:text-4xl md:text-5xl">
            Детская иллюстрация
          </h1>
        </motion.div>

        <ChildIllustrationBlocks blocks={blocksWithImages} />
      </div>
    </div>
  );
}
