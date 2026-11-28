import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { findCatalogItem } from '../../lib/catalogRepository';
import { calcNutrition } from '../../lib/calcNutrition';
import { formatNumber, localize } from '../../lib/i18n';
import { useT } from '../../lib/hooks';
import { useAppStore } from '../../store/useAppStore';
import { AnimatedNumber } from '../ui/AnimatedNumber';
import { DailyValueBars } from '../ui/DailyValueBars';
import { MacroDonut } from '../ui/MacroDonut';
import { MacroIcon } from '../ui/MacroIcon';
import { NutrientList } from '../ui/NutrientList';

// three.js code is loaded only when a detail is opened
const CatalogModelCanvas = lazy(() => import('./CatalogModelCanvas'));

/**
 * Detail dialog for one catalog food: rotating 3D model + full nutrition for N servings.
 * Accessibility: role="dialog" + aria-modal, focus moves into it, Esc closes,
 * focus returns to the card that opened it.
 */
export function CatalogDetail({ webgl }: { webgl: boolean }) {
  const t = useT();
  const lang = useAppStore((s) => s.lang);
  const itemId = useAppStore((s) => s.catalogItemId);
  const close = useAppStore((s) => s.openCatalogItem);
  const found = itemId ? findCatalogItem(itemId) : null;
  const [servings, setServings] = useState(1);
  const closeRef = useRef<HTMLButtonElement>(null);

  // reset the amount whenever another food is opened
  useEffect(() => setServings(1), [itemId]);

  useEffect(() => {
    if (!found) return;
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      opener?.focus?.();
    };
  }, [found?.item.id, close]); // re-run only when a different item is opened

  if (!found) return null;
  const { item, category } = found;
  const grams = item.serving.grams * servings;
  const n = calcNutrition(item, grams);
  const missing = item.notReported ?? [];
  const name = localize(item.name, lang);

  const step = (d: number) => setServings((s) => Math.min(10, Math.max(0.5, s + d)));
  const btn =
    'grid size-11 place-items-center rounded-full border border-line bg-paper text-lg font-bold text-ink hover:border-orange hover:text-orange-deep disabled:opacity-35';

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-ink/40 backdrop-blur-sm sm:items-center sm:p-4" onClick={() => close(null)}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="catalog-detail-title"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl bg-paper shadow-2xl sm:rounded-3xl"
      >
        <header className="flex items-start gap-3 border-b border-line p-4">
          <span className="text-3xl" aria-hidden="true">
            {item.emoji}
          </span>
          <div className="min-w-0 flex-1">
            <h2 id="catalog-detail-title" className="text-xl font-bold leading-tight text-ink">
              {name}
            </h2>
            <p className="text-sm text-ink-soft">{localize(item.name, lang === 'th' ? 'en' : 'th')}</p>
            <p className="mt-1 inline-flex items-center gap-1 rounded-full bg-cream-deep px-2 py-0.5 text-xs font-semibold text-ink">
              <MacroIcon macro={category.macro} size={12} /> {localize(category.name, lang)}
            </p>
          </div>
          <button ref={closeRef} type="button" onClick={() => close(null)} aria-label={t('close')} className="grid size-11 place-items-center rounded-full text-ink-soft hover:bg-cream-deep">
            <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        <div className="grid min-h-0 flex-1 overflow-y-auto md:grid-cols-[1fr_1.1fr]">
          {/* 3D model */}
          <div className="relative h-64 bg-[radial-gradient(ellipse_at_50%_40%,#fffaf1_0%,#f3e6cf_100%)] md:h-auto md:min-h-[26rem]">
            {webgl ? (
              <Suspense fallback={<p className="grid h-full place-items-center text-sm text-ink-soft">{t('loading3d')}</p>}>
                <CatalogModelCanvas model={item.model} label={`3D: ${name}`} />
              </Suspense>
            ) : (
              <div className="grid h-full place-items-center text-7xl" aria-hidden="true">
                {item.emoji}
              </div>
            )}
          </div>

          {/* nutrition */}
          <div className="space-y-4 p-4">
            <div className="flex items-center justify-between gap-3 rounded-2xl bg-orange/10 px-4 py-3">
              <div>
                <div className="text-xs text-ink-soft">{t('energy')}</div>
                <div className="text-3xl font-bold text-ink">
                  <AnimatedNumber value={n.kcal} />
                  <span className="ml-1 text-sm font-medium text-ink-soft">kcal</span>
                </div>
              </div>
              <div role="group" aria-label={t('servings')} className="flex items-center gap-1.5">
                <button type="button" className={btn} onClick={() => step(-0.5)} disabled={servings <= 0.5} aria-label={`${t('decrease')} ${name}`}>
                  −
                </button>
                <output aria-live="polite" className="w-24 text-center text-sm leading-tight text-ink">
                  <span className="tabular block font-semibold">
                    {formatNumber(servings, lang)} × {localize(item.serving.name, lang)}
                  </span>
                  <span className="tabular block text-xs text-ink-soft">
                    {formatNumber(grams, lang)} {t('grams')}
                  </span>
                </output>
                <button type="button" className={btn} onClick={() => step(0.5)} disabled={servings >= 10} aria-label={`${t('increase')} ${name}`}>
                  +
                </button>
              </div>
            </div>

            <NutrientList nutrients={n} missing={missing} />
            <MacroDonut nutrients={n} size={110} />
            <DailyValueBars nutrients={n} missing={missing} />

            <footer className="border-t border-line pt-2 text-xs text-ink-soft">
              <span className="font-semibold">{t('source')}:</span>{' '}
              <a href={item.source.url} target="_blank" rel="noreferrer" className="underline hover:text-orange-deep">
                {item.source.database} #{item.source.fdcId}
              </a>{' '}
              — “{item.source.description}”
              {item.source.note && <span className="block">{item.source.note}</span>}
              {missing.length > 0 && <span className="block">{t('notReportedHint')}</span>}
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}
