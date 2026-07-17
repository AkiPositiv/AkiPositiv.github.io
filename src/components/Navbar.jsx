import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Menu, X, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { useTheme } from '../theme/ThemeContext.jsx';

const LANGS = ['ru', 'uz', 'en'];

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  const links = [
    { id: 'about', label: t('nav.about') },
    { id: 'work', label: t('nav.projects') },
    { id: 'contact', label: t('nav.contact') },
  ];

  const handleNav = (id) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <nav className="fixed top-0 left-0 w-full h-24 z-50 bg-white/80 dark:bg-[#0f1115]/80 backdrop-blur-md border-b border-black/5 dark:border-white/10">
      <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-display text-2xl font-bold tracking-tight"
        >
          AkiDev<span className="text-[#00df8f]">.</span>
        </button>

        <ul className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => handleNav(link.id)}
                className="text-sm font-semibold uppercase tracking-widest text-gray-600 dark:text-gray-300 hover:text-[#00df8f] transition-colors"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-1 rounded-full border border-black/10 dark:border-white/10 p-1">
            {LANGS.map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-2.5 py-1 text-xs font-semibold uppercase rounded-full transition-colors ${
                  lang === l
                    ? 'bg-[#00df8f] text-black'
                    : 'text-gray-500 dark:text-gray-400 hover:text-[#00df8f]'
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-10 h-10 flex items-center justify-center rounded-full border border-black/10 dark:border-white/10 hover:border-[#00df8f] transition-colors"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToId('contact')}
            aria-label="Contact"
            className="w-11 h-11 flex items-center justify-center rounded-full bg-gradient-to-br from-[#00df8f] to-[#00b373] text-black"
          >
            <ArrowUpRight size={18} />
          </motion.button>
        </div>

        <button className="md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white dark:bg-[#0f1115] border-t border-black/5 dark:border-white/10 px-6 py-6 flex flex-col gap-5">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNav(link.id)}
              className="text-left text-sm font-semibold uppercase tracking-widest text-gray-600 dark:text-gray-300"
            >
              {link.label}
            </button>
          ))}
          <div className="flex items-center gap-2 pt-2">
            {LANGS.map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-3 py-1 text-xs font-semibold uppercase rounded-full border ${
                  lang === l
                    ? 'bg-[#00df8f] text-black border-[#00df8f]'
                    : 'border-black/10 dark:border-white/10'
                }`}
              >
                {l}
              </button>
            ))}
            <button
              onClick={toggleTheme}
              className="ml-auto w-9 h-9 flex items-center justify-center rounded-full border border-black/10 dark:border-white/10"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
