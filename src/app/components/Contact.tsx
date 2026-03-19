import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { NavigationControls } from './NavigationControls';
import { Mail, Instagram, Send } from 'lucide-react';

// Отображает страницу контактов с каналами связи и формой сообщения.
export function Contact() {
  const navigate = useNavigate();

  const contactMethods = [
    {
      icon: <Mail className="h-5 w-5 text-white" />,
      label: 'Электронная почта',
      value: 'tatyana_nn52@mail.ru',
      href: 'mailto:tatyana_nn52@mail.ru',
    },
    {
      icon: <Send className="h-5 w-5 text-white" />,
      label: 'Telegram',
      value: '@ar_Tami',
      href: 'https://t.me/ar_Tami',
    },
    {
      icon: <Instagram className="h-5 w-5 text-white" />,
      label: 'Instagram',
      value: '@artami.studio',
      href: 'https://www.instagram.com/artami.studio/',
    },
    {
      icon: <span className="text-sm font-semibold tracking-[0.12em] text-white">X</span>,
      label: 'X',
      value: '@artami_art',
      href: 'https://x.com/artami_art',
    },
    {
      icon: <span className="text-[0.78rem] font-semibold tracking-[0.08em] text-white">VK</span>,
      label: 'VK',
      value: 'vk.com/tamiart',
      href: 'https://vk.com/tamiart',
    },
  ];

  return (
    <div className="relative min-h-screen w-screen overflow-x-hidden overflow-y-auto bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f1419]">
      <NavigationControls onBack={() => navigate('/')} onHome={() => navigate('/')} />

      {/* Connection lines animation */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-white to-transparent"
            style={{
              width: '100%',
              top: `${20 + i * 15}%`,
            }}
            animate={{
              x: ['-100%', '100%'],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + i,
              delay: i * 0.5,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Title */}
      <motion.div
        className="relative z-10 mx-auto w-full max-w-5xl px-4 pb-2 pt-28 text-center sm:px-6 sm:pt-32 md:px-8 md:pt-20"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="mb-3 text-3xl font-light tracking-[0.08em] text-white sm:text-4xl md:mb-4 md:text-6xl">
          Давайте сотрудничать
        </h1>
        <p className="mx-auto max-w-2xl text-sm text-white/60 sm:text-base md:text-lg">
          Создадим что-то удивительное вместе
        </p>
      </motion.div>

      {/* Contact grid */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-8 pt-8 sm:px-6 sm:pt-10 md:px-8 md:pt-14 lg:pb-10">
        <div className="grid grid-cols-1 items-start gap-6 md:gap-8 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] xl:gap-12">
          {/* Contact methods */}
          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm sm:p-6 md:p-7">
            <motion.h2
              className="mb-6 text-2xl font-light text-white sm:mb-8"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Способы связи
            </motion.h2>

            <div className="space-y-4 sm:space-y-5">
              {contactMethods.map((method, index) => {
                return (
                <motion.a
                  key={index}
                  className="group flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 transition-all cursor-pointer hover:border-white/20 hover:bg-white/10 sm:items-center sm:gap-4 sm:p-5"
                  href={method.href}
                  target={method.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={method.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.5 + index * 0.1,
                  }}
                  whileHover={{ x: 10 }}
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-400/20 to-cyan-400/20 transition-all group-hover:from-orange-400/30 group-hover:to-cyan-400/30 sm:h-12 sm:w-12">
                    {method.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 text-xs text-white/60">{method.label}</div>
                    <div className="break-all text-sm font-light text-white sm:break-normal sm:text-base">
                      {method.value}
                    </div>
                  </div>
                  <div className="hidden text-white/40 transition-colors group-hover:text-white/80 sm:block">
                    →
                  </div>
                </motion.a>
                );
              })}
            </div>
          </div>

          {/* Contact form */}
          <motion.div
            className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm sm:p-6 md:p-7"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <h2 className="mb-6 text-2xl font-light text-white sm:mb-8">
              Отправить сообщение
            </h2>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Ваше имя"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition-all placeholder:text-white/40 focus:border-white/30 focus:bg-white/10"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition-all placeholder:text-white/40 focus:border-white/30 focus:bg-white/10"
              />
              <textarea
                placeholder="Расскажите о вашем проекте..."
                rows={6}
                className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition-all placeholder:text-white/40 focus:border-white/30 focus:bg-white/10"
              />

              <motion.button
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/30 bg-gradient-to-r from-orange-500/30 to-cyan-500/30 px-6 py-3 text-white transition-all hover:from-orange-500/40 hover:to-cyan-500/40"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Отправить</span>
                <Send className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Availability status */}
        <motion.div
          className="mt-8 flex flex-wrap items-center justify-center gap-3 px-4 pb-6 text-center sm:mt-10 sm:pb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          <motion.div
            className="h-3 w-3 rounded-full bg-green-400"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [1, 0.6, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <span className="text-sm text-white/60">
            Открыт для новых проектов
          </span>
        </motion.div>
      </div>
    </div>
  );
}
