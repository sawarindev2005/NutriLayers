import { CookingPot, GearSix, Keyboard, Translate } from '@phosphor-icons/react';
import { useEffect, useRef } from 'react';
import { useT } from '../../lib/hooks';
import type { Lang } from '../../lib/types';
import { useAppStore } from '../../store/useAppStore';
import { usePopover } from './usePopover';

const LANGS: { lang: Lang; label: string; full: string }[] = [
  { lang: 'th', label: 'ไทย', full: 'ภาษาไทย' },
  { lang: 'en', label: 'EN', full: 'English' },
];

/**
 * ⚙ menu in the top bar: kitchen backdrop on/off + language + keyboard shortcuts.
 * Grouping rarely-changed settings here keeps the bar short.
 */
export function SettingsMenu({ showKitchen }: { showKitchen: boolean }) {
  const t = useT();
  const lang = useAppStore((s) => s.lang);
  const setLang = useAppStore((s) => s.setLang);
  const kitchen = useAppStore((s) => s.kitchen);
  const setKitchen = useAppStore((s) => s.setKitchen);
  const { open, setOpen, wrapperRef, triggerRef } = usePopover();
  const panelRef = useRef<HTMLDivElement>(null);

  // keep <html lang="…"> in sync (screen readers use it for pronunciation)
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (open) panelRef.current?.querySelector<HTMLElement>('button')?.focus();
  }, [open]);

  return (
    <div ref={wrapperRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={t('settings')}
        title={t('settings')}
        onClick={() => setOpen(!open)}
        className={`grid size-10 place-items-center rounded-xl text-ink transition hover:bg-mist ${open ? 'bg-mist' : ''}`}
      >
        <GearSix size={22} weight="duotone" aria-hidden="true" />
      </button>

      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label={t('settings')}
          className="absolute right-0 top-full z-40 mt-2 w-72 space-y-1 rounded-2xl border border-line bg-paper p-2 shadow-xl"
        >
          {showKitchen && (
            <button
              type="button"
              role="switch"
              aria-checked={kitchen}
              onClick={() => setKitchen(!kitchen)}
              className="flex min-h-11 w-full items-center gap-3 rounded-xl px-2.5 text-left text-sm text-ink hover:bg-mist"
            >
              <CookingPot size={20} weight="duotone" aria-hidden="true" />
              <span className="flex-1 font-medium">{t('kitchenScene')}</span>
              {/* visual switch */}
              <span className={`relative h-6 w-10 rounded-full transition ${kitchen ? 'bg-ink' : 'bg-line'}`} aria-hidden="true">
                <span className={`absolute top-0.5 size-5 rounded-full bg-paper shadow transition-all ${kitchen ? 'left-[1.125rem]' : 'left-0.5'}`} />
              </span>
            </button>
          )}

          <div className="flex min-h-11 items-center gap-3 rounded-xl px-2.5 text-sm text-ink">
            <Translate size={20} weight="duotone" aria-hidden="true" />
            <span className="flex-1 font-medium">{t('language')}</span>
            <div role="group" aria-label={t('language')} className="flex rounded-lg bg-mist p-0.5">
              {LANGS.map((o) => (
                <button
                  key={o.lang}
                  type="button"
                  lang={o.lang}
                  aria-pressed={lang === o.lang}
                  aria-label={o.full}
                  onClick={() => setLang(o.lang)}
                  className={`min-h-9 min-w-11 rounded-md px-2 text-xs font-bold transition ${
                    lang === o.lang ? 'bg-ink text-paper' : 'text-ink-soft hover:text-ink'
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          <p className="flex gap-3 border-t border-line px-2.5 pb-1 pt-2.5 text-xs text-ink-soft">
            <Keyboard size={18} weight="duotone" className="shrink-0" aria-hidden="true" />
            {t('shortcuts')}
          </p>
        </div>
      )}
    </div>
  );
}
