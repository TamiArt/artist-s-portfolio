import { motion } from 'motion/react';
import { createLoopTransition } from '../../lib/motion';
import { ORBIT_ARCS, ORBIT_RUNNERS, STAR_PARTICLES, getPolarPoint } from './homePageData';

export function HomeDashboardOrbit() {
  return (
    <>
      {STAR_PARTICLES.map((particle, index) => (
        <div
          key={index}
          className="absolute rounded-full bg-white"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `dashboard-twinkle ${particle.duration}s ease-in-out ${particle.delay}s infinite`,
          }}
        />
      ))}

      <div className="absolute top-[58%] left-1/2 -translate-x-1/2 -translate-y-1/2 scale-[0.47] min-[380px]:top-[60%] min-[380px]:scale-[0.55] sm:top-[54%] sm:scale-[0.67] md:top-[59%] md:scale-[0.9] lg:scale-100">
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
          style={{
            width: '760px',
            height: '760px',
            background:
              'radial-gradient(circle at 38% 30%, rgba(255,255,255,0.16), rgba(255,255,255,0.04) 32%, rgba(20,12,10,0.22) 75%, rgba(0,0,0,0.35) 100%)',
            boxShadow: 'inset 0 0 56px rgba(255,255,255,0.08), 0 0 72px rgba(0,0,0,0.38)',
          }}
        />

        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
          style={{ width: '700px', height: '700px' }}
        />
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/8"
          style={{ width: '580px', height: '580px' }}
        />
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
          style={{ width: '440px', height: '440px' }}
        />

        {ORBIT_ARCS.map((arc, index) => (
          <motion.div
            key={`arc-${index}`}
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: `${arc.size}px`,
              height: `${arc.size}px`,
              border: '1px solid transparent',
              borderTopColor: arc.color,
              borderRightColor: index === 1 ? arc.color : 'transparent',
              filter: 'drop-shadow(0 0 6px rgba(180,220,255,0.28))',
            }}
            initial={{ rotate: arc.start }}
            animate={{ rotate: arc.start + (index % 2 === 0 ? 360 : -360) }}
            transition={createLoopTransition(arc.duration, 0, 'linear')}
          />
        ))}

        {ORBIT_RUNNERS.map((runner, index) => (
          <motion.div
            key={`runner-${index}`}
            className="pointer-events-none absolute left-1/2 top-1/2"
            initial={{ rotate: index * 115 }}
            animate={{ rotate: index % 2 === 0 ? 360 : -360 }}
            transition={createLoopTransition(runner.duration, 0, 'linear')}
          >
            <div
              className="absolute rounded-full"
              style={{
                width: '7px',
                height: '7px',
                transform: `translateX(${runner.radius}px)`,
                background: runner.color,
                boxShadow: `0 0 8px ${runner.color}`,
              }}
            />
            <div
              className="absolute rounded-full opacity-70"
              style={{
                width: '5px',
                height: '5px',
                transform: `translateX(-${runner.radius}px)`,
                background: runner.color,
                boxShadow: `0 0 6px ${runner.color}`,
              }}
            />
          </motion.div>
        ))}

        {Array.from({ length: 18 }).map((_, index) => {
          const angle = (index * 360) / 18;
          const point = getPolarPoint(angle, 350);

          return (
            <div
              key={index}
              className="absolute h-1.5 w-1.5 rounded-full bg-cyan-400/30"
              style={{
                left: '50%',
                top: '50%',
                transform: `translate(${point.x}px, ${point.y}px)`,
              }}
            />
          );
        })}
      </div>
    </>
  );
}
