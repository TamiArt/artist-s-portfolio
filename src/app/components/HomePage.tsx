import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import bgImage from '../../assets/bg.png';
import { usePageTransitionNavigation } from '../hooks/usePageTransitionNavigation';
import { createEnterTransition } from '../lib/motion';
import { DashboardMenuList } from './home/DashboardMenuList';
import { HomeDashboardOrbit } from './home/HomeDashboardOrbit';
import { DASHBOARD_TEXT_STYLE, DASHBOARD_TOP_LINKS } from './home/homePageData';

function DashboardLinkButton({
  label,
  onClick,
  mobile = false,
  delay = 0,
}: {
  label: string;
  onClick: () => void;
  mobile?: boolean;
  delay?: number;
}) {
  const className = mobile
    ? 'min-w-0 cursor-pointer whitespace-nowrap rounded-full px-2 py-1 text-left text-[0.75rem] text-white transition-all duration-300 hover:bg-white/10 hover:text-white hover:shadow-[0_0_16px_rgba(255,255,255,0.16)] sm:text-sm'
    : 'cursor-pointer rounded-full px-3 py-1.5 transition-all duration-300 hover:bg-white/10 hover:text-white hover:shadow-[0_0_18px_rgba(255,255,255,0.18)]';

  const content = (
    <button onClick={onClick} className={className}>
      {label}
    </button>
  );

  if (!mobile) {
    return content;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={createEnterTransition(delay, 1.2)}
    >
      {content}
    </motion.div>
  );
}

// Отображает главную страницу с орбитальной навигацией по разделам портфолио.
export function HomePage() {
  const navigate = usePageTransitionNavigation();
  const [isMobileOrbit, setIsMobileOrbit] = useState(false);

  useEffect(() => {
    const syncViewport = () => {
      setIsMobileOrbit(window.innerWidth < 768);
    };

    syncViewport();
    window.addEventListener('resize', syncViewport);

    return () => {
      window.removeEventListener('resize', syncViewport);
    };
  }, []);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#1a1410]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImage})` }}
      />

      <div className="absolute bottom-0 left-0 top-0 w-1/3 bg-gradient-to-r from-orange-600/20 via-orange-500/10 to-transparent blur-3xl" />

      <div
        className="absolute left-0 right-0 top-0 z-20 hidden items-center justify-between px-12 py-6 md:flex"
        style={DASHBOARD_TEXT_STYLE}
      >
        <div className="flex gap-8 text-sm text-white">
          {DASHBOARD_TOP_LINKS.map((link) => (
            <DashboardLinkButton
              key={link.path}
              label={link.label}
              onClick={() => navigate(link.path)}
            />
          ))}
        </div>

        <motion.h1
          className="absolute left-1/2 -translate-x-1/2 text-2xl font-light tracking-wider text-white"
          style={DASHBOARD_TEXT_STYLE}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={createEnterTransition(0, 1.5)}
        />
      </div>

      <div
        className="absolute left-0 right-0 top-0 z-20 flex flex-wrap items-center justify-start gap-2 px-3 py-4 sm:px-4 md:hidden"
        style={DASHBOARD_TEXT_STYLE}
      >
        {DASHBOARD_TOP_LINKS.map((link, index) => (
          <DashboardLinkButton
            key={link.path}
            label={link.label}
            mobile
            delay={0.15 * index}
            onClick={() => navigate(link.path)}
          />
        ))}
      </div>

      {isMobileOrbit && (
        <DashboardMenuList
          className="absolute left-3 top-[8.8rem] z-20 flex w-[45vw] min-w-[10.1rem] max-w-[12.75rem] flex-col items-start gap-2.5 min-[380px]:top-[9.8rem] min-[380px]:w-[44vw] sm:left-4 md:hidden"
          itemEnterX={-18}
          compact
          onItemClick={(path) => navigate(path)}
        />
      )}

      {!isMobileOrbit && (
        <DashboardMenuList
          className="absolute left-3 top-[8.8rem] z-20 hidden w-[12.75rem] flex-col items-start gap-2.5 md:flex lg:left-4 lg:top-[9.6rem] xl:left-5"
          itemEnterX={-18}
          compact
          onItemClick={(path) => navigate(path)}
        />
      )}

      {!isMobileOrbit && <HomeDashboardOrbit />}

      <motion.div
        className="absolute bottom-4 right-4 z-10 hidden max-w-[92vw] sm:bottom-6 sm:right-6 sm:max-w-md md:block md:bottom-12 md:right-12 md:max-w-sm"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={createEnterTransition(0.5, 1.5)}
      >
        <div className="px-5 py-5 text-right md:px-6 md:py-6" style={DASHBOARD_TEXT_STYLE}>
          <h2 className="mb-3 text-xl font-light text-white md:mb-4 md:text-2xl">
            Манифесто
          </h2>
          <p className="mb-4 text-xs leading-relaxed text-white sm:text-sm md:mb-6">
            Я создаю искусство, где человек и алгоритм не соперники.
            Мои работы это тактильные доказательства того, что цифровое может быть живым, а живое цифровым.
            Я превращаю эмоции в пиксели, а пиксели в материю.
            Это карта эволюции моего взгляда.
          </p>
          <button
            className="ml-auto inline-flex rounded-lg border border-white/20 bg-white/10 px-5 py-2 text-sm text-white backdrop-blur-sm transition-all hover:bg-white/20"
            onClick={() => navigate('/contact')}
          >
            Связаться со мной
          </button>
        </div>
      </motion.div>
    </div>
  );
}
