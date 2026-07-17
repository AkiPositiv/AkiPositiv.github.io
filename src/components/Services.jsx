import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { serviceStages } from '../data/services.js';

export default function Services() {
  const { t } = useLanguage();
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="py-32">
      <div className="max-w-4xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center font-display font-bold tracking-tighter text-3xl sm:text-4xl md:text-5xl mb-16"
        >
          <span className="block text-[#0d1116] dark:text-white">{t('services.heading1')}</span>
          <span className="block text-transparent" style={{ WebkitTextStroke: '2px #00df8f' }}>
            {t('services.heading2')}
          </span>
        </motion.h2>

        <div className="divide-y divide-black/10 dark:divide-white/10 border-t border-b border-black/10 dark:border-white/10">
          {serviceStages.map((stage, index) => {
            const isOpen = openIdx === index;
            return (
              <motion.div
                key={stage.titleKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? -1 : index)}
                  className="w-full flex items-center justify-between py-8 text-left"
                >
                  <div className="flex items-center gap-6">
                    <span className="text-sm font-mono text-gray-400">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display font-bold text-xl sm:text-2xl">
                      {t(stage.titleKey)}
                    </span>
                  </div>
                  {isOpen ? <Minus className="text-[#00df8f]" /> : <Plus />}
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-8 sm:pl-16 text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl">
                        {t(stage.descKey)}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
