import { motion } from 'motion/react';
import { createEnterTransition } from '../../lib/motion';
import type { MZhFrame } from './mzhData';

export function MZhArtworkPlane({
  frame,
  onOpen,
}: {
  frame: MZhFrame;
  onOpen: (image: string) => void;
}) {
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
      transition={createEnterTransition(0, 0.6)}
      onClick={() => onOpen(frame.image)}
      aria-label="Открыть картину"
    >
      <img
        src={frame.image}
        alt=""
        loading="lazy"
        decoding="async"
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
