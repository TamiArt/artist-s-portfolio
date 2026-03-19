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
    <div className="relative min-h-screen overflow-y-auto bg-gradient-to-br from-[#2a1810] via-[#1a1410] to-[#0a0a08]">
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

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4 pb-10 pt-24 sm:px-6 md:px-8 md:pb-12 md:pt-28">
        {/* Title */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="mb-3 text-3xl font-light tracking-wider text-white sm:text-4xl md:mb-4 md:text-6xl">
            Обо мне / Манифест
          </h1>
          <p className="mx-auto max-w-2xl text-sm text-white/60 sm:text-base md:text-lg">
            Философия алгоритмической живописи
          </p>
        </motion.div>

        {/* Core statement */}
        <motion.div
          className="mt-10 text-center md:mt-14 md:px-6"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
        >
          <h2 className="mb-5 text-2xl font-light leading-relaxed text-white sm:text-3xl md:mb-6 md:text-4xl">
            Я создаю искусство для эпохи,<br />
            где человек и алгоритм больше не соперники.
          </h2>
          <p className="text-base leading-relaxed text-white/70 sm:text-lg md:text-xl">
            Мои работы — это тактильные доказательства того,<br />
            что цифровое может быть живым, а живое — цифровым.
          </p>
        </motion.div>

        {/* Principles */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-12 md:grid-cols-3 md:gap-6">
          {manifestoPrinciples.map((principle, index) => (
            <motion.div
              key={index}
              className="relative rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.8 + index * 0.2,
                ease: "easeOut",
              }}
              whileHover={{ y: -10, borderColor: 'rgba(255,255,255,0.3)' }}
            >
              <motion.div
                className="absolute -top-3 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full bg-gradient-to-br from-orange-400 to-cyan-400"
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

              <h3 className="mb-3 text-center text-lg font-light text-white">
                {principle.title}
              </h3>
              <p className="text-center text-sm leading-relaxed text-white/60">
                {principle.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Signature */}
        <motion.div
          className="mt-12 text-center md:mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
        >
          <p className="mb-2 text-2xl font-light text-white/80">ArTami</p>
          <p className="text-sm text-white/40">
            Художник • Дизайнер • Исследователь
          </p>
        </motion.div>

        {/* Ethical position */}
        <motion.div
          className="mx-auto mt-10 max-w-2xl px-2 text-center md:mt-auto md:pt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.5 }}
        >
          <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] text-white/60 sm:gap-5 sm:text-xs md:gap-8 md:text-sm">
            <div>
              <span className="text-orange-400">ИИ</span> — это кисть
            </div>
            <div className="h-1 w-1 rounded-full bg-white/40" />
            <div>
              <span className="text-cyan-400">Человек</span> — автор
            </div>
            <div className="h-1 w-1 rounded-full bg-white/40" />
            <div>
              Алгоритм усиливает замысел
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
