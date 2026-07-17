import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function About() {
  const { t } = useLanguage();

  const toolkit = [
    { label: 'Python' },
    { label: 'Dart/Flutter' },
    { label: 'Figma' },
    { tKey: 'skill.ai' },
    { tKey: 'skill.tgbot' },
    { tKey: 'skill.auto' },
    { tKey: 'skill.web' },
  ];

  return (
    <section id="about" className="py-32">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="font-display font-bold tracking-tighter leading-[0.95] text-4xl sm:text-5xl md:text-6xl mb-8"
          >
            {t('about.heading')}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6"
          >
            {t('about.intro')}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-600 dark:text-gray-400 leading-relaxed mb-12"
          >
            {t('about.collab2.text')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center gap-8"
          >
            <div>
              <p className="font-display font-bold text-4xl text-[#00df8f]">5+</p>
              <p className="text-sm uppercase tracking-widest text-gray-500 dark:text-gray-400">
                {t('stat.projects')}
              </p>
            </div>
            <div className="w-px h-12 bg-black/10 dark:bg-white/10" />
            <div>
              <p className="font-display font-bold text-4xl text-[#00df8f]">2+</p>
              <p className="text-sm uppercase tracking-widest text-gray-500 dark:text-gray-400">
                {t('stat.experience')}
              </p>
            </div>
          </motion.div>
        </div>

        <div className="rounded-3xl bg-black/[0.03] dark:bg-white/5 backdrop-blur-md border border-black/5 dark:border-white/10 p-8">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-6">
            {t('about.toolkit.title')}
          </h3>
          <div className="flex flex-wrap gap-3">
            {toolkit.map((skill, i) => (
              <motion.span
                key={skill.label ?? skill.tKey}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="px-4 py-2 rounded-full border border-black/10 dark:border-white/10 text-sm font-medium hover:border-[#00df8f] hover:text-[#00df8f] hover:shadow-[0_0_15px_rgba(0,223,143,0.3)] transition-all cursor-default"
              >
                {skill.label ?? t(skill.tKey)}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
