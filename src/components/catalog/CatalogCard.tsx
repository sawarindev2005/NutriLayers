import { calcNutrition, macroEnergySplit } from '../../lib/calcNutrition';
import { formatNumber, localize } from '../../lib/i18n';
import { useT } from '../../lib/hooks';
import { MACROS } from '../../lib/macros';
import type { CatalogItem, CatalogMacro } from '../../lib/types';
import { useAppStore } from '../../store/useAppStore';
import { MacroIcon } from '../ui/MacroIcon';
import { FoodIcon } from '../../lib/icons';
import { UnverifiedMark } from '../ui/UnverifiedMark';

export type Basis = 'per100g' | 'perServing';

/**
 * One food in the catalog grid. The whole card is a <button> → keyboard users can Tab + Enter.
 * The coloured bar shows where the energy comes from (protein / carbs / fat) with % labels,
 * so the information never depends on colour alone.
 */
export function CatalogCard({ item, basis, highlight }: { item: CatalogItem; basis: Basis; highlight: CatalogMacro }) {
  const t = useT();
  const lang = useAppStore((s) => s.lang);
  const open = useAppStore((s) => s.openCatalogItem);
  const grams = basis === 'per100g' ? 100 : item.serving.grams;
  const n = calcNutrition(item, grams);
  const split = macroEnergySplit(n);
  const missing = item.notReported ?? [];
  const fmt = (key: 'protein' | 'carbs' | 'fat' | 'fiber') => (missing.includes(key) ? '–' : formatNumber(n[key], lang, 1));

  return (
    <button
      type="button"
      onClick={() => open(item.id)}
      className="group flex h-full w-full flex-col rounded-2xl border border-line bg-paper p-3 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-ink/40 hover:shadow-md"
    >
      <div className="flex items-start gap-3">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-mist text-ink">
          <FoodIcon name={item.icon} size={26} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold leading-snug text-ink">
            {localize(item.name, lang)}
            {!item.verified && <UnverifiedMark />}
          </span>
          <span className="block truncate text-xs text-ink-soft">{localize(item.name, lang === 'th' ? 'en' : 'th')}</span>
        </span>
        <span className="text-right">
          <span className="tabular block text-xl font-bold leading-none text-ink">{formatNumber(n.kcal, lang, 0)}</span>
          <span className="block text-[11px] text-ink-soft">kcal</span>
        </span>
      </div>

      <p className="mt-1.5 text-xs text-ink-soft">
        {basis === 'per100g'
          ? t('per100g')
          : `${localize(item.serving.name, lang)} · ${formatNumber(item.serving.grams, lang)} ${t('grams')}`}
      </p>

      {/* energy split bar with 2px gaps between segments */}
      <div className="mt-2 flex h-2.5 gap-0.5 overflow-hidden rounded-full bg-mist" aria-hidden="true">
        {MACROS.map((m) => (split[m.key] > 0 ? <span key={m.key} className={m.bgClass} style={{ width: `${split[m.key]}%` }} /> : null))}
      </div>
      <dl className="mt-2 grid grid-cols-4 gap-1 text-center text-xs">
        {(['protein', 'carbs', 'fat', 'fiber'] as const).map((key) => (
          <div key={key} className={`rounded-lg px-1 py-1 ${key === highlight ? 'bg-ink/[0.07] ring-1 ring-ink/30' : ''}`}>
            <dt className="flex items-center justify-center gap-1 text-ink-soft">
              <MacroIcon macro={key} size={12} />
              <span className="truncate">{t(key)}</span>
            </dt>
            <dd className="tabular font-semibold text-ink">
              {fmt(key)}
              <span className="font-normal text-ink-soft"> g</span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="sr-only">
        {t('energySplit')}: {MACROS.map((m) => `${t(m.key)} ${formatNumber(split[m.key], lang, 0)}%`).join(', ')}
      </p>
    </button>
  );
}
