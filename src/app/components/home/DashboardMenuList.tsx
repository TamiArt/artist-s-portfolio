import { motion } from 'motion/react';
import { createEnterTransition } from '../../lib/motion';
import {
  DASHBOARD_MENU_ITEMS,
  DASHBOARD_TEXT_STYLE,
  DEFAULT_MENU_BODY,
  MENU_BODY_BY_ID,
  getMenuSymbol,
} from './homePageData';

interface DashboardMenuListProps {
  className: string;
  itemEnterX: number;
  compact?: boolean;
  minimalSpacing?: boolean;
  reverse?: boolean;
  onItemClick: (path: string) => void;
}

export function DashboardMenuList({
  className,
  itemEnterX,
  compact = false,
  minimalSpacing = compact,
  reverse = false,
  onItemClick,
}: DashboardMenuListProps) {
  return (
    <div className={className}>
      {DASHBOARD_MENU_ITEMS.map((item, index) => {
        const body = MENU_BODY_BY_ID[item.id] ?? DEFAULT_MENU_BODY;
        const matchSocialPrintsSpacing = body.ring || ['1', '3', '4'].includes(item.id);

        return (
          <div key={item.id} className="group relative w-full">
            <motion.button
              type="button"
              onClick={() => onItemClick(item.path)}
              className={`relative flex w-full items-center overflow-hidden rounded-[1.3rem] border border-white/14 bg-transparent text-white backdrop-blur-[3px] shadow-[0_14px_38px_rgba(0,0,0,0.18)] transition-all duration-300 hover:border-white/22 hover:bg-transparent ${
                minimalSpacing ? 'gap-1 px-[3px] py-[5px]' : 'gap-3 px-3 py-2.5'
              } ${reverse ? 'flex-row-reverse text-right' : 'text-left'}`}
              style={DASHBOARD_TEXT_STYLE}
              initial={{ opacity: 0, x: itemEnterX }}
              animate={{ opacity: 1, x: 0 }}
              transition={createEnterTransition(0.08 * index, compact ? 0.45 : 0.5)}
            >
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02)_42%,rgba(255,255,255,0)_100%)] opacity-25" />
              <div className="pointer-events-none absolute inset-x-2 top-0 h-px bg-white/18 blur-[0.4px]" />

              <div
                className={`relative z-10 flex shrink-0 transform-gpu items-center justify-center border border-white/28 bg-gradient-to-br ${body.gradient} shadow-[0_10px_24px_rgba(0,0,0,0.3)] transition-[transform,box-shadow,border-color,filter] duration-300 will-change-transform group-hover:scale-[1.06] group-hover:border-white/45 group-hover:brightness-110 group-hover:shadow-[0_0_0_1px_rgba(255,255,255,0.16),0_0_18px_rgba(255,255,255,0.2),0_0_30px_rgba(116,190,255,0.2),0_14px_32px_rgba(0,0,0,0.34)] ${
                  compact ? 'h-9 w-9 min-[380px]:h-10 min-[380px]:w-10' : 'h-11 w-11'
                } ${body.shape}`}
              >
                <div className="pointer-events-none absolute -inset-2 rounded-full bg-[radial-gradient(circle,rgba(161,227,255,0.38)_0%,rgba(149,184,255,0.16)_36%,transparent_72%)] opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100" />
                {matchSocialPrintsSpacing && (
                  <div className="absolute -inset-1.5 rounded-full border border-white/35 opacity-85 rotate-[-18deg]" />
                )}
                <div className={`absolute inset-[3px] bg-white/14 ${body.shape}`} />
                <div className="absolute left-[0.42rem] top-[0.38rem] h-3.5 w-5 rounded-full bg-white/40 blur-[1px] transition-opacity duration-300 group-hover:opacity-95" />
                <div className="relative z-10 flex items-center justify-center brightness-125 transition-[transform,filter] duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.55)]">
                  {getMenuSymbol(item.id)}
                </div>
              </div>

              <div className="relative z-10 min-w-0 flex-1">
                <div className={compact ? 'text-[0.86rem] font-semibold leading-[1.02] min-[380px]:text-[0.93rem]' : 'text-sm font-semibold leading-[1.15] lg:text-[0.96rem]'}>
                  {item.name}
                </div>
              </div>
            </motion.button>

            <div
              className={`pointer-events-none absolute top-1/2 z-40 hidden w-[15rem] -translate-y-1/2 rounded-[1rem] border border-white/16 bg-[rgba(13,16,24,0.82)] px-3 py-2.5 text-[0.72rem] leading-[1.4] text-white/92 shadow-[0_16px_34px_rgba(0,0,0,0.34)] backdrop-blur-md transition-all duration-250 group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:opacity-100 md:block ${
                reverse
                  ? 'right-full mr-3 translate-x-2 opacity-0 text-right'
                  : 'left-full ml-3 -translate-x-2 opacity-0 text-left'
              }`}
            >
              {item.description}
            </div>
          </div>
        );
      })}
    </div>
  );
}
