import { calcNutrition, gramsFor } from '../../lib/calcNutrition';
import { formatNumber, localize } from '../../lib/i18n';
import { useT } from '../../lib/hooks';
import { useAppStore, useCurrentFood } from '../../store/useAppStore';

/**
 * Ingredient list (top layer first, like looking at the food from above).
 * Each name is a real <button>, so keyboard users can Tab to it and press Enter/Space —
 * exactly the same action as clicking the part in 3D.
 */
export function PartList() {
  const t = useT();
  const food = useCurrentFood();
  const lang = useAppStore((s) => s.lang);
  const units = useAppStore((s) => s.units);
  const selectedId = useAppStore((s) => s.selectedId);
  const hoveredId = useAppStore((s) => s.hoveredId);
  const toggleSelect = useAppStore((s) => s.toggleSelect);
  const setHovered = useAppStore((s) => s.setHovered);

  const topFirst = [...food.ingredients].reverse();

  return (
    <section aria-labelledby="parts-title">
      <h2 id="parts-title" className="text-base font-bold text-ink">
        {t('layers')}
      </h2>
      <p className="mb-2 text-xs text-ink-soft">{t('layersHint')}</p>
      <ul className="space-y-1.5">
        {topFirst.map((ing) => {
          const n = units[ing.id] ?? ing.defaultUnits;
          const kcal = calcNutrition(ing, gramsFor(ing, n)).kcal;
          const selected = selectedId === ing.id;
          const removed = n === 0;
          return (
            <li key={ing.id}>
              <button
                type="button"
                disabled={removed}
                aria-pressed={selected}
                onClick={() => toggleSelect(ing.id)}
                onMouseEnter={() => setHovered(ing.id)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(ing.id)}
                onBlur={() => setHovered(null)}
                className={`flex min-h-11 w-full items-center gap-2 rounded-xl px-3 py-2 text-left transition ${
                  selected
                    ? 'bg-ink text-cream'
                    : hoveredId === ing.id
                      ? 'bg-cream-deep text-ink'
                      : 'text-ink hover:bg-cream-deep'
                } disabled:cursor-not-allowed disabled:opacity-60`}
              >
                <span className="min-w-0 flex-1 truncate font-medium">{localize(ing.name, lang)}</span>
                <span className={`tabular text-sm ${selected ? 'text-cream/80' : 'text-ink-soft'}`}>
                  {removed ? t('removed') : `${formatNumber(kcal, lang, 0)} kcal`}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
