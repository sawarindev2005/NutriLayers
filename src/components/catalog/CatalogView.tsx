import { useEffect, useMemo, useRef, useState } from 'react';
import { getCatalog } from '../../lib/catalogRepository';
import { localize } from '../../lib/i18n';
import { useT } from '../../lib/hooks';
import type { NutrientKey } from '../../lib/types';
import { useAppStore } from '../../store/useAppStore';
import { MacroIcon } from '../ui/MacroIcon';
import { CatalogCard, type Basis } from './CatalogCard';
import { CatalogDetail } from './CatalogDetail';

const SORT_KEYS: NutrientKey[] = ['kcal', 'protein', 'carbs', 'fat', 'fiber'];

/**
 * "หมวดโภชนาการ" page: one tab per nutrient group (carbs / protein / fat / vegetables),
 * each listing single foods with their nutrition, sortable, per 100 g or per serving.
 */
export function CatalogView({ webgl }: { webgl: boolean }) {
  const t = useT();
  const lang = useAppStore((s) => s.lang);
  const tabId = useAppStore((s) => s.catalogTab);
  const setTab = useAppStore((s) => s.setCatalogTab);
  const catalog = getCatalog();
  const category = catalog.find((c) => c.id === tabId) ?? catalog[0];

  // default sort = the nutrient this tab is about (carbs tab → most carbs first)
  const [sortOverride, setSortOverride] = useState<NutrientKey | null>(null);
  const sortKey: NutrientKey = sortOverride ?? category.macro;
  const [basis, setBasis] = useState<Basis>('per100g');
  const tabsRef = useRef<HTMLDivElement>(null);

  // on phones the tab row scrolls sideways: keep the active tab visible
  useEffect(() => {
    tabsRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [category.id]);

  const items = useMemo(() => {
    const grams = (g: number) => (basis === 'per100g' ? 100 : g);
    return [...category.items].sort(
      (a, b) => (b.per100g[sortKey] * grams(b.serving.grams)) / 100 - (a.per100g[sortKey] * grams(a.serving.grams)) / 100,
    );
  }, [category, sortKey, basis]);

  return (
    <div className="mx-auto max-w-6xl px-3 pb-16 pt-32 sm:px-4 lg:pt-24">
      <header className="mb-4">
        <h2 className="text-2xl font-bold text-ink">{t('catalogTitle')}</h2>
        <p className="text-sm text-ink-soft">{t('catalogHint')}</p>
      </header>

      {/* category tabs */}
      <div ref={tabsRef} role="tablist" aria-label={t('viewCatalog')} className="mb-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
        {catalog.map((c) => {
          const active = c.id === category.id;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              id={`cat-tab-${c.id}`}
              aria-selected={active}
              aria-controls="catalog-panel"
              onClick={() => {
                setTab(c.id);
                setSortOverride(null);
              }}
              className={`flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold transition ${
                active ? 'bg-ink text-cream shadow' : 'bg-paper text-ink shadow-sm hover:bg-cream-deep'
              }`}
            >
              <MacroIcon macro={c.macro} size={16} />
              {localize(c.name, lang)}
              <span className={`text-xs ${active ? 'text-cream/70' : 'text-ink-soft'}`}>{c.items.length}</span>
            </button>
          );
        })}
      </div>

      <section id="catalog-panel" role="tabpanel" aria-labelledby={`cat-tab-${category.id}`}>
        <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl bg-paper/80 p-3 shadow-sm">
          <p className="min-w-0 flex-1 basis-64 text-sm text-ink">
            <span aria-hidden="true">{category.emoji} </span>
            {localize(category.description, lang)}
          </p>
          <label className="flex items-center gap-2 text-sm text-ink">
            {t('sortBy')}
            <select
              value={sortKey}
              onChange={(e) => setSortOverride(e.target.value as NutrientKey)}
              className="min-h-11 rounded-xl border border-line bg-paper px-2 text-sm"
            >
              {SORT_KEYS.map((k) => (
                <option key={k} value={k}>
                  {t(k === 'kcal' ? 'energy' : k)}
                </option>
              ))}
            </select>
          </label>
          <div role="group" aria-label={t('basis')} className="flex rounded-full bg-cream-deep p-1">
            {(['per100g', 'perServing'] as const).map((b) => (
              <button
                key={b}
                type="button"
                aria-pressed={basis === b}
                onClick={() => setBasis(b)}
                className={`min-h-9 rounded-full px-3 text-xs font-semibold ${basis === b ? 'bg-ink text-cream' : 'text-ink'}`}
              >
                {t(b)}
              </button>
            ))}
          </div>
        </div>

        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item) => (
            <li key={item.id}>
              <CatalogCard item={item} basis={basis} highlight={category.macro} />
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-ink-soft">{t('notReportedHint')}</p>
      </section>

      <CatalogDetail webgl={webgl} />
    </div>
  );
}
