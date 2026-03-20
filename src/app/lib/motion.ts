import type { Transition } from 'motion/react';

export const MOTION_EASE_STANDARD = [0.4, 0, 0.2, 1] as const;
export const MOTION_EASE_SOFT = [0.25, 0.46, 0.45, 0.94] as const;

export const FAST_TRANSITION: Transition = {
  duration: 0.24,
  ease: MOTION_EASE_STANDARD,
};

export const BASE_TRANSITION: Transition = {
  duration: 0.56,
  ease: MOTION_EASE_STANDARD,
};

export function createEnterTransition(delay = 0, duration = BASE_TRANSITION.duration ?? 0.8): Transition {
  const resolvedDuration = Math.min(duration, 0.72);

  return {
    duration: resolvedDuration,
    delay,
    ease: MOTION_EASE_STANDARD,
  };
}

export function createLoopTransition(
  duration: number,
  delay = 0,
  ease: Transition['ease'] = 'easeInOut',
): Transition {
  return {
    duration,
    delay,
    repeat: Infinity,
    ease,
  };
}
