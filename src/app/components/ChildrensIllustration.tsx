import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { NavigationControls } from './NavigationControls';

const childImageModules = import.meta.glob('../../assets/children/*.{jpg,jpeg,png,JPG,JPEG,PNG}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const childImages = Object.entries(childImageModules)
  .sort(([left], [right]) => left.localeCompare(right))
  .map(([path, image]) => ({
    image,
    alt: path.split('/').pop() ?? 'Child illustration',
  }));

const childArtBlocks = [
  {
    id: 'child-01',
    label: '[CHILD ART 01]',
    title: 'Место для вашей иллюстрации',
    note: 'Замените на собственное изображение',
    top: '19%',
    left: '11%',
    rotate: '-9deg',
    depth: '10px',
  },
  {
    id: 'child-02',
    label: '[CRID 02]',
    title: 'Место для вашей иллюстрации',
    note: 'Подходит для вертикального кадра',
    top: '8%',
    left: '64%',
    rotate: '7deg',
    depth: '8px',
    small: true,
  },
  {
    id: 'child-03',
    label: '[CHILD ART 02]',
    title: 'Место для вашей иллюстрации',
    note: 'Главный акцент сцены',
    top: '31%',
    left: '54%',
    rotate: '4deg',
    depth: '11px',
  },
  {
    id: 'child-04',
    label: '[CHILD ART 03]',
    title: 'Место для вашей иллюстрации',
    note: 'Хорошо смотрится квадрат',
    top: '63%',
    left: '11%',
    rotate: '-5deg',
    depth: '10px',
  },
  {
    id: 'child-05',
    label: '[CHILD ART 03]',
    title: 'Место для вашей иллюстрации',
    note: 'Финальный блок серии',
    top: '66%',
    left: '69%',
    rotate: '6deg',
    depth: '9px',
    small: true,
  },
];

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
}: {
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
}) {
  const width = small ? '10rem' : '12.8rem';
  const height = small ? '9.7rem' : '12.2rem';

  return (
    <motion.div
      className="absolute hidden md:block"
      initial={{ opacity: 0, y: 28, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, ease: 'easeOut' }}
      whileHover={{ y: -8, rotateZ: Number.parseFloat(rotate) * 0.35 }}
      style={{ top, left, width, height }}
    >
      <div className="relative h-full w-full" style={{ perspective: '1400px' }}>
        <motion.div
          className="absolute inset-0"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 5.5 + Number.parseFloat(rotate) * 0.15, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformStyle: 'preserve-3d', transform: `rotateZ(${rotate}) rotateX(5deg) rotateY(${Number.parseFloat(rotate) * -0.45}deg)` }}
        >
          <div
            className="absolute inset-0 rounded-[1.65rem] border border-white/55 bg-[#fff5ea]"
            style={{
              boxShadow: '0 16px 35px rgba(186, 140, 120, 0.26), 0 2px 0 rgba(255,255,255,0.78) inset',
            }}
          />
          <div
            className="absolute inset-x-[3px] bottom-[-6px] top-[3px] rounded-[1.6rem] bg-[#e6c7ba]"
            style={{ transform: `translateZ(-${depth})` }}
          />
          <div
            className="absolute inset-x-[6px] bottom-[-11px] top-[7px] rounded-[1.55rem] bg-[#d6b1a6]"
            style={{ transform: `translateZ(-${Number.parseFloat(depth) + 4}px)` }}
          />
          <div className="absolute inset-[0.5rem] overflow-hidden rounded-[1.35rem] bg-[linear-gradient(180deg,#fffaf4_0%,#fff4eb_100%)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(255,255,255,0.95),transparent_38%),linear-gradient(145deg,rgba(255,255,255,0.55),transparent_42%,rgba(245,219,204,0.2)_72%)]" />
            <div className="absolute inset-[0.65rem] rounded-[1rem] border border-[#f0dbcf]/65 border-dashed" />
            <div className="absolute inset-[1.1rem] rounded-[0.9rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(255,248,240,0.82))]" />
            <div className="absolute left-[1.4rem] top-[1.35rem] right-[1.4rem] h-[52%] overflow-hidden rounded-[0.9rem] shadow-[inset_0_1px_0_rgba(255,255,255,0.88)]">
              {image ? (
                <>
                  <img
                    src={image}
                    alt={alt ?? label}
                    className="h-full w-full object-contain bg-[rgba(255,250,244,0.9)]"
                  />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_18%,rgba(255,255,255,0.42),transparent_34%),linear-gradient(180deg,transparent_0%,rgba(253,242,231,0.08)_100%)]" />
                </>
              ) : (
                <div className="h-full w-full bg-[radial-gradient(circle_at_30%_18%,rgba(255,255,255,0.95),rgba(255,255,255,0.35)_30%,transparent_56%),linear-gradient(180deg,rgba(255,243,234,0.96),rgba(253,242,231,0.82))]" />
              )}
            </div>
            <div className="absolute left-[1.4rem] top-[1.35rem] right-[1.4rem] h-[52%] rounded-[0.9rem] border border-[#edd2c1]/60" />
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
}: {
  label: string;
  title: string;
  note: string;
  image?: string;
  alt?: string;
}) {
  return (
    <motion.div
      className="relative rounded-[2rem] border border-white/45 bg-[#fff5ea]/85 p-4 shadow-[0_18px_35px_rgba(186,140,120,0.18)] backdrop-blur-sm"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="rounded-[1.5rem] border border-[#f0dbcf] bg-[linear-gradient(180deg,#fffaf4_0%,#fff4eb_100%)] p-3">
        <div className="relative aspect-square overflow-hidden rounded-[1.2rem] border border-dashed border-[#edd2c1] bg-white/75">
          {image ? (
            <>
              <img
                src={image}
                alt={alt ?? label}
                className="h-full w-full object-contain bg-[rgba(255,250,244,0.9)]"
              />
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

// Показывает раздел детской иллюстрации как мягкую 3D-сцену с блоками под пользовательские изображения.
export function ChildrensIllustration() {
  const navigate = useNavigate();
  const blocksWithImages = childArtBlocks.map((block, index) => ({
    ...block,
    image: childImages.length > 0 ? childImages[index % childImages.length].image : undefined,
    alt: childImages.length > 0 ? childImages[index % childImages.length].alt : undefined,
  }));

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f4d8ca]">
      <NavigationControls onBack={() => navigate('/')} onHome={() => navigate('/')} />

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

        <div className="relative mt-8 flex-1 md:mt-2 md:min-h-[48rem]">
          {blocksWithImages.map((block) => (
            <FloatingArtBlock key={block.id} {...block} />
          ))}

          <div className="grid grid-cols-1 gap-4 md:hidden">
            {blocksWithImages.map((block) => (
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
      </div>
    </div>
  );
}
