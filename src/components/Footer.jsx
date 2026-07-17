import { Github, Send, Linkedin, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export default function Footer() {
  const { t } = useLanguage();

  const menu = [
    { id: 'about', label: t('nav.about') },
    { id: 'work', label: t('nav.projects') },
    { id: 'contact', label: t('nav.contact') },
  ];

  const socials = [
    { label: 'GitHub', href: 'https://github.com/AkiPositiv', icon: Github },
    { label: 'Telegram', href: 'https://t.me/aki_dev0320', icon: Send },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/akbar-%D0%B0%D0%BA%D0%B1%D0%B0%D1%80%D0%BE%D0%B2-50a88240b',
      icon: Linkedin,
    },
  ];

  return (
    <footer
      id="contact"
      className="relative pt-32 pb-10 border-t border-black/10 dark:border-white/10 overflow-hidden"
    >
      <div className="absolute inset-x-0 bottom-0 flex justify-center pointer-events-none select-none">
        <span className="font-display font-black text-[25vw] leading-none text-[#0d1116] dark:text-white opacity-[0.05]">
          {t('footer.watermark')}
        </span>
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          <div>
            <h2 className="font-display font-bold tracking-tighter text-4xl sm:text-5xl mb-6">
              {t('footer.heading')}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-md mb-8">
              {t('footer.bio')}
            </p>
            <a
              href="mailto:akbarxoja03@gmail.com"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#0d1116] text-white dark:bg-white dark:text-black font-semibold"
            >
              akbarxoja03@gmail.com
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4">
                {t('footer.menu.title')}
              </h3>
              <ul className="space-y-3">
                {menu.map((item) => (
                  <li key={item.id}>
                    <button onClick={() => scrollToId(item.id)} className="hover:text-[#00df8f] transition-colors">
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4">
                {t('footer.socials.title')}
              </h3>
              <ul className="space-y-3">
                {socials.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 hover:text-[#00df8f] transition-colors"
                    >
                      <item.icon size={16} />
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500 dark:text-gray-400">
          <p>{t('footer')}</p>
        </div>
      </div>
    </footer>
  );
}
