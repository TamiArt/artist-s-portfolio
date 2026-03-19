import { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { Search, Paintbrush, Sparkles, Home, Baby, Share2 } from 'lucide-react';
import bgImage from "../../assets/bg.png";

interface MenuItem {
  id: string;
  name: string;
  path: string;
  angle: number;
  distance: number;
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

interface MenuBodyConfig {
  gradient: string;
  shape: string;
  ring: boolean;
}

const menuItems: MenuItem[] = [
  { id: '1', name: 'Масляная живопись', path: '/oil-paintings', angle: 208, distance: 310 },
  { id: '2', name: 'Иллюстрация с AI', path: '/ai-illustrations', angle: 238, distance: 340 },
  { id: '3', name: 'Интерьерный скетчинг', path: '/interior-sketching', angle: 270, distance: 350 },
  { id: '4', name: 'Детская иллюстрация', path: '/childrens-illustration', angle: 302, distance: 340 },
  { id: '5', name: 'Социальные сети и принты', path: '/social-media', angle: 332, distance: 310 },
];

const STAR_PARTICLES: StarParticle[] = Array.from({ length: 50 }, () => ({
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 3 + 2,
  delay: Math.random() * 2,
}));

const ORBIT_ARCS: OrbitArc[] = [
  { size: 700, duration: 28, color: 'rgba(120, 230, 255, 0.55)', start: 0 },
  { size: 580, duration: 22, color: 'rgba(255, 180, 120, 0.45)', start: 140 },
  { size: 440, duration: 18, color: 'rgba(210, 150, 255, 0.5)', start: 250 },
];

const ORBIT_RUNNERS: OrbitRunner[] = [
  { radius: 350, duration: 16, color: 'rgba(120, 240, 255, 0.95)' },
  { radius: 290, duration: 12, color: 'rgba(255, 205, 150, 0.9)' },
  { radius: 220, duration: 10, color: 'rgba(215, 175, 255, 0.9)' },
];

const MENU_BODY_BY_ID: Record<string, MenuBodyConfig> = {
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

const DEFAULT_MENU_BODY: MenuBodyConfig = {
  gradient: 'from-white via-white to-white',
  shape: 'rounded-full',
  ring: false,
};

const DASHBOARD_TEXT_SHADOW = '0 3px 10px rgba(0, 0, 0, 0.96), 0 0 22px rgba(0, 0, 0, 0.82), 0 0 40px rgba(0, 0, 0, 0.62), 0 0 12px rgba(255, 255, 255, 0.24)';
const DASHBOARD_TEXT_STYLE = {
  color: '#ffffff',
  textShadow: DASHBOARD_TEXT_SHADOW,
};

// Возвращает координаты точки на окружности по углу и радиусу.
function getPolarPoint(angle: number, radius: number) {
  const x = Math.cos((angle * Math.PI) / 180) * radius;
  const y = Math.sin((angle * Math.PI) / 180) * radius;
  return { x, y };
}

// Возвращает иконку для конкретного пункта орбитального меню.
function getMenuSymbol(itemId: string) {
  switch (itemId) {
    case '1':
      return <Paintbrush className="w-4 h-4 text-white" strokeWidth={1.25} />;
    case '2':
      return <Sparkles className="w-4 h-4 text-white" strokeWidth={1.25} />;
    case '3':
      return <Home className="w-4 h-4 text-white" strokeWidth={1.25} />;
    case '4':
      return <Baby className="w-4 h-4 text-white" strokeWidth={1.25} />;
    case '5':
      return <Share2 className="w-4 h-4 text-white" strokeWidth={1.25} />;
    default:
      return null;
  }
}

// Отображает главную страницу с орбитальной навигацией по разделам портфолио.
export function HomePage() {
  // Инициализирует переходы между страницами портфолио.
  const navigate = useNavigate();
  // Хранит идентификатор пункта меню, на который наведен курсор.
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#1a1410]">
      {/* Main background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImage})` }}
      />

      {/* Warm volumetric light from left */}
      <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-gradient-to-r from-orange-600/20 via-orange-500/10 to-transparent blur-3xl" />
      
      {/* Top Navigation */}
      <div
        className="absolute top-0 left-0 right-0 hidden md:flex items-center justify-between px-12 py-6 z-20"
        style={DASHBOARD_TEXT_STYLE}
      >
        {/* Left menu */}
        <div className="flex gap-8 text-sm text-white">
          <button 
            onClick={() => navigate('/about')}
            className="cursor-pointer rounded-full px-3 py-1.5 transition-all duration-300 hover:bg-white/10 hover:text-white hover:shadow-[0_0_18px_rgba(255,255,255,0.18)]"
          >
            Обо мне
          </button>
          <button 
            onClick={() => navigate('/case-study')}
            className="cursor-pointer rounded-full px-3 py-1.5 transition-all duration-300 hover:bg-white/10 hover:text-white hover:shadow-[0_0_18px_rgba(255,255,255,0.18)]"
          >
            Кейсы
          </button>
          <button 
            onClick={() => navigate('/contact')}
            className="cursor-pointer rounded-full px-3 py-1.5 transition-all duration-300 hover:bg-white/10 hover:text-white hover:shadow-[0_0_18px_rgba(255,255,255,0.18)]"
          >
            Контакты
          </button>
        </div>

        {/* Center title */}
        <motion.h1
          className="absolute left-1/2 -translate-x-1/2 text-2xl font-light text-white tracking-wider"
          style={DASHBOARD_TEXT_STYLE}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        >
        </motion.h1>

        {/* Right search */}
        <div className="flex items-center gap-3 text-white">
          <span className="text-sm text-white">Поиск</span>
          <Search className="h-4 w-4 text-white" />
        </div>
      </div>

      {/* Mobile top bar */}
      <div
        className="absolute top-0 left-0 right-0 z-20 grid grid-cols-3 items-center gap-2 px-3 py-4 sm:px-4 md:hidden"
        style={DASHBOARD_TEXT_STYLE}
      >
        <button
          onClick={() => navigate('/about')}
          className="min-w-0 cursor-pointer whitespace-nowrap rounded-full px-2 py-1 text-left text-[0.75rem] text-white transition-all duration-300 hover:bg-white/10 hover:text-white hover:shadow-[0_0_16px_rgba(255,255,255,0.16)] sm:text-sm"
        >
          Обо мне
        </button>
        <motion.button
          type="button"
          onClick={() => navigate('/case-study')}
          className="min-w-0 cursor-pointer whitespace-nowrap rounded-full px-2 py-1 text-center text-[0.75rem] text-white transition-all duration-300 hover:bg-white/10 hover:text-white hover:shadow-[0_0_16px_rgba(255,255,255,0.16)] sm:text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
        >
          Кейсы
        </motion.button>
        <button
          onClick={() => navigate('/contact')}
          className="min-w-0 cursor-pointer whitespace-nowrap rounded-full px-2 py-1 text-right text-[0.75rem] text-white transition-all duration-300 hover:bg-white/10 hover:text-white hover:shadow-[0_0_16px_rgba(255,255,255,0.16)] sm:text-sm"
        >
          Контакты
        </button>
      </div>

      {/* Starfield particles */}
      {STAR_PARTICLES.map((particle, i) => {
        return (
          <motion.div
            key={i}
            className="absolute bg-white rounded-full"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
            }}
            animate={{
              opacity: [0.1, 0.8, 0.1],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        );
      })}

      {/* Center Orbit System */}
      <div className="absolute top-[60%] md:top-[59%] left-1/2 -translate-x-1/2 -translate-y-1/2 scale-[0.56] sm:scale-[0.72] md:scale-[0.9] lg:scale-100">
        {/* Glass sphere background */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
          style={{
            width: '760px',
            height: '760px',
            background: 'radial-gradient(circle at 38% 30%, rgba(255,255,255,0.16), rgba(255,255,255,0.04) 32%, rgba(20,12,10,0.22) 75%, rgba(0,0,0,0.35) 100%)',
            boxShadow: 'inset 0 0 90px rgba(255,255,255,0.08), 0 0 120px rgba(0,0,0,0.45)',
          }}
        />

        {/* Orbit rings */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
          style={{ width: '700px', height: '700px' }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/8"
          style={{ width: '580px', height: '580px' }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
          style={{ width: '440px', height: '440px' }}
        />

        {/* Rotating light arcs on orbits */}
        {ORBIT_ARCS.map((arc, index) => (
          <motion.div
            key={`arc-${index}`}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
            style={{
              width: `${arc.size}px`,
              height: `${arc.size}px`,
              border: '1px solid transparent',
              borderTopColor: arc.color,
              borderRightColor: index === 1 ? arc.color : 'transparent',
              filter: 'drop-shadow(0 0 10px rgba(180,220,255,0.35))',
            }}
            initial={{ rotate: arc.start }}
            animate={{ rotate: arc.start + (index % 2 === 0 ? 360 : -360) }}
            transition={{
              duration: arc.duration,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}

        {/* Running dots moving along orbit rings */}
        {ORBIT_RUNNERS.map((runner, index) => (
          <motion.div
            key={`runner-${index}`}
            className="absolute left-1/2 top-1/2 pointer-events-none"
            initial={{ rotate: index * 115 }}
            animate={{ rotate: index % 2 === 0 ? 360 : -360 }}
            transition={{
              duration: runner.duration,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <div
              className="absolute rounded-full"
              style={{
                width: '7px',
                height: '7px',
                transform: `translateX(${runner.radius}px)`,
                background: runner.color,
                boxShadow: `0 0 14px ${runner.color}`,
              }}
            />
            <div
              className="absolute rounded-full opacity-70"
              style={{
                width: '5px',
                height: '5px',
                transform: `translateX(-${runner.radius}px)`,
                background: runner.color,
                boxShadow: `0 0 10px ${runner.color}`,
              }}
            />
          </motion.div>
        ))}

        {/* Orbit dots on the ring */}
        {[...Array(30)].map((_, i) => {
          const angle = (i * 360) / 30;
          const point = getPolarPoint(angle, 350);
          
          return (
            <div
              key={i}
              className="absolute w-1.5 h-1.5 bg-cyan-400/30 rounded-full"
              style={{
                left: '50%',
                top: '50%',
                transform: `translate(${point.x}px, ${point.y}px)`,
              }}
            />
          );
        })}

        {/* Menu Items on Orbit */}
        {menuItems.map((item) => {
          const point = getPolarPoint(item.angle, item.distance);
          const isHovered = hoveredItem === item.id;
          const body = MENU_BODY_BY_ID[item.id] ?? DEFAULT_MENU_BODY;

          return (
            <motion.div
              key={item.id}
              className="absolute cursor-pointer"
              style={{
                left: '50%',
                top: '50%',
                x: point.x,
                y: point.y,
              }}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
              onClick={() => navigate(item.path)}
            >
              <motion.div
                className="relative flex flex-col items-center"
                whileHover={{ scale: 1.08, y: -4 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                {/* Космическое тело: планета/астероид с кратерами и кольцами */}
                <div className={`relative w-14 h-14 flex items-center justify-center bg-gradient-to-br ${body.gradient} backdrop-blur-lg border border-white/30 shadow-2xl ${body.shape}`}
                  style={{
                    boxShadow: isHovered 
                      ? '0 16px 32px rgba(0,0,0,0.38), 0 0 20px rgba(180,220,255,0.35)'
                      : '0 8px 18px rgba(0,0,0,0.28)',
                  }}
                >
                  {/* Ring for specific planets */}
                  {body.ring && (
                    <div className="absolute -inset-2 rounded-full border border-white/35 -z-10 rotate-[-18deg] opacity-80" />
                  )}

                  {/* Inner glossy layer */}
                  <div className={`absolute inset-1.5 bg-white/12 backdrop-blur-sm ${body.shape}`} />
                  <div className="absolute top-2 left-3 w-5 h-2 rounded-full bg-white/35 blur-[1px]" />
                  
                  {/* Symbol */}
                  <div className="relative z-10 drop-shadow-[0_0_8px_rgba(255,255,255,0.7)]">
                    {getMenuSymbol(item.id)}
                  </div>
                </div>

                {/* Label - always visible */}
                <motion.div
                  className="mt-3 text-center"
                  initial={{ opacity: 0.88 }}
                  animate={{ opacity: isHovered ? 1 : 0.92 }}
                  transition={{ duration: 0.2 }}
                >
                  <div
                    className="text-xs font-light whitespace-nowrap text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)] sm:text-sm"
                    style={DASHBOARD_TEXT_STYLE}
                  >
                    {item.name}
                  </div>
                </motion.div>

                {/* Glow on hover */}
                {isHovered && (
                  <motion.div
                    className={`absolute top-0 inset-x-0 h-24 bg-gradient-to-br ${body.gradient} rounded-3xl blur-2xl -z-10 opacity-60`}
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.4, 0.7, 0.4],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                )}

              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom Left - Manifesto Panel */}
      <motion.div
        className="absolute bottom-4 sm:bottom-6 md:bottom-12 left-4 sm:left-6 md:left-12 max-w-[92vw] sm:max-w-md md:max-w-sm z-10"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.5, delay: 0.5 }}
      >
        <div className="px-5 py-5 md:px-6 md:py-6" style={DASHBOARD_TEXT_STYLE}>
          <h2 className="mb-3 text-xl font-light text-white md:mb-4 md:text-2xl">
            Манифесто
          </h2>
          <p className="mb-4 text-xs leading-relaxed text-white sm:text-sm md:mb-6">
            Я создаю искусство, где человек и алгоритм не соперники.
Мои работы — это тактильные доказательства того, что цифровое может быть живым, а живое — цифровым.
Я превращаю эмоции в пиксели, а пиксели — в материю.
Это карта эволюции моего взгляда.
          </p>
          <button
            className="rounded-lg border border-white/20 bg-white/10 px-5 py-2 text-sm text-white backdrop-blur-sm transition-all hover:bg-white/20"
            onClick={() => navigate('/contact')}
          >
            Связаться со мной
          </button>
        </div>
      </motion.div>
    </div>
  );
}
