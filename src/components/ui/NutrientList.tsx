import { useT } from '../../lib/hooks';
import type { NutrientKey, Nutrients } from '../../lib/types';
import { AnimatedNumber } from './AnimatedNumber';
import { MacroIcon } from './MacroIcon';

/**
 * The three macros as big tiles + the other nutrients as a compact list.
 * `missing` = nutrients the data source does not report → shown as "–" instead of a fake 0.
 */
export function NutrientList({ nutrients, missing = [] }: { nutrients: Nutrients; missing?: NutrientKey[] }) {
  const t = useT();
  const value = (key: NutrientKey, decimals: number) =>
    missing.includes(key) ? (
      <span title={t('notReported')} aria-label={t('notReported')}>
        –
      </span>
    ) : (
      <AnimatedNumber value={nutrients[key]} decimals={decimals} />
    );

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2">
        {(['protein', 'carbs', 'fat'] as const).map((key) => (
          <div key={key} className="rounded-xl border border-line bg-paper px-2.5 py-2">
            <div className="flex items-center gap-1.5 text-xs text-ink-soft">
              <MacroIcon macro={key} size={14} />
              <span className="truncate">{t(key)}</span>
            </div>
            <div className="mt-0.5 text-lg font-bold text-ink">
              {value(key, 1)}
              <span className="ml-0.5 text-xs font-medium text-ink-soft">g</span>
            </div>
          </div>
        ))}
      </div>
      <dl className="grid grid-cols-3 gap-2 text-sm">
        {(
          [
            ['sugar', 'g', 1],
            ['fiber', 'g', 1],
            ['sodiumMg', 'mg', 0],
          ] as const
        ).map(([key, unit, decimals]) => (
          <div key={key} className="rounded-lg bg-cream-deep/60 px-2.5 py-1.5">
            <dt className="text-xs text-ink-soft">{t(key)}</dt>
            <dd className="font-semibold text-ink">
              {value(key, decimals)}
              <span className="ml-0.5 text-xs font-medium text-ink-soft">{unit}</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
