import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { projects } from '../data/projects.js';

const EASE = [0.32, 0.72, 0, 1];

export default function RecentWorks() {
  const { t } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(0);
  const total = projects.length;
  const active = projects[activeIdx];

  const handleCardClick = (index) => {
    if (index === activeIdx) {
      setActiveIdx((activeIdx + 1) % total);
    } else {
      setActiveIdx(index);
    }
  };

  return (
    <section id="work" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
          <h2 className="font-display font-bold tracking-tighter text-4xl sm:text-5xl md:text-6xl">
            {t('work.heading')}
          </h2>
          <a
            href="https://github.com/AkiPositiv"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-black/10 dark:border-white/10 text-sm font-semibold uppercase tracking-widest hover:border-[#00df8f] hover:text-[#00df8f] transition-colors"
          >
            <Github size={16} />
            {t('work.viewAll')}
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <div
              className="relative overflow-hidden h-[340px] sm:h-[450px] md:h-[480px]"
              style={{ perspective: '1200px' }}
            >
              {projects.map((project, index) => {
                const diff = (index - activeIdx + total) % total;
                return (
                  <motion.div
                    key={project.id}
                    onClick={() => handleCardClick(index)}
                    animate={{
                      y: diff * 35,
                      scale: 1 - diff * 0.05,
                      rotateX: diff * 2,
                      opacity: diff > 3 ? 0 : 1,
                    }}
                    transition={{ duration: 0.6, ease: EASE }}
                    style={{ zIndex: total - diff, transformStyle: 'preserve-3d' }}
                    className="absolute inset-0 rounded-3xl overflow-hidden border border-black/10 dark:border-white/10 bg-[#14181f] cursor-pointer shadow-2xl"
                  >
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={t(project.titleKey)}
                        className="w-full h-full object-cover"
                        draggable={false}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#14181f] text-gray-400">
                        <span className="text-sm uppercase tracking-widest px-8 text-center">
                          {t(project.titleKey)}
                        </span>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            <div className="flex items-center justify-center gap-2 mt-8">
              {projects.map((project, index) => (
                <button
                  key={project.id}
                  onClick={() => setActiveIdx(index)}
                  aria-label={`Project ${index + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    index === activeIdx ? 'w-8 bg-[#00df8f]' : 'w-2 bg-black/20 dark:bg-white/20'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <span className="text-sm font-semibold uppercase tracking-widest text-[#00df8f]">
                  {String(activeIdx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display font-bold text-2xl sm:text-3xl mt-3 mb-4">
                  {t(active.titleKey)}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                  {t(active.descKey)}
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {active.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full border border-black/10 dark:border-white/10 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {active.link && (
                  <a
                    href={active.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#00df8f] to-[#00b373] text-black font-semibold"
                  >
                    {t('work.explore')}
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
