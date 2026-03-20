import { Baby, Home, Paintbrush, Share2, Sparkles } from 'lucide-react';

export interface DashboardMenuItem {
  id: string;
  name: string;
  path: string;
  description: string;
}

interface StarParticle {
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

interface OrbitArc {
  size: number;
  duration: number;
  color: string;
  start: number;
}

interface OrbitRunner {
  radius: number;
  duration: number;
  color: string;
}

export interface MenuBodyConfig {
  gradient: string;
  shape: string;
  ring: boolean;
}

export const DASHBOARD_TOP_LINKS = [
  { label: 'Обо мне', path: '/about' },
  { label: 'Кейсы', path: '/case-study' },
  { label: 'Контакты', path: '/contact' },
] as const;

export const DASHBOARD_MENU_ITEMS: DashboardMenuItem[] = [
  {
    id: '1',
    name: 'Масляная живопись',
    path: '/oil-paintings',
    description:
      'Масляная живопись это специальная структура мазка, глубина цвета и ручной навык художника, создающие живую фактуру и материальность изображения.',
  },
  {
    id: '2',
    name: 'Иллюстрация с AI',
    path: '/ai-illustrations',
    description:
      'Иллюстрация с AI помогает быстрее пройти путь от идеи до выразительного образа, с возможностью ручной доработки композиции, цвета и деталей.',
  },
  {
    id: '3',
    name: 'Интерьерный скетчинг',
    path: '/interior-sketching',
    description:
      'Интерьерный скетчинг позволяет быстро показать атмосферу пространства, композицию, свет и характер будущего интерьера.',
  },
  {
    id: '4',
    name: 'Детская иллюстрация',
    path: '/childrens-illustration',
    description:
      'Детская иллюстрация это тёплые персонажи, сюжетные сцены и мягкая эмоциональная подача для книг, брендов и авторских проектов.',
  },
  {
    id: '5',
    name: 'Социальные сети и принты',
    path: '/social-media',
    description:
      'Социальные сети и принты это визуалы для digital и печати: посты, обложки, рекламные материалы и оформленные носители в едином стиле.',
  },
];

export const STAR_PARTICLES: StarParticle[] = Array.from({ length: 26 }, () => ({
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 3 + 2,
  delay: Math.random() * 2,
}));

export const ORBIT_ARCS: OrbitArc[] = [
  { size: 700, duration: 28, color: 'rgba(120, 230, 255, 0.55)', start: 0 },
  { size: 580, duration: 22, color: 'rgba(255, 180, 120, 0.45)', start: 140 },
  { size: 440, duration: 18, color: 'rgba(210, 150, 255, 0.5)', start: 250 },
];

export const ORBIT_RUNNERS: OrbitRunner[] = [
  { radius: 350, duration: 16, color: 'rgba(120, 240, 255, 0.95)' },
  { radius: 290, duration: 12, color: 'rgba(255, 205, 150, 0.9)' },
  { radius: 220, duration: 10, color: 'rgba(215, 175, 255, 0.9)' },
];

export const MENU_BODY_BY_ID: Record<string, MenuBodyConfig> = {
  '1': {
    gradient: 'from-[#f0a45a] via-[#dd7048] to-[#a34a3e]',
    shape: 'rounded-[46%_54%_58%_42%/39%_42%_58%_61%]',
    ring: false,
  },
  '2': {
    gradient: 'from-[#98dfff] via-[#9d8cff] to-[#6ca8ff]',
    shape: 'rounded-full',
    ring: true,
  },
  '3': {
    gradient: 'from-[#76e6d1] via-[#66b8e4] to-[#6785df]',
    shape: 'rounded-[55%_45%_43%_57%/53%_41%_59%_47%]',
    ring: false,
  },
  '4': {
    gradient: 'from-[#efb6ff] via-[#b78aff] to-[#7f7fe8]',
    shape: 'rounded-full',
    ring: false,
  },
  '5': {
    gradient: 'from-[#ffa7cf] via-[#bf87ff] to-[#7f8fe0]',
    shape: 'rounded-[40%_60%_47%_53%/57%_44%_56%_43%]',
    ring: true,
  },
};

export const DEFAULT_MENU_BODY: MenuBodyConfig = {
  gradient: 'from-white via-white to-white',
  shape: 'rounded-full',
  ring: false,
};

const DASHBOARD_TEXT_SHADOW =
  '0 3px 10px rgba(0, 0, 0, 0.96), 0 0 22px rgba(0, 0, 0, 0.82), 0 0 40px rgba(0, 0, 0, 0.62), 0 0 12px rgba(255, 255, 255, 0.24)';

export const DASHBOARD_TEXT_STYLE = {
  color: '#ffffff',
  textShadow: DASHBOARD_TEXT_SHADOW,
};

export function getPolarPoint(angle: number, radius: number) {
  const x = Math.cos((angle * Math.PI) / 180) * radius;
  const y = Math.sin((angle * Math.PI) / 180) * radius;
  return { x, y };
}

export function getMenuSymbol(itemId: string) {
  switch (itemId) {
    case '1':
      return <Paintbrush className="h-8 w-8 text-white drop-shadow-[0_0_16px_rgba(255,255,255,0.95)] min-[380px]:h-9 min-[380px]:w-9 md:h-4 md:w-4" strokeWidth={1.5} />;
    case '2':
      return <Sparkles className="h-8 w-8 text-white drop-shadow-[0_0_16px_rgba(255,255,255,0.95)] min-[380px]:h-9 min-[380px]:w-9 md:h-4 md:w-4" strokeWidth={1.5} />;
    case '3':
      return <Home className="h-8 w-8 text-white drop-shadow-[0_0_16px_rgba(255,255,255,0.95)] min-[380px]:h-9 min-[380px]:w-9 md:h-4 md:w-4" strokeWidth={1.5} />;
    case '4':
      return <Baby className="h-8 w-8 text-white drop-shadow-[0_0_16px_rgba(255,255,255,0.95)] min-[380px]:h-9 min-[380px]:w-9 md:h-4 md:w-4" strokeWidth={1.5} />;
    case '5':
      return <Share2 className="h-8 w-8 text-white drop-shadow-[0_0_16px_rgba(255,255,255,0.95)] min-[380px]:h-9 min-[380px]:w-9 md:h-4 md:w-4" strokeWidth={1.5} />;
    default:
      return null;
  }
}
