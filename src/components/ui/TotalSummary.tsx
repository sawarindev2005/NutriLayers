import { useMemo } from 'react';
import { calcFoodTotal } from '../../lib/calcNutrition';
import { localize } from '../../lib/i18n';
import { useT } from '../../lib/hooks';
import { useAppStore, useCurrentFood } from '../../store/useAppStore';
import { AnimatedNumber } from './AnimatedNumber';
import { DailyValueBars } from './DailyValueBars';
import { MacroDonut } from './MacroDonut';
import { FoodIcon } from '../../lib/icons';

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
          <p className="flex items-center gap-1.5 text-sm text-ink-soft">
            <FoodIcon name={food.icon} size={16} /> {localize(food.name, lang)}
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
      <DailyValueBars nutrients={nutrients} />
    </section>
  );
}
