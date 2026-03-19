import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { NavigationControls } from './NavigationControls';

// Отрисовывает список кейсов с краткой информацией о проектах и услугах.
export function CaseStudy() {
  const navigate = useNavigate();

  const caseStudies = [
    {
      title: 'Брендинг для технологического стартапа',
      client: 'NeuralFlow Inc.',
      year: '2024',
      services: ['Брендинг', 'UI/UX', 'Иллюстрация'],
    },
    {
      title: 'Каталог художественной выставки',
      client: 'Галерея современного искусства',
      year: '2023',
      services: ['Редакция', 'Печатный дизайн', 'Фотография'],
    },
    {
      title: 'Серия детских книг',
      client: 'Издательство "Чудесная страна"',
      year: '2024',
      services: ['Иллюстрация', 'Дизайн персонажей', 'Вёрстка'],
    },
  ];

  return (
    <div className="relative min-h-screen w-screen overflow-y-auto overflow-x-hidden bg-gradient-to-br from-[#1a1a1a] via-[#2a2a2a] to-[#0a0a0a]">
      <NavigationControls onBack={() => navigate('/')} onHome={() => navigate('/')} />

      {/* Spotlight effect */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)',
          filter: 'blur(80px)',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 6,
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
          Кейс-стади
        </h1>
      </motion.div>

      {/* Case Studies */}
      <div className="relative mx-auto w-full max-w-5xl px-4 pb-10 pt-44 sm:px-6 md:px-8 md:pb-14 md:pt-60">
        <div className="space-y-5 md:space-y-8">
          {caseStudies.map((study, index) => (
            <motion.div
              key={index}
              className="group cursor-pointer"
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.3 + index * 0.2,
                ease: "easeOut",
              }}
              whileHover={{ x: 12 }}
            >
              <div className="relative p-5 sm:p-6 md:p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-500">
                {/* Gradient accent */}
                <motion.div
                  className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-orange-400 via-pink-500 to-cyan-400 rounded-l-2xl"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.5 + index * 0.2,
                  }}
                />

                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl md:text-2xl font-light text-white mb-2">
                      {study.title}
                    </h3>
                    <div className="flex items-center gap-3 text-white/60 text-xs sm:text-sm mb-4 flex-wrap">
                      <span>{study.client}</span>
                      <span>•</span>
                      <span>{study.year}</span>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {study.services.map((service, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-white/80 text-xs"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>

                  <motion.div
                    className="w-12 h-12 flex items-center justify-center bg-white/10 rounded-full text-white group-hover:bg-white/20 transition-all"
                    animate={{
                      x: [0, 10, 0],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    →
                  </motion.div>
                </div>

                {/* Preview thumbnails */}
                <div className="mt-5 md:mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className="aspect-video bg-gradient-to-br from-white/10 to-white/5 rounded-lg"
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
