import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  createEnterTransition,
  FAST_TRANSITION,
} from '../../lib/motion';
import { CircleIconButton } from './CircleIconButton';

export interface ArtworkLightboxItem {
  src: string;
  alt: string;
  caption?: string;
}

interface ArtworkLightboxProps {
  open: boolean;
  items: ArtworkLightboxItem[];
  currentIndex: number;
  onClose: () => void;
  onSelect?: (index: number) => void;
  title?: string;
  showCounter?: boolean;
  showThumbnails?: boolean;
  imageClassName?: string;
  frameClassName?: string;
  overlayClassName?: string;
}

function wrapIndex(index: number, total: number) {
  if (total === 0) {
    return 0;
  }

  return (index % total + total) % total;
}

export function ArtworkLightbox({
  open,
  items,
  currentIndex,
  onClose,
  onSelect,
  title,
  showCounter = true,
  showThumbnails = false,
  imageClassName = '',
  frameClassName = '',
  overlayClassName = '',
}: ArtworkLightboxProps) {
  const canNavigate = items.length > 1 && Boolean(onSelect);
  const safeIndex = wrapIndex(currentIndex, items.length);
  const currentItem = items[safeIndex];

  useEffect(() => {
    if (!open || items.length === 0) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }

      if (canNavigate && event.key === 'ArrowRight' && onSelect) {
        onSelect(wrapIndex(safeIndex + 1, items.length));
      }

      if (canNavigate && event.key === 'ArrowLeft' && onSelect) {
        onSelect(wrapIndex(safeIndex - 1, items.length));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [canNavigate, items.length, onClose, onSelect, open, safeIndex]);

  return (
    <AnimatePresence>
      {open && currentItem && (
        <motion.div
          className={`fixed inset-0 z-[80] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md sm:p-6 ${overlayClassName}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={FAST_TRANSITION}
          onClick={onClose}
        >
          {canNavigate && onSelect && (
            <CircleIconButton
              icon={<ChevronLeft className="h-6 w-6 text-white" />}
              label="Предыдущее изображение"
              className="absolute left-4 top-1/2 z-[90] -translate-y-1/2 border border-white/20 bg-black/45 text-white hover:bg-black/65"
              onClick={(event) => {
                event.stopPropagation();
                onSelect(wrapIndex(safeIndex - 1, items.length));
              }}
            />
          )}

          <div
            className={`relative flex w-full max-w-[min(94vw,72rem)] flex-col items-center gap-4 ${frameClassName}`}
            onClick={(event) => event.stopPropagation()}
          >
            <CircleIconButton
              icon={<X className="h-6 w-6 text-white" />}
              label="Закрыть"
              hoverRotate={90}
              className="absolute right-0 top-0 z-[90] border border-white/20 bg-black/45 text-white hover:bg-black/65"
              onClick={onClose}
            />

            <motion.img
              key={currentItem.src}
              src={currentItem.src}
              alt={currentItem.alt}
              decoding="async"
              className={`max-h-[82vh] max-w-full rounded-[1.2rem] object-contain shadow-[0_24px_80px_rgba(0,0,0,0.55)] ${imageClassName}`}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={createEnterTransition(0, 0.25)}
            />

            {(title || currentItem.caption) && (
              <div className="text-center text-white">
                {title && <p className="text-xl font-light sm:text-2xl">{title}</p>}
                {currentItem.caption && (
                  <p className="mt-2 text-sm uppercase tracking-[0.16em] text-white/65">
                    {currentItem.caption}
                  </p>
                )}
              </div>
            )}

            {showCounter && items.length > 1 && (
              <div className="text-sm tracking-[0.22em] text-white/75">
                {String(safeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </div>
            )}

            {showThumbnails && canNavigate && onSelect && (
              <div className="flex w-full max-w-[min(92vw,64rem)] gap-3 overflow-x-auto pb-2">
                {items.map((item, index) => (
                  <button
                    key={item.src}
                    type="button"
                    className={`relative h-20 min-w-20 overflow-hidden rounded-[0.8rem] border ${
                      index === safeIndex ? 'border-white/80' : 'border-white/20'
                    } bg-black/35 transition-colors`}
                    onClick={() => onSelect(index)}
                    aria-label={`Открыть ${item.alt}`}
                  >
                    <img src={item.src} alt={item.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.1)_0%,transparent_30%,rgba(0,0,0,0.35)_100%)]" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {canNavigate && onSelect && (
            <CircleIconButton
              icon={<ChevronRight className="h-6 w-6 text-white" />}
              label="Следующее изображение"
              className="absolute right-4 top-1/2 z-[90] -translate-y-1/2 border border-white/20 bg-black/45 text-white hover:bg-black/65"
              onClick={(event) => {
                event.stopPropagation();
                onSelect(wrapIndex(safeIndex + 1, items.length));
              }}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
