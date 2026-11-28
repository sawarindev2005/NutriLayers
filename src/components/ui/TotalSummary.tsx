import { useMemo } from 'react';
import { calcFoodTotal } from '../../lib/calcNutrition';
import { DAILY_VALUES, percentDailyValue } from '../../lib/dailyValues';
import { formatNumber, localize } from '../../lib/i18n';
import { useT } from '../../lib/hooks';
import { MACROS } from '../../lib/macros';
import { NUTRIENT_KEYS, type NutrientKey } from '../../lib/types';
import { useAppStore, useCurrentFood } from '../../store/useAppStore';
import { AnimatedNumber } from './AnimatedNumber';
import { MacroDonut } from './MacroDonut';
import { MacroIcon } from './MacroIcon';

const UNITS: Record<NutrientKey, string> = {
  kcal: 'kcal',
  protein: 'g',
  carbs: 'g',
  fat: 'g',
  sugar: 'g',
  fiber: 'g',
  sodiumMg: 'mg',
};

/** Whole-dish totals, updated live as quantities change, with % Daily Value bars. */
export function TotalSummary() {
  const t = useT();
  const food = useCurrentFood();
  const lang = useAppStore((s) => s.lang);
  const units = useAppStore((s) => s.units);
  const { nutrients, grams } = useMemo(() => calcFoodTotal(food, units), [food, units]);

  return (
    <section aria-labelledby="total-title" className="space-y-3">
      <header className="flex items-end justify-between gap-2">
        <div>
          <h2 id="total-title" className="text-lg font-bold text-ink">
            {t('totalTitle')}
          </h2>
          <p className="text-sm text-ink-soft">
            {food.emoji} {localize(food.name, lang)}
          </p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold leading-none text-ink">
            <AnimatedNumber value={nutrients.kcal} />
            <span className="ml-1 text-sm font-medium text-ink-soft">kcal</span>
          </div>
          <div className="text-xs text-ink-soft">
            <AnimatedNumber value={grams} /> {t('grams')}
          </div>
        </div>
      </header>

      <MacroDonut nutrients={nutrients} size={112} />

      <div>
        <h3 className="mb-1.5 text-xs font-semibold text-ink-soft">{t('dvTitle')}</h3>
        <ul className="space-y-2">
          {NUTRIENT_KEYS.map((key) => {
            const pct = percentDailyValue(nutrients, key);
            const macro = MACROS.find((m) => m.key === key);
            return (
              <li key={key}>
                <div className="flex items-center gap-1.5 text-sm">
                  {macro && <MacroIcon macro={macro.key} size={14} />}
                  <span className="flex-1 text-ink">
                    {t(key === 'kcal' ? 'energy' : key)}
                    {key === 'sugar' && '*'}
                  </span>
                  <span className="tabular text-xs text-ink-soft">
                    <AnimatedNumber value={nutrients[key]} decimals={key === 'kcal' || key === 'sodiumMg' ? 0 : 1} />
                    {' / '}
                    {formatNumber(DAILY_VALUES[key], lang)} {UNITS[key]}
                  </span>
                  <span className={`tabular w-12 text-right font-semibold ${pct > 100 ? 'text-orange-deep' : 'text-ink'}`}>
                    <AnimatedNumber value={pct} />%
                  </span>
                </div>
                <div
                  className="mt-1 h-2 overflow-hidden rounded-full bg-cream-deep"
                  role="progressbar"
                  aria-label={t(key === 'kcal' ? 'energy' : key)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(Math.min(pct, 100))}
                  aria-valuetext={`${formatNumber(pct, lang, 0)}%`}
                >
                  <div
                    className={`h-full rounded-full transition-[width] duration-500 ease-out ${
                      macro ? macro.bgClass : pct > 100 ? 'bg-orange-deep' : 'bg-ink-soft'
                    }`}
                    style={{ width: `${Math.min(pct, 100)}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-2 text-[11px] leading-snug text-ink-soft">{t('dvSugarNote')}</p>
      </div>
    </section>
  );
}
