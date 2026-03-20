export type SocialMediaArtwork = {
  src: string;
  alt: string;
};

export interface CyberParticle {
  id: number;
  left: string;
  top: string;
  duration: number;
  delay: number;
}

export const SOCIAL_MEDIA_STATS = [
  { title: 'Цифровое', subtitle: 'Instagram • TikTok' },
  { title: 'Гибрид', subtitle: 'AI + Искусство' },
  { title: 'Физическое', subtitle: 'Постеры • Принты' },
] as const;

export const CYBER_PARTICLES: CyberParticle[] = Array.from({ length: 8 }, (_, index) => ({
  id: index,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  duration: 2 + Math.random() * 2,
  delay: Math.random() * 2,
}));
