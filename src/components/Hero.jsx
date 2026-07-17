import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export default function Hero() {
  const { t } = useLanguage();

  return (
    <header className="relative min-h-screen overflow-hidden bg-white dark:bg-[#0d1116] pt-24">
      <div className="absolute inset-0 bg-grid-overlay" />

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span className="font-display font-black text-[20vw] leading-none text-[#0d1116] dark:text-white opacity-[0.03]">
          {t('hero.heading2')}
        </span>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[calc(100vh-6rem)]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#00df8f]" />
            <span className="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">
              {t('hero.subtitle')}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-bold tracking-tighter leading-[0.9] text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-8"
          >
            <span className="block text-[#0d1116] dark:text-white">{t('hero.heading1')}</span>
            <span className="block text-transparent" style={{ WebkitTextStroke: '2px #00df8f' }}>
              {t('hero.heading2')}
              <span className="text-[#00df8f]" style={{ WebkitTextStroke: '0' }}>
                .
              </span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-md mb-10"
          >
            {t('hero.text')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollToId('work')}
              className="flex items-center gap-2 px-7 py-4 rounded-full bg-gradient-to-r from-[#00df8f] to-[#00b373] text-black font-semibold"
            >
              {t('hero.btn.projects')}
              <ArrowUpRight size={18} />
            </motion.button>

            <button
              onClick={() => scrollToId('contact')}
              className="flex items-center gap-2 px-7 py-4 rounded-full bg-black/5 dark:bg-[#14181f] border border-black/10 dark:border-white/10 font-semibold"
            >
              <span className="w-2 h-2 rounded-full bg-[#00df8f]" />
              {t('hero.btn.contact')}
            </button>
          </motion.div>
        </div>

        <div className="relative hidden lg:flex items-center justify-center">
          <div className="absolute -top-24 w-1 h-32 bg-gradient-to-b from-transparent to-black/20 dark:to-white/20" />

          <motion.div
            drag
            dragElastic={0.2}
            dragConstraints={{ top: -40, bottom: 40, left: -40, right: 40 }}
            dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
            animate={{ y: [0, -15, 0], rotateZ: [-1, 1, -1] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-72 rounded-[2rem] bg-[#14181f] border border-white/10 p-3 shadow-2xl cursor-grab active:cursor-grabbing"
          >
            <div className="relative rounded-[1.5rem] overflow-hidden aspect-[3/4]">
              <img
                src="/images/photo-hero.jpg"
                alt="AkiDev"
                className="w-full h-full object-cover"
                draggable={false}
              />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/60 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-white font-display font-bold text-xl">AkiDev.</p>
                <p className="text-gray-300 text-xs uppercase tracking-widest">
                  {t('hero.subtitle')}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </header>
  );
}
