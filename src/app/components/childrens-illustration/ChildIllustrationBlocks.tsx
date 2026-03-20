import { motion } from 'motion/react';
import {
  createEnterTransition,
  createLoopTransition,
} from '../../lib/motion';

export interface ChildIllustrationBlock {
  id: string;
  label: string;
  title: string;
  note: string;
  image?: string;
  alt?: string;
  top: string;
  left: string;
  rotate: string;
  depth: string;
  small?: boolean;
}

function FloatingArtBlock({
  label,
  title,
  note,
  image,
  alt,
  top,
  left,
  rotate,
  depth,
  small,
}: Omit<ChildIllustrationBlock, 'id'>) {
  const width = small ? '10rem' : '12.8rem';
  const height = small ? '9.7rem' : '12.2rem';

  return (
    <motion.div
      className="absolute hidden md:block"
      initial={{ opacity: 0, y: 28, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={createEnterTransition(0, 0.9)}
      whileHover={{ y: -8, rotateZ: Number.parseFloat(rotate) * 0.35 }}
      style={{ top, left, width, height }}
    >
      <div className="relative h-full w-full" style={{ perspective: '1400px' }}>
        <motion.div
          className="absolute inset-0"
          animate={{ y: [0, -8, 0] }}
          transition={createLoopTransition(5.5 + Number.parseFloat(rotate) * 0.15)}
          style={{ transformStyle: 'preserve-3d', transform: `rotateZ(${rotate}) rotateX(5deg) rotateY(${Number.parseFloat(rotate) * -0.45}deg)` }}
        >
          <div
            className="absolute inset-0 rounded-[1.65rem] border border-white/55 bg-[#fff5ea]"
            style={{
              boxShadow: '0 16px 35px rgba(186, 140, 120, 0.26), 0 2px 0 rgba(255,255,255,0.78) inset',
            }}
          />
          <div className="absolute inset-x-[3px] bottom-[-6px] top-[3px] rounded-[1.6rem] bg-[#e6c7ba]" style={{ transform: `translateZ(-${depth})` }} />
          <div
            className="absolute inset-x-[6px] bottom-[-11px] top-[7px] rounded-[1.55rem] bg-[#d6b1a6]"
            style={{ transform: `translateZ(-${Number.parseFloat(depth) + 4}px)` }}
          />
          <div className="absolute inset-[0.5rem] overflow-hidden rounded-[1.35rem] bg-[linear-gradient(180deg,#fffaf4_0%,#fff4eb_100%)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(255,255,255,0.95),transparent_38%),linear-gradient(145deg,rgba(255,255,255,0.55),transparent_42%,rgba(245,219,204,0.2)_72%)]" />
            <div className="absolute inset-[0.65rem] rounded-[1rem] border border-[#f0dbcf]/65 border-dashed" />
            <div className="absolute inset-[1.1rem] rounded-[0.9rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(255,248,240,0.82))]" />
            <div className="absolute left-[1.4rem] right-[1.4rem] top-[1.35rem] h-[52%] overflow-hidden rounded-[0.9rem] shadow-[inset_0_1px_0_rgba(255,255,255,0.88)]">
              {image ? (
                <>
                  <img src={image} alt={alt ?? label} loading="lazy" decoding="async" className="h-full w-full bg-[rgba(255,250,244,0.9)] object-contain" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_18%,rgba(255,255,255,0.42),transparent_34%),linear-gradient(180deg,transparent_0%,rgba(253,242,231,0.08)_100%)]" />
                </>
              ) : (
                <div className="h-full w-full bg-[radial-gradient(circle_at_30%_18%,rgba(255,255,255,0.95),rgba(255,255,255,0.35)_30%,transparent_56%),linear-gradient(180deg,rgba(255,243,234,0.96),rgba(253,242,231,0.82))]" />
              )}
            </div>
            <div className="absolute left-[1.4rem] right-[1.4rem] top-[1.35rem] h-[52%] rounded-[0.9rem] border border-[#edd2c1]/60" />
            <div className="absolute left-[1.3rem] right-[1.3rem] top-[67%] text-[0.68rem] leading-4 text-[#8f7768] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <p>{title}</p>
              <p>{note}</p>
            </div>
          </div>
          <div className="absolute inset-x-[8%] top-[5%] h-[38%] rounded-[1.8rem] bg-[radial-gradient(circle_at_20%_22%,rgba(255,255,255,0.75),transparent_38%)] blur-xl" />
        </motion.div>
        <div className="absolute bottom-[-2rem] left-[16%] h-[1.6rem] w-[68%] rounded-full bg-[rgba(185,141,118,0.26)] blur-xl" />
      </div>
    </motion.div>
  );
}

function MobileArtBlock({
  label,
  title,
  note,
  image,
  alt,
}: Omit<ChildIllustrationBlock, 'id' | 'top' | 'left' | 'rotate' | 'depth' | 'small'>) {
  return (
    <motion.div
      className="relative rounded-[2rem] border border-white/45 bg-[#fff5ea]/85 p-4 shadow-[0_18px_35px_rgba(186,140,120,0.18)] backdrop-blur-sm"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={createEnterTransition(0, 0.8)}
    >
      <div className="rounded-[1.5rem] border border-[#f0dbcf] bg-[linear-gradient(180deg,#fffaf4_0%,#fff4eb_100%)] p-3">
        <div className="relative aspect-square overflow-hidden rounded-[1.2rem] border border-dashed border-[#edd2c1] bg-white/75">
          {image ? (
            <>
              <img src={image} alt={alt ?? label} loading="lazy" decoding="async" className="h-full w-full bg-[rgba(255,250,244,0.9)] object-contain" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.4),transparent_36%),linear-gradient(180deg,transparent_0%,rgba(255,248,240,0.08)_100%)]" />
            </>
          ) : (
            <div className="absolute inset-[0.7rem] rounded-[0.9rem] bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.92),transparent_36%),linear-gradient(180deg,rgba(255,255,255,0.96),rgba(255,248,240,0.88))]" />
          )}
        </div>
        <p className="mt-4 text-sm text-[#5a463d]">{title}</p>
        <p className="mt-1 text-xs text-[#8f7768]">{note}</p>
      </div>
    </motion.div>
  );
}

export function ChildIllustrationBlocks({ blocks }: { blocks: ChildIllustrationBlock[] }) {
  return (
    <div className="relative mt-8 flex-1 md:mt-2 md:min-h-[48rem]">
      {blocks.map((block) => (
        <FloatingArtBlock key={block.id} {...block} />
      ))}

      <div className="grid grid-cols-1 gap-4 md:hidden">
        {blocks.map((block) => (
          <MobileArtBlock
            key={block.id}
            label={block.label}
            title={block.title}
            note={block.note}
            image={block.image}
            alt={block.alt}
          />
        ))}
      </div>
    </div>
  );
}
