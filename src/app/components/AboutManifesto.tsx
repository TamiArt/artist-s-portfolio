import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { NavigationControls } from './NavigationControls';

// Показывает манифест проекта и ключевые принципы алгоритмической живописи.
export function AboutManifesto() {
  const navigate = useNavigate();

  const manifestoPrinciples = [
    {
      title: 'Человек создаёт смысл',
      description: 'Замысел, эмоция, контекст рождаются в сознании художника',
    },
    {
      title: 'Алгоритм расширяет форму',
      description: 'Технология открывает новые способы визуального выражения',
    },
    {
      title: 'Вместе строим материальность',
      description: 'Синтез творческого видения и вычислительной мощи',
    },
  ];

  return (
    <div className="relative w-screen min-h-screen md:h-screen overflow-y-auto md:overflow-hidden bg-gradient-to-br from-[#2a1810] via-[#1a1410] to-[#0a0a08]">
      <NavigationControls onBack={() => navigate('/')} onHome={() => navigate('/')} />

      {/* Ethereal background */}
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,180,100,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(100,200,255,0.3) 0%, transparent 50%)',
        }}
        animate={{
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Title */}
      <motion.div
        className="absolute top-20 md:top-24 left-1/2 -translate-x-1/2 text-center z-10 px-4 w-full"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-light text-white tracking-wider mb-3 md:mb-4">
          О проекте / Манифест
        </h1>
        <p className="text-white/60 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
          Философия алгоритмической живописи
        </p>
      </motion.div>

      {/* Main manifesto content */}
      <div className="relative md:absolute w-full max-w-4xl px-4 sm:px-6 md:px-8 pt-44 md:pt-0 pb-16 md:pb-0 mx-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:mt-8">
        {/* Core statement */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-white mb-5 md:mb-6 leading-relaxed">
            Я создаю искусство для эпохи,<br />
            где человек и алгоритм больше не соперники.
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-white/70 leading-relaxed">
            Мои работы — это тактильные доказательства того,<br />
            что цифровое может быть живым, а живое — цифровым.
          </p>
        </motion.div>

        {/* Principles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {manifestoPrinciples.map((principle, index) => (
            <motion.div
              key={index}
              className="relative p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.8 + index * 0.2,
                ease: "easeOut",
              }}
              whileHover={{ y: -10, borderColor: 'rgba(255,255,255,0.3)' }}
            >
              {/* Accent dot */}
              <motion.div
                className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-gradient-to-br from-orange-400 to-cyan-400"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 2,
                  delay: index * 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              <h3 className="text-lg font-light text-white mb-3 text-center">
                {principle.title}
              </h3>
              <p className="text-white/60 text-sm text-center leading-relaxed">
                {principle.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Signature */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
        >
          <p className="text-white/80 text-2xl font-light mb-2">ArTami</p>
          <p className="text-white/40 text-sm">
            Художник • Дизайнер • Исследователь
          </p>
        </motion.div>
      </div>

      {/* Ethical position */}
      <motion.div
        className="relative md:absolute mt-2 md:mt-0 pb-8 md:pb-0 md:bottom-8 left-1/2 -translate-x-1/2 text-center max-w-2xl px-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 2.5 }}
      >
        <div className="flex items-center justify-center gap-3 sm:gap-5 md:gap-8 text-white/60 text-[11px] sm:text-xs md:text-sm flex-wrap">
          <div>
            <span className="text-orange-400">ИИ</span> — это кисть
          </div>
          <div className="w-1 h-1 bg-white/40 rounded-full" />
          <div>
            <span className="text-cyan-400">Человек</span> — автор
          </div>
          <div className="w-1 h-1 bg-white/40 rounded-full" />
          <div>
            Алгоритм усиливает замысел
          </div>
        </div>
      </motion.div>
    </div>
  );
}
