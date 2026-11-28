import { calcFoodTotal, calcNutrition, gramsFor } from '../../lib/calcNutrition';
import { formatNumber, localize } from '../../lib/i18n';
import { useT } from '../../lib/hooks';
import type { NutrientKey } from '../../lib/types';
import { useAppStore, useCurrentFood } from '../../store/useAppStore';
import { QuantityStepper } from './QuantityStepper';
import { FoodIcon } from '../../lib/icons';
import { UnverifiedMark } from './UnverifiedMark';

const COLUMNS: { key: NutrientKey; unit: string; decimals: number }[] = [
  { key: 'kcal', unit: 'kcal', decimals: 0 },
  { key: 'protein', unit: 'g', decimals: 1 },
  { key: 'carbs', unit: 'g', decimals: 1 },
  { key: 'fat', unit: 'g', decimals: 1 },
  { key: 'sugar', unit: 'g', decimals: 1 },
  { key: 'fiber', unit: 'g', decimals: 1 },
  { key: 'sodiumMg', unit: 'mg', decimals: 0 },
];

/** Every ingredient as a table row (used when 3D is not available). Quantities stay editable. */
export function NutritionTable() {
  const t = useT();
  const food = useCurrentFood();
  const lang = useAppStore((s) => s.lang);
  const units = useAppStore((s) => s.units);
  const total = calcFoodTotal(food, units);

  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-paper">
      <table className="w-full min-w-[46rem] text-sm">
        <caption className="px-4 pt-3 text-left font-bold text-ink">
          <span className="inline-flex items-center gap-2">
            <FoodIcon name={food.icon} size={20} /> {localize(food.name, lang)}
          </span>
        </caption>
        <thead>
          <tr className="border-b border-line text-left text-xs text-ink-soft">
            <th scope="col" className="px-4 py-2 font-semibold">{t('ingredient')}</th>
            <th scope="col" className="px-2 py-2 font-semibold">{t('quantity')}</th>
            {COLUMNS.map((c) => (
              <th key={c.key} scope="col" className="px-2 py-2 text-right font-semibold">
                {t(c.key === 'kcal' ? 'energy' : c.key)} <span className="font-normal">({c.unit})</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[...food.ingredients].reverse().map((ing) => {
            const n = calcNutrition(ing, gramsFor(ing, units[ing.id] ?? ing.defaultUnits));
            return (
              <tr key={ing.id} className="border-b border-line/60">
                <th scope="row" className="px-4 py-2 text-left font-medium text-ink">
                  {localize(ing.name, lang)}
                  {!ing.verified && <UnverifiedMark />}
                </th>
                <td className="px-2 py-1">
                  <QuantityStepper ingredient={ing} />
                </td>
                {COLUMNS.map((c) => (
                  <td key={c.key} className="tabular px-2 py-2 text-right text-ink">
                    {formatNumber(n[c.key], lang, c.decimals)}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr className="bg-mist/60 font-bold text-ink">
            <th scope="row" className="px-4 py-2 text-left">{t('totalTitle')}</th>
            <td className="tabular px-2 py-2 text-center">
              {formatNumber(total.grams, lang, 0)} {t('grams')}
            </td>
            {COLUMNS.map((c) => (
              <td key={c.key} className="tabular px-2 py-2 text-right">
                {formatNumber(total.nutrients[c.key], lang, c.decimals)}
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
