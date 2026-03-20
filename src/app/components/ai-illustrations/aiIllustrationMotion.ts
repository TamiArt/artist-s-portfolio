export const AI_LAYOUT_TRANSITION = {
  type: 'spring',
  stiffness: 118,
  damping: 24,
  mass: 0.92,
  restSpeed: 0.18,
  restDelta: 0.18,
} as const;

export const AI_IMAGE_TRANSITION = {
  type: 'spring',
  stiffness: 132,
  damping: 22,
  mass: 0.84,
  restSpeed: 0.18,
  restDelta: 0.18,
} as const;

export const AI_STRIP_TRANSITION = {
  type: 'spring',
  stiffness: 126,
  damping: 24,
  mass: 0.82,
  restSpeed: 0.18,
  restDelta: 0.18,
} as const;

export const AI_FADE_TRANSITION = {
  duration: 0.2,
  ease: [0.22, 1, 0.36, 1],
} as const;

export const AI_PANEL_TRANSITION = {
  duration: 0.24,
  ease: [0.22, 1, 0.36, 1],
} as const;
