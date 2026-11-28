import { useEffect } from 'react';
import { useT } from '../../lib/hooks';
import type { Lang } from '../../lib/types';
import { useAppStore } from '../../store/useAppStore';

const OPTIONS: { lang: Lang; label: string; full: string }[] = [
  { lang: 'th', label: 'ไทย', full: 'ภาษาไทย' },
  { lang: 'en', label: 'EN', full: 'English' },
];

/** ไทย | EN toggle. Also keeps <html lang="…"> in sync (screen readers use it for pronunciation). */
export function LanguageSwitch() {
  const t = useT();
  const lang = useAppStore((s) => s.lang);
  const setLang = useAppStore((s) => s.setLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div role="group" aria-label={t('language')} className="pointer-events-auto flex rounded-full bg-paper/85 p-1 shadow-lg backdrop-blur">
      {OPTIONS.map((o) => (
        <button
          key={o.lang}
          type="button"
          lang={o.lang}
          aria-pressed={lang === o.lang}
          aria-label={o.full}
          onClick={() => setLang(o.lang)}
          className={`min-h-11 min-w-11 rounded-full px-3 text-sm font-bold transition ${
            lang === o.lang ? 'bg-ink text-cream' : 'text-ink-soft hover:text-ink'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
