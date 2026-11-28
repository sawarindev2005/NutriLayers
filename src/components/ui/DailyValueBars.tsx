import { DAILY_VALUES, percentDailyValue } from '../../lib/dailyValues';
import { formatNumber } from '../../lib/i18n';
import { useT } from '../../lib/hooks';
import { MACROS } from '../../lib/macros';
import { NUTRIENT_KEYS, type NutrientKey, type Nutrients } from '../../lib/types';
import { useAppStore } from '../../store/useAppStore';
import { AnimatedNumber } from './AnimatedNumber';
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

/** One progress bar per nutrient: how much of the FDA Daily Value (2,000 kcal) this food covers. */
export function DailyValueBars({ nutrients, missing = [] }: { nutrients: Nutrients; missing?: NutrientKey[] }) {
  const t = useT();
  const lang = useAppStore((s) => s.lang);

  return (
    <div>
      <h3 className="mb-1.5 text-xs font-semibold text-ink-soft">{t('dvTitle')}</h3>
      <ul className="space-y-2">
        {NUTRIENT_KEYS.map((key) => {
          const isMissing = missing.includes(key);
          const pct = isMissing ? 0 : percentDailyValue(nutrients, key);
          const macro = MACROS.find((m) => m.key === key);
          const label = t(key === 'kcal' ? 'energy' : key);
          return (
            <li key={key}>
              <div className="flex items-center gap-1.5 text-sm">
                {macro && <MacroIcon macro={macro.key} size={14} />}
                <span className="flex-1 text-ink">
                  {label}
                  {key === 'sugar' && '*'}
                </span>
                <span className="tabular text-xs text-ink-soft">
                  {isMissing ? '–' : <AnimatedNumber value={nutrients[key]} decimals={key === 'kcal' || key === 'sodiumMg' ? 0 : 1} />}
                  {' / '}
                  {formatNumber(DAILY_VALUES[key], lang)} {UNITS[key]}
                </span>
                <span className={`tabular w-12 text-right font-semibold ${pct > 100 ? 'text-orange-deep' : 'text-ink'}`}>
                  {isMissing ? '–' : <><AnimatedNumber value={pct} />%</>}
                </span>
              </div>
              <div
                className="mt-1 h-2 overflow-hidden rounded-full bg-cream-deep"
                role="progressbar"
                aria-label={label}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(Math.min(pct, 100))}
                aria-valuetext={isMissing ? t('notReported') : `${formatNumber(pct, lang, 0)}%`}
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
  );
}
