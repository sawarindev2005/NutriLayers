import { calcNutrition, gramsFor } from '../../lib/calcNutrition';
import { formatNumber, localize } from '../../lib/i18n';
import { useT } from '../../lib/hooks';
import { useAppStore, useCurrentFood } from '../../store/useAppStore';
import { QuantityStepper } from './QuantityStepper';
import { ArrowCounterClockwise } from '@phosphor-icons/react';
import { UnverifiedMark } from './UnverifiedMark';

/**
 * Ingredient list (top layer first, like looking at the food from above).
 * Each name is a real <button>, so keyboard users can Tab to it and press Enter/Space —
 * exactly the same action as clicking the part in 3D. Next to it: the quantity stepper.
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
  const resetUnits = useAppStore((s) => s.resetUnits);

  const topFirst = [...food.ingredients].reverse();
  const changed = food.ingredients.some((i) => (units[i.id] ?? i.defaultUnits) !== i.defaultUnits);

  return (
    <section aria-labelledby="parts-title">
      <div className="flex items-baseline justify-between gap-2">
        <h2 id="parts-title" className="text-base font-bold text-ink">
          {t('layers')}
        </h2>
        <button
          type="button"
          onClick={resetUnits}
          disabled={!changed}
          className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold text-ink underline-offset-2 hover:underline disabled:invisible"
        >
          <ArrowCounterClockwise size={14} weight="bold" aria-hidden="true" /> {t('reset')}
        </button>
      </div>
      <p className="mb-2 text-xs text-ink-soft">{t('layersHint')}</p>
      <ul className="space-y-1.5">
        {topFirst.map((ing) => {
          const n = units[ing.id] ?? ing.defaultUnits;
          const kcal = calcNutrition(ing, gramsFor(ing, n)).kcal;
          const selected = selectedId === ing.id;
          const removed = n === 0;
          return (
            <li
              key={ing.id}
              className={`flex items-center gap-1 rounded-2xl p-1 transition ${
                selected ? 'bg-ink/[0.06] ring-2 ring-ink' : hoveredId === ing.id ? 'bg-mist' : ''
              }`}
            >
              <button
                type="button"
                disabled={removed}
                aria-pressed={selected}
                onClick={() => toggleSelect(ing.id)}
                onMouseEnter={() => setHovered(ing.id)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(ing.id)}
                onBlur={() => setHovered(null)}
                className="flex min-h-11 min-w-0 flex-1 flex-col items-start justify-center rounded-xl px-2.5 py-1 text-left hover:bg-mist disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span className="line-clamp-2 w-full font-medium leading-snug text-ink">
                  {localize(ing.name, lang)}
                  {!ing.verified && <UnverifiedMark />}
                </span>
                <span className="tabular text-xs text-ink-soft">
                  {removed ? t('removed') : `${formatNumber(kcal, lang, 0)} kcal`}
                </span>
              </button>
              <QuantityStepper ingredient={ing} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
